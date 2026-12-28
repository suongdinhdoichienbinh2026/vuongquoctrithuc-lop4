import {
  ExamMeta,
  LessonMeta,
  PracticeMode,
  Question,
  SavedSession,
  SemesterId,
  SubjectId,
  SubjectMeta,
  TopicMeta,
} from '../types/curriculum';
import {
  buildSemesterLookupMaps,
  ReportSemesterFilter,
  resolveAttemptSemester,
} from './semesterUtils';
import {
  buildSafeValleyTargetId,
  getDueSrsQuestionIds,
  WrongQuestionBankMap,
} from './wrongQuestionBank';

export type DailyPlanTaskKind = 'srs_review' | 'resume_draft' | 'weak_topic' | 'new_lesson';

export interface DailyPlanTask {
  id: string;
  kind: DailyPlanTaskKind;
  stepNumber: number;
  title: string;
  subtitle: string;
  subjectId: SubjectId;
  subjectName: string;
  semester?: SemesterId;
  estimatedMinutes: number;
  ctaLabel: string;
  questionCount: number;
  /** Present when kind === 'resume_draft' */
  resumeSession?: SavedSession;
  /** Present when launching a new practice session directly */
  launchParams?: {
    mode: PracticeMode;
    subjectId: SubjectId;
    targetId: string;
    targetTitle: string;
    questionIds: string[];
    shuffleQuestions?: boolean;
    forceShuffleOptions?: boolean;
  };
}

export interface DailyStudyPlanSummary {
  tasks: DailyPlanTask[];
  todayMinutes: number;
  todayCompletedSessions: number;
  /** Due review question count matching the active semester filter (no 100-item cap) */
  dueSrsCount: number;
  /** Total due review question count across the whole year (no 100-item cap) */
  totalDueSrsCount: number;
  semester: ReportSemesterFilter;
  totalEstimatedMinutes: number;
}

function getTodayDateKey(nowMs: number): string {
  const d = new Date(nowMs);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function buildDailyStudyPlan(params: {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  subjects: SubjectMeta[];
  topics: TopicMeta[];
  lessons: LessonMeta[];
  exams?: ExamMeta[];
  questionMap: Record<string, Question>;
  allowedSubjectIds?: Set<string>;
  semester?: ReportSemesterFilter;
  nowMs?: number;
}): DailyStudyPlanSummary {
  const {
    sessions,
    wrongBank,
    subjects,
    topics,
    lessons,
    exams,
    questionMap,
    allowedSubjectIds,
    semester = 'all',
    nowMs = Date.now(),
  } = params;

  const allowedSubjects = allowedSubjectIds
    ? subjects.filter((s) => allowedSubjectIds.has(s.id))
    : subjects;
  const subjectMap = new Map(allowedSubjects.map((s) => [s.id, s]));
  const topicMap = new Map(topics.map((t) => [t.id, t]));
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));
  const semesterLookup = buildSemesterLookupMaps({ exams, topics, lessons });
  const allQuestions = Object.values(questionMap).filter((q) => subjectMap.has(q.subjectId));

  const resolveLessonSemester = (lesson: LessonMeta): SemesterId => {
    if (lesson.semester === 'hk1' || lesson.semester === 'hk2') return lesson.semester;
    const topicSem = topicMap.get(lesson.topicId)?.semester;
    if (topicSem === 'hk1' || topicSem === 'hk2') return topicSem;
    const inferred = resolveAttemptSemester(
      { targetId: lesson.id, targetType: 'lesson', title: lesson.title },
      semesterLookup,
    );
    return inferred === 'hk2' ? 'hk2' : 'hk1';
  };

  const resolveTopicSemester = (topic: TopicMeta): SemesterId => {
    if (topic.semester === 'hk1' || topic.semester === 'hk2') return topic.semester;
    const inferred = resolveAttemptSemester(
      { targetId: topic.id, targetType: 'topic', title: topic.title },
      semesterLookup,
    );
    return inferred === 'hk2' ? 'hk2' : 'hk1';
  };

  const resolveQuestionSemester = (q: Question): SemesterId => {
    const lesson = q.lessonId ? lessonMap.get(q.lessonId) : undefined;
    if (lesson) return resolveLessonSemester(lesson);
    const topic = q.topicId ? topicMap.get(q.topicId) : undefined;
    if (topic) return resolveTopicSemester(topic);
    const inferred = resolveAttemptSemester(
      { targetId: q.lessonId || q.topicId || q.id },
      semesterLookup,
    );
    return inferred === 'hk2' ? 'hk2' : 'hk1';
  };

  const resolveSessionSemester = (s: SavedSession): SemesterId | undefined => {
    const resolved = resolveAttemptSemester(
      { targetId: s.targetId, targetType: s.mode, title: s.targetTitle },
      semesterLookup,
    );
    if (resolved === 'hk1' || resolved === 'hk2') return resolved;
    const firstQ = s.questionIds[0] ? questionMap[s.questionIds[0]] : undefined;
    return firstQ ? resolveQuestionSemester(firstQ) : undefined;
  };

  // Today's study stats
  const todayKey = getTodayDateKey(nowMs);
  let todaySeconds = 0;
  let todayCompletedSessions = 0;
  for (const s of sessions) {
    if (!s.updatedAtIso) continue;
    const sMs = Date.parse(s.updatedAtIso);
    if (!Number.isFinite(sMs)) continue;
    if (getTodayDateKey(sMs) === todayKey) {
      todaySeconds += s.elapsedSeconds ?? 0;
      if (s.status === 'completed') todayCompletedSessions += 1;
    }
  }
  const todayMinutes = Math.max(0, Math.round(todaySeconds / 60));

  const tasks: DailyPlanTask[] = [];
  const usedTargetIds = new Set<string>();

  // 1. Spaced Repetition Review (exact due count — no hard 100 cap!)
  const allDueSrsIds = getDueSrsQuestionIds(wrongBank, questionMap, {
    limit: Number.MAX_SAFE_INTEGER,
    nowMs,
  }).filter((id) => {
    const q = questionMap[id];
    return Boolean(q && subjectMap.has(q.subjectId));
  });
  const totalDueSrsCount = allDueSrsIds.length;

  const dueSrsIdsFiltered =
    semester === 'all'
      ? allDueSrsIds
      : allDueSrsIds.filter((id) => {
          const q = questionMap[id];
          return Boolean(q && resolveQuestionSemester(q) === semester);
        });
  const dueSrsCount = dueSrsIdsFiltered.length;

  if (dueSrsCount > 0) {
    // Pick the subject with the most due review questions
    const countBySubj = new Map<SubjectId, string[]>();
    for (const qId of dueSrsIdsFiltered) {
      const q = questionMap[qId];
      if (!q) continue;
      const arr = countBySubj.get(q.subjectId) ?? [];
      arr.push(qId);
      countBySubj.set(q.subjectId, arr);
    }
    const topEntry = Array.from(countBySubj.entries()).sort((a, b) => b[1].length - a[1].length)[0];
    if (topEntry) {
      const [subjId, qIds] = topEntry;
      const batch = qIds.slice(0, 8);
      const subj = subjectMap.get(subjId);
      const batchSemesters = new Set(
        batch
          .map((id) => (questionMap[id] ? resolveQuestionSemester(questionMap[id]) : undefined))
          .filter((x): x is SemesterId => Boolean(x)),
      );
      const taskSemester: SemesterId | undefined =
        semester !== 'all'
          ? semester
          : batchSemesters.size === 1
            ? Array.from(batchSemesters)[0]
            : undefined;

      const batchHint =
        qIds.length > batch.length
          ? `Gợi ý lượt này ${batch.length}/${qIds.length} câu`
          : 'Ôn nhắc lại theo chu kỳ 1–3–7–14 ngày';

      tasks.push({
        id: `daily_srs_${subjId}_${semester}`,
        kind: 'srs_review',
        stepNumber: tasks.length + 1,
        title: `Ôn nhắc lại ${batch.length} câu sai môn ${subj?.name ?? subjId}`,
        subtitle: `${subj?.name ?? subjId} · ${batchHint}`,
        subjectId: subjId,
        subjectName: subj?.name ?? subjId,
        semester: taskSemester,
        estimatedMinutes: Math.max(3, Math.min(8, Math.ceil(batch.length * 0.8))),
        ctaLabel: 'Ôn ngay',
        questionCount: batch.length,
        launchParams: {
          mode: 'topic',
          subjectId: subjId,
          targetId: buildSafeValleyTargetId('srs_daily', subjId),
          targetTitle: `Ôn lại câu sai — ${subj?.name ?? subjId} (${batch.length} câu)`,
          questionIds: batch,
          shuffleQuestions: true,
          forceShuffleOptions: true,
        },
      });
    }
  }

  // 2. Resume latest in-progress draft OR reinforce weakest topic (<85% accuracy)
  const matchingDrafts = sessions
    .filter((s) => {
      if (s.status !== 'in_progress' || !subjectMap.has(s.subjectId)) return false;
      if (semester === 'all') return true;
      return resolveSessionSemester(s) === semester;
    })
    .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));

  const latestDraft = matchingDrafts[0];
  let preferredNewLessonSemester: SemesterId | undefined =
    semester !== 'all' ? semester : undefined;

  if (latestDraft) {
    const subj = subjectMap.get(latestDraft.subjectId);
    const draftSem = resolveSessionSemester(latestDraft);
    if (!preferredNewLessonSemester && draftSem) {
      preferredNewLessonSemester = draftSem;
    }
    const totalQuestions = Math.max(1, latestDraft.questionIds.length);
    const answeredCount = Math.min(
      totalQuestions,
      Object.keys(latestDraft.answers ?? {}).length
    );
    const remaining = Math.max(1, totalQuestions - answeredCount);
    const subjName = subj?.name ?? latestDraft.subjectId;
    const titleHasSubject = latestDraft.targetTitle
      .toLowerCase()
      .includes(subjName.toLowerCase());
    const progressText =
      answeredCount > 0
        ? `Đã làm ${answeredCount}/${totalQuestions} câu · Còn ${remaining} câu`
        : `Đã làm 0/${totalQuestions} câu · Sẵn sàng làm tiếp`;
    usedTargetIds.add(latestDraft.targetId);
    tasks.push({
      id: `daily_resume_${latestDraft.sessionId}`,
      kind: 'resume_draft',
      stepNumber: tasks.length + 1,
      title: latestDraft.targetTitle,
      subtitle: titleHasSubject ? progressText : `${subjName} · ${progressText}`,
      subjectId: latestDraft.subjectId,
      subjectName: subjName,
      semester: draftSem,
      estimatedMinutes: Math.max(3, Math.min(10, Math.ceil(remaining * 0.9))),
      ctaLabel: latestDraft.studyMode === 'mock_exam' ? 'Thi tiếp' : 'Làm tiếp',
      questionCount: remaining,
      resumeSession: latestDraft,
    });
  } else {
    // Compute topic accuracy from completed sessions
    const topicPerf = new Map<string, { sum: number; count: number; subjectId: SubjectId }>();
    for (const s of sessions) {
      if (s.status !== 'completed' || !subjectMap.has(s.subjectId)) continue;
      if (s.mode === 'topic' && topicMap.has(s.targetId)) {
        const tMeta = topicMap.get(s.targetId)!;
        if (semester !== 'all' && resolveTopicSemester(tMeta) !== semester) continue;
        const cur = topicPerf.get(s.targetId) ?? { sum: 0, count: 0, subjectId: s.subjectId };
        cur.sum += s.accuracyPercent;
        cur.count += 1;
        topicPerf.set(s.targetId, cur);
      }
    }
    const weakest = Array.from(topicPerf.entries())
      .map(([tid, v]) => ({ topicId: tid, avg: v.sum / v.count, subjectId: v.subjectId }))
      .filter((x) => x.avg < 85)
      .sort((a, b) => a.avg - b.avg)[0];

    if (weakest) {
      const tMeta = topicMap.get(weakest.topicId);
      const subj = subjectMap.get(weakest.subjectId);
      const qIds = allQuestions
        .filter((q) => q.topicId === weakest.topicId)
        .slice(0, 8)
        .map((q) => q.id);
      if (tMeta && qIds.length > 0) {
        const tSem = resolveTopicSemester(tMeta);
        if (!preferredNewLessonSemester) {
          preferredNewLessonSemester = tSem;
        }
        usedTargetIds.add(weakest.topicId);
        tasks.push({
          id: `daily_weak_${weakest.topicId}`,
          kind: 'weak_topic',
          stepNumber: tasks.length + 1,
          title: `Củng cố: ${tMeta.title}`,
          subtitle: `${subj?.name ?? weakest.subjectId} · Độ chính xác gần nhất ${Math.round(weakest.avg)}%`,
          subjectId: weakest.subjectId,
          subjectName: subj?.name ?? weakest.subjectId,
          semester: tSem,
          estimatedMinutes: 6,
          ctaLabel: 'Luyện vững',
          questionCount: qIds.length,
          launchParams: {
            mode: 'topic',
            subjectId: weakest.subjectId,
            targetId: weakest.topicId,
            targetTitle: tMeta.title,
            questionIds: qIds,
            shuffleQuestions: true,
          },
        });
      }
    }
  }

  // If still viewing 'all' and no draft/weak topic set a preferred semester, check most recent completed session
  if (semester === 'all' && !preferredNewLessonSemester) {
    const latestCompleted = sessions
      .filter((s) => s.status === 'completed' && subjectMap.has(s.subjectId))
      .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso))[0];
    if (latestCompleted) {
      preferredNewLessonSemester = resolveSessionSemester(latestCompleted);
    }
  }

  // 3. Fill up to 3 tasks with fresh uncompleted lessons across core subjects (synced with HK1 / HK2)
  const completedLessonIds = new Set(
    sessions.filter((s) => s.status === 'completed' && s.mode === 'lesson').map((s) => s.targetId),
  );
  const questionsByLesson = new Map<string, string[]>();
  for (const q of allQuestions) {
    if (!q.lessonId) continue;
    const arr = questionsByLesson.get(q.lessonId) ?? [];
    arr.push(q.id);
    questionsByLesson.set(q.lessonId, arr);
  }

  const preferredOrder: SubjectId[] = [
    'toan',
    'tieng_anh',
    'tieng_viet',
    'khoa_hoc',
    'lich_su_dia_li',
    'cong_nghe',
    'toan_violympic',
  ];
  const usedSubjects = new Set(tasks.map((t) => t.subjectId));

  const orderedSubjects = [
    ...preferredOrder.filter((id) => subjectMap.has(id) && !usedSubjects.has(id)),
    ...preferredOrder.filter((id) => subjectMap.has(id) && usedSubjects.has(id)),
    ...allowedSubjects.map((s) => s.id).filter((id) => !preferredOrder.includes(id)),
  ];

  const pickLessonForSubject = (subjId: SubjectId): LessonMeta | undefined => {
    const candidates = lessons
      .filter((l) => {
        if (l.subjectId !== subjId) return false;
        if (completedLessonIds.has(l.id) || usedTargetIds.has(l.id)) return false;
        if ((questionsByLesson.get(l.id)?.length ?? 0) === 0) return false;
        if (semester !== 'all') {
          return resolveLessonSemester(l) === semester;
        }
        return true;
      })
      .sort((a, b) => a.order - b.order);

    if (candidates.length === 0) return undefined;

    // When viewing 'all', align recommended lesson with the student's active semester (e.g., HK2 if studying HK2)
    if (semester === 'all' && preferredNewLessonSemester) {
      const sameSem = candidates.find(
        (l) => resolveLessonSemester(l) === preferredNewLessonSemester,
      );
      if (sameSem) return sameSem;
    }

    return candidates[0];
  };

  for (const subjId of orderedSubjects) {
    if (tasks.length >= 3) break;
    const chosen = pickLessonForSubject(subjId);
    if (!chosen) continue;
    const qIds = (questionsByLesson.get(chosen.id) ?? []).slice(0, 10);
    const subj = subjectMap.get(subjId);
    const chosenSem = resolveLessonSemester(chosen);
    usedTargetIds.add(chosen.id);
    tasks.push({
      id: `daily_lesson_${chosen.id}`,
      kind: 'new_lesson',
      stepNumber: tasks.length + 1,
      title: chosen.title,
      subtitle: `${subj?.name ?? subjId} · Bài học mới đề xuất`,
      subjectId: subjId,
      subjectName: subj?.name ?? subjId,
      semester: chosenSem,
      estimatedMinutes: Math.max(4, Math.min(10, chosen.estimatedMinutes || 6)),
      ctaLabel: 'Học bài này',
      questionCount: qIds.length,
      launchParams: {
        mode: 'lesson',
        subjectId: subjId,
        targetId: chosen.id,
        targetTitle: chosen.title,
        questionIds: qIds,
      },
    });
  }

  return {
    tasks,
    todayMinutes,
    todayCompletedSessions,
    dueSrsCount,
    totalDueSrsCount,
    semester,
    totalEstimatedMinutes: tasks.reduce((sum, t) => sum + t.estimatedMinutes, 0),
  };
}
