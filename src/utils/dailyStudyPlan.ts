import {
  LessonMeta,
  PracticeMode,
  Question,
  SavedSession,
  SubjectId,
  SubjectMeta,
  TopicMeta,
} from '../types/curriculum';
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
  dueSrsCount: number;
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
  questionMap: Record<string, Question>;
  allowedSubjectIds?: Set<string>;
  nowMs?: number;
}): DailyStudyPlanSummary {
  const {
    sessions,
    wrongBank,
    subjects,
    topics,
    lessons,
    questionMap,
    allowedSubjectIds,
    nowMs = Date.now(),
  } = params;

  const allowedSubjects = allowedSubjectIds
    ? subjects.filter((s) => allowedSubjectIds.has(s.id))
    : subjects;
  const subjectMap = new Map(allowedSubjects.map((s) => [s.id, s]));
  const topicMap = new Map(topics.map((t) => [t.id, t]));
  const allQuestions = Object.values(questionMap).filter((q) => subjectMap.has(q.subjectId));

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

  // 1. Spaced Repetition Review (1-3-7-14 day due wrong questions)
  const dueSrsIdsAll = getDueSrsQuestionIds(wrongBank, questionMap, { limit: 100, nowMs }).filter(
    (id) => {
      const q = questionMap[id];
      return Boolean(q && subjectMap.has(q.subjectId));
    },
  );
  const dueSrsCount = dueSrsIdsAll.length;

  if (dueSrsCount > 0) {
    // Pick the subject with the most due SRS questions
    const countBySubj = new Map<SubjectId, string[]>();
    for (const qId of dueSrsIdsAll) {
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
      tasks.push({
        id: `daily_srs_${subjId}`,
        kind: 'srs_review',
        stepNumber: tasks.length + 1,
        title: `Ôn nhắc lại ${batch.length} câu sai đến hạn`,
        subtitle: `${subj?.name ?? subjId} · Chu kỳ ghi nhớ 1–3–7–14 ngày`,
        subjectId: subjId,
        subjectName: subj?.name ?? subjId,
        estimatedMinutes: Math.max(3, Math.min(8, Math.ceil(batch.length * 0.8))),
        ctaLabel: 'Ôn ngay',
        questionCount: batch.length,
        launchParams: {
          mode: 'topic',
          subjectId: subjId,
          targetId: buildSafeValleyTargetId('srs_daily', subjId),
          targetTitle: `Ôn SRS hôm nay — ${subj?.name ?? subjId} (${batch.length} câu)`,
          questionIds: batch,
          shuffleQuestions: true,
          forceShuffleOptions: true,
        },
      });
    }
  }

  // 2. Resume latest in-progress draft OR reinforce weakest topic (<85% accuracy)
  const latestDraft = sessions
    .filter((s) => s.status === 'in_progress' && subjectMap.has(s.subjectId))
    .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso))[0];

  if (latestDraft) {
    const subj = subjectMap.get(latestDraft.subjectId);
    const remaining = Math.max(1, latestDraft.questionIds.length - latestDraft.currentIndex);
    usedTargetIds.add(latestDraft.targetId);
    tasks.push({
      id: `daily_resume_${latestDraft.sessionId}`,
      kind: 'resume_draft',
      stepNumber: tasks.length + 1,
      title: `Hoàn thành bài đang dở: ${latestDraft.targetTitle}`,
      subtitle: `${subj?.name ?? latestDraft.subjectId} · Còn ${remaining}/${latestDraft.questionIds.length} câu`,
      subjectId: latestDraft.subjectId,
      subjectName: subj?.name ?? latestDraft.subjectId,
      estimatedMinutes: Math.max(3, Math.min(10, Math.ceil(remaining * 0.9))),
      ctaLabel: 'Làm tiếp',
      questionCount: remaining,
      resumeSession: latestDraft,
    });
  } else {
    // Compute topic accuracy from completed sessions
    const topicPerf = new Map<string, { sum: number; count: number; subjectId: SubjectId }>();
    for (const s of sessions) {
      if (s.status !== 'completed' || !subjectMap.has(s.subjectId)) continue;
      if (s.mode === 'topic' && topicMap.has(s.targetId)) {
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
        usedTargetIds.add(weakest.topicId);
        tasks.push({
          id: `daily_weak_${weakest.topicId}`,
          kind: 'weak_topic',
          stepNumber: tasks.length + 1,
          title: `Củng cố: ${tMeta.title}`,
          subtitle: `${subj?.name ?? weakest.subjectId} · Độ chính xác gần nhất ${Math.round(weakest.avg)}%`,
          subjectId: weakest.subjectId,
          subjectName: subj?.name ?? weakest.subjectId,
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

  // 3. Fill up to 3 tasks with fresh uncompleted lessons across core subjects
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

  for (const subjId of orderedSubjects) {
    if (tasks.length >= 3) break;
    const candidateLessons = lessons
      .filter(
        (l) =>
          l.subjectId === subjId &&
          !completedLessonIds.has(l.id) &&
          !usedTargetIds.has(l.id) &&
          (questionsByLesson.get(l.id)?.length ?? 0) > 0,
      )
      .sort((a, b) => a.order - b.order);

    const chosen = candidateLessons[0];
    if (!chosen) continue;
    const qIds = (questionsByLesson.get(chosen.id) ?? []).slice(0, 10);
    const subj = subjectMap.get(subjId);
    usedTargetIds.add(chosen.id);
    tasks.push({
      id: `daily_lesson_${chosen.id}`,
      kind: 'new_lesson',
      stepNumber: tasks.length + 1,
      title: chosen.title,
      subtitle: `${subj?.name ?? subjId} · Bài học mới đề xuất`,
      subjectId: subjId,
      subjectName: subj?.name ?? subjId,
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
    totalEstimatedMinutes: tasks.reduce((sum, t) => sum + t.estimatedMinutes, 0),
  };
}
