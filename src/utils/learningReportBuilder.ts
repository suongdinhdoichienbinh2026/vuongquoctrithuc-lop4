import { SUBJECTS } from '../data/subjects';
import { formatDateVi } from '../firebase/gmailService';
import { AdminStudentProgressSnapshot } from '../firebase/studentProgressAdminService';
import {
  isUnassignedLessonId,
  isUnassignedTopicId,
  LessonMeta,
  Question,
  QuestionType,
  SavedSession,
  SubjectId,
  TopicMeta,
} from '../types/curriculum';
import {
  getSemesterFilterLabel,
  matchesSemesterFilter,
  ReportSemesterFilter,
  resolveAttemptSemester,
  SemesterLookupMaps,
} from './semesterUtils';
import {
  isRecordDueForSrs,
  WrongQuestionBankMap,
  WrongQuestionRecord,
} from './wrongQuestionBank';

export interface LearningReportSubjectRow {
  subjectId: SubjectId;
  subjectName: string;
  attempts: number;
  bestPercent: number;
  avgPercent: number;
  wrongCount: number;
  statusLabel: 'Xuất sắc' | 'Khá tốt' | 'Cần ôn thêm' | 'Chưa làm bài';
}

export interface LearningReportWeakSpot {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  topicId: string;
  topicTitle: string;
  accuracyPercent: number | null;
  wrongCount: number;
  dueCount: number;
  attempts: number;
  severity: 'priority' | 'watch';
  recommendedAction: string;
}

export interface LearningReportSkillWeakness {
  type: QuestionType;
  label: string;
  wrongCount: number;
  dueCount: number;
  sharePercent: number;
}

export interface LearningReportData {
  studentName: string;
  className: string;
  email: string;
  generatedAtIso: string;
  generatedDateVi: string;
  periodLabel: string;
  semester: ReportSemesterFilter;
  semesterLabel: string;
  level: number;
  totalXp: number;
  studyDays: number;
  totalCompletedAttempts: number;
  weeklyAttempts: number;
  weeklyMinutes: number;
  overallAvgPercent: number;
  srsDueCount: number | null;
  totalActiveWrongCount: number;
  essayGradedCount: number;
  essayPendingCount: number;
  subjectRows: LearningReportSubjectRow[];
  weakSpots: LearningReportWeakSpot[];
  questionTypeWeaknesses: LearningReportSkillWeakness[];
  strongSubjects: string[];
  focusSubjects: string[];
  teacherRemark: string;
  parentActionTips: string[];
}

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  multiple_choice: 'Trắc nghiệm chọn đáp án',
  multi_part_choice: 'Đúng / Sai nhiều ý',
  vertical_math: 'Đặt tính rồi tính',
  convenient_calc: 'Điền đáp án / Tính nhanh',
  drag_drop: 'Kéo thả phân loại',
  word_problem: 'Giải toán có lời văn',
  essay: 'Tự luận / Viết đoạn',
  sentence_order: 'Sắp xếp từ thành câu',
  matching_pairs: 'Ghép cặp tương ứng',
};

function getSubjectName(subjectId: SubjectId): string {
  return SUBJECTS.find((s) => s.id === subjectId)?.name ?? String(subjectId);
}

function getSubjectStatusLabel(
  attempts: number,
  avgPercent: number,
  bestPercent: number,
): LearningReportSubjectRow['statusLabel'] {
  if (attempts === 0 && bestPercent === 0) return 'Chưa làm bài';
  const metric = avgPercent > 0 ? avgPercent : bestPercent;
  if (metric >= 85) return 'Xuất sắc';
  if (metric >= 70) return 'Khá tốt';
  return 'Cần ôn thêm';
}

function lookupQuestion(
  questionMap: Map<string, Question> | Record<string, Question> | undefined,
  questionId: string,
): Question | undefined {
  if (!questionMap) return undefined;
  if (questionMap instanceof Map) return questionMap.get(questionId);
  return questionMap[questionId];
}

function buildRecommendedAction(params: {
  accuracyPercent: number | null;
  wrongCount: number;
  dueCount: number;
}): string {
  if (params.dueCount > 0) {
    return `Mở Thung lũng Rèn luyện ôn dứt điểm ${params.dueCount} câu đến hạn trước khi học bài mới.`;
  }
  if (params.wrongCount >= 2) {
    return `Xem lại lời giải mẫu cho ${params.wrongCount} câu từng sai và làm lại 1 lượt để chắc kiến thức.`;
  }
  if (params.accuracyPercent !== null && params.accuracyPercent < 65) {
    return 'Học lại bài ở chế độ Luyện tập, dùng Gợi ý 3 bước để nắm chắc quy tắc cơ bản.';
  }
  return 'Làm thêm 1 lượt củng cố để nâng độ chính xác lên trên 85%.';
}

interface WeakSpotAccumulator {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  topicId: string;
  topicTitle: string;
  accuracySum: number;
  attempts: number;
  wrongCount: number;
  dueCount: number;
}

function finalizeWeakSpots(accMap: Map<string, WeakSpotAccumulator>): LearningReportWeakSpot[] {
  const list: Array<{ item: LearningReportWeakSpot; score: number }> = [];

  for (const acc of accMap.values()) {
    const accuracyPercent =
      acc.attempts > 0 ? Math.round(acc.accuracySum / acc.attempts) : null;
    const isWeakByScore = accuracyPercent !== null && accuracyPercent < 80;
    const isWeakByBank = acc.wrongCount > 0 || acc.dueCount > 0;
    if (!isWeakByScore && !isWeakByBank) continue;

    const severity: 'priority' | 'watch' =
      (accuracyPercent !== null && accuracyPercent < 65) ||
      acc.wrongCount >= 3 ||
      acc.dueCount >= 2
        ? 'priority'
        : 'watch';

    const scoreGap = accuracyPercent !== null ? Math.max(0, 82 - accuracyPercent) : 18;
    const priorityBonus = severity === 'priority' ? 100 : 0;
    const score = priorityBonus + acc.dueCount * 16 + acc.wrongCount * 12 + scoreGap;

    list.push({
      score,
      item: {
        id: acc.id,
        subjectId: acc.subjectId,
        subjectName: acc.subjectName,
        topicId: acc.topicId,
        topicTitle: acc.topicTitle,
        accuracyPercent,
        wrongCount: acc.wrongCount,
        dueCount: acc.dueCount,
        attempts: acc.attempts,
        severity,
        recommendedAction: buildRecommendedAction({
          accuracyPercent,
          wrongCount: acc.wrongCount,
          dueCount: acc.dueCount,
        }),
      },
    });
  }

  return list
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((entry) => entry.item);
}

function buildQuestionTypeWeaknesses(
  activeRecords: WrongQuestionRecord[],
  questionMap: Map<string, Question> | Record<string, Question> | undefined,
  nowMs: number,
): LearningReportSkillWeakness[] {
  if (!questionMap || activeRecords.length === 0) return [];

  const counts = new Map<QuestionType, { wrongCount: number; dueCount: number }>();
  let totalMatched = 0;

  for (const rec of activeRecords) {
    const q = lookupQuestion(questionMap, rec.questionId);
    if (!q) continue;
    totalMatched += 1;
    const prev = counts.get(q.type) ?? { wrongCount: 0, dueCount: 0 };
    prev.wrongCount += 1;
    if (isRecordDueForSrs(rec, nowMs)) {
      prev.dueCount += 1;
    }
    counts.set(q.type, prev);
  }

  if (totalMatched === 0) return [];

  return Array.from(counts.entries())
    .map(([type, stat]) => ({
      type,
      label: QUESTION_TYPE_LABELS[type] ?? String(type),
      wrongCount: stat.wrongCount,
      dueCount: stat.dueCount,
      sharePercent: Math.max(1, Math.round((stat.wrongCount / totalMatched) * 100)),
    }))
    .sort((a, b) => b.wrongCount - a.wrongCount || b.dueCount - a.dueCount)
    .slice(0, 4);
}

function buildPedagogicalSummary(params: {
  studentName: string;
  semester: ReportSemesterFilter;
  totalCompletedAttempts: number;
  weeklyAttempts: number;
  overallAvgPercent: number;
  srsDueCount: number | null;
  strongSubjects: string[];
  focusSubjects: string[];
  weakSpots: LearningReportWeakSpot[];
}): { teacherRemark: string; parentActionTips: string[] } {
  const {
    studentName,
    semester,
    totalCompletedAttempts,
    weeklyAttempts,
    overallAvgPercent,
    srsDueCount,
    strongSubjects,
    focusSubjects,
    weakSpots,
  } = params;

  const semesterPhrase =
    semester === 'hk1'
      ? 'trong Học kì 1'
      : semester === 'hk2'
        ? 'trong Học kì 2'
        : 'trong chương trình Lớp 4 (HK1 & HK2)';

  const advancedSetSuggestion =
    semester === 'hk1'
      ? 'các bộ đề ôn tập Học kì 1 và Toán Violympic'
      : semester === 'hk2'
        ? 'các bộ đề tổng hợp Học kì 2 và Toán Violympic'
        : 'các bộ đề tổng hợp Học kì 1 – Học kì 2 và Toán Violympic';

  let teacherRemark: string;
  if (totalCompletedAttempts === 0) {
    teacherRemark = `Em ${studentName} chưa hoàn thành bài luyện tập nào ${semesterPhrase} trên Vương Quốc Tri Thức Lớp 4. Gia đình có thể đồng hành cùng em khởi động 15 phút mỗi ngày theo Kế hoạch Tự học Hôm nay để hình thành nếp học đều đặn.`;
  } else if (overallAvgPercent >= 85) {
    const strongNote =
      strongSubjects.length > 0
        ? ` Em đặc biệt nổi bật ở các môn: ${strongSubjects.slice(0, 3).join(', ')}.`
        : '';
    teacherRemark = `Em ${studentName} đang duy trì phong độ học tập rất tốt ${semesterPhrase} (độ chính xác trung bình ${overallAvgPercent}%, hoàn thành ${totalCompletedAttempts} lượt luyện tập).${strongNote} Em có thể thử sức thêm ${advancedSetSuggestion} để phát triển tư duy nâng cao.`;
  } else if (overallAvgPercent >= 70) {
    const focusNote =
      focusSubjects.length > 0
        ? ` Gia đình khuyến khích em dành thêm thời gian củng cố môn: ${focusSubjects.slice(0, 3).join(', ')}.`
        : '';
    teacherRemark = `Em ${studentName} có thái độ tự học tích cực và nắm được kiến thức nền tảng ${semesterPhrase} (độ chính xác trung bình ${overallAvgPercent}%, ${weeklyAttempts} lượt làm bài trong 7 ngày qua).${focusNote}`;
  } else {
    const focusNote =
      focusSubjects.length > 0
        ? ` Trọng tâm tuần tới là ôn chắc lại kiến thức nền ở: ${focusSubjects.slice(0, 3).join(', ')}.`
        : '';
    teacherRemark = `Em ${studentName} đã cố gắng thực hành ${totalCompletedAttempts} lượt bài tập ${semesterPhrase} (trung bình ${overallAvgPercent}%). Em nên sử dụng đầy đủ Gợi ý 3 bước và Bảng nháp điện tử khi làm bài để hiểu sâu bản chất thay vì làm vội.${focusNote}`;
  }

  const tips: string[] = [];
  if (srsDueCount !== null && srsDueCount > 0) {
    tips.push(
      `Dành 5 phút đầu buổi mở Thung lũng Rèn luyện để ôn dứt điểm ${srsDueCount} câu hỏi đến hạn nhắc lại (SRS 1–3–7–14 ngày).`,
    );
  } else {
    tips.push(
      'Duy trì khung giờ tự học ngắn 15–20 phút mỗi ngày theo Kế hoạch Tự học Hôm nay trên màn hình chính.',
    );
  }

  if (weakSpots.length > 0) {
    const topWeak = weakSpots[0];
    tips.push(
      `Ưu tiên củng cố "${topWeak.topicTitle}" (môn ${topWeak.subjectName}) ở chế độ Luyện tập và dùng Gợi ý 3 bước khi gặp câu khó.`,
    );
  } else if (focusSubjects.length > 0) {
    tips.push(
      `Ưu tiên luyện theo từng Bài học SGK Kết nối tri thức ở môn ${focusSubjects[0]} và dùng Bảng nháp điện tử hoặc Gợi ý 3 bước khi gặp câu khó.`,
    );
  } else {
    tips.push(
      'Kết hợp xen kẽ 1 bài luyện tập SGK và 1 đề thi thử tổng hợp mỗi tuần để rèn kỹ năng phân bổ thời gian làm bài.',
    );
  }

  tips.push(
    'Khích lệ em giải thích lại bằng lời 1 câu hỏi vừa làm đúng hoặc vừa sửa sai — đây là cách ghi nhớ sâu và bền vững nhất cho học sinh lớp 4.',
  );

  return { teacherRemark, parentActionTips: tips };
}

export function buildLearningReportFromSessions(params: {
  studentName: string;
  className?: string;
  email?: string;
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  level: number;
  totalXp: number;
  studyDays: number;
  essayGradedCount?: number;
  essayPendingCount?: number;
  semester?: ReportSemesterFilter;
  semesterLookup?: SemesterLookupMaps;
  topics?: TopicMeta[];
  lessons?: LessonMeta[];
  questionMap?: Map<string, Question> | Record<string, Question>;
  nowMs?: number;
}): LearningReportData {
  const nowMs = params.nowMs ?? Date.now();
  const semester: ReportSemesterFilter = params.semester ?? 'all';
  const semesterLabel = getSemesterFilterLabel(semester);
  const generatedAtIso = new Date(nowMs).toISOString();

  const topicMap = new Map((params.topics ?? []).map((t) => [t.id, t]));
  const lessonMap = new Map((params.lessons ?? []).map((l) => [l.id, l]));

  const completed = params.sessions.filter((s) => {
    if (s.status !== 'completed') return false;
    if (semester === 'all') return true;
    const resolved = resolveAttemptSemester(
      { targetId: s.targetId, targetType: s.mode, title: s.targetTitle },
      params.semesterLookup,
    );
    return matchesSemesterFilter(resolved, semester);
  });

  const weekly = completed.filter((s) => {
    const ts = Date.parse(s.updatedAtIso);
    return Number.isFinite(ts) && nowMs - ts <= SEVEN_DAYS_MS;
  });

  const weeklySeconds = weekly.reduce((sum, s) => sum + (s.elapsedSeconds || 0), 0);
  const overallAvgPercent =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, s) => sum + s.accuracyPercent, 0) / completed.length,
        )
      : 0;

  const activeWrongRecords = Object.values(params.wrongBank).filter((rec) => {
    const isActive = rec.status === 'needs_review' || isRecordDueForSrs(rec, nowMs);
    if (!isActive) return false;
    if (semester === 'all') return true;
    const resolved = resolveAttemptSemester(
      {
        targetId: !isUnassignedLessonId(rec.lessonId)
          ? rec.lessonId
          : !isUnassignedTopicId(rec.topicId)
            ? rec.topicId
            : rec.questionId,
        targetType: !isUnassignedLessonId(rec.lessonId) ? 'lesson' : 'topic',
        title: rec.lastSourceTitle,
      },
      params.semesterLookup,
    );
    return matchesSemesterFilter(resolved, semester);
  });

  const wrongCountBySubject = new Map<string, number>();
  for (const rec of activeWrongRecords) {
    wrongCountBySubject.set(
      rec.subjectId,
      (wrongCountBySubject.get(rec.subjectId) ?? 0) + 1,
    );
  }

  const subjectRows: LearningReportSubjectRow[] = SUBJECTS.map((sub) => {
    const subCompleted = completed.filter((s) => s.subjectId === sub.id);
    const attempts = subCompleted.length;
    const bestPercent =
      attempts > 0 ? Math.max(...subCompleted.map((s) => s.accuracyPercent)) : 0;
    const avgPercent =
      attempts > 0
        ? Math.round(
            subCompleted.reduce((sum, s) => sum + s.accuracyPercent, 0) / attempts,
          )
        : 0;
    return {
      subjectId: sub.id,
      subjectName: sub.name,
      attempts,
      bestPercent,
      avgPercent,
      wrongCount: wrongCountBySubject.get(sub.id) ?? 0,
      statusLabel: getSubjectStatusLabel(attempts, avgPercent, bestPercent),
    };
  });

  // Build granular weak spots combining active wrongBank items & low-accuracy sessions
  const weakSpotMap = new Map<string, WeakSpotAccumulator>();

  for (const rec of activeWrongRecords) {
    const lessonMeta = !isUnassignedLessonId(rec.lessonId)
      ? lessonMap.get(rec.lessonId)
      : undefined;
    const resolvedTopicId =
      !isUnassignedTopicId(rec.topicId)
        ? rec.topicId
        : lessonMeta && !isUnassignedTopicId(lessonMeta.topicId)
          ? lessonMeta.topicId
          : !isUnassignedLessonId(rec.lessonId)
            ? rec.lessonId
            : rec.lastSourceTitle || rec.subjectId;

    const topicMeta = topicMap.get(resolvedTopicId);
    const topicTitle =
      topicMeta?.title ||
      lessonMeta?.title ||
      rec.lastSourceTitle ||
      `Chuyên đề ${getSubjectName(rec.subjectId)}`;

    const key = `${rec.subjectId}::${resolvedTopicId}`;
    const prev = weakSpotMap.get(key) ?? {
      id: key,
      subjectId: rec.subjectId,
      subjectName: getSubjectName(rec.subjectId),
      topicId: resolvedTopicId,
      topicTitle,
      accuracySum: 0,
      attempts: 0,
      wrongCount: 0,
      dueCount: 0,
    };
    prev.wrongCount += 1;
    if (isRecordDueForSrs(rec, nowMs)) {
      prev.dueCount += 1;
    }
    weakSpotMap.set(key, prev);
  }

  for (const s of completed) {
    let bucketId = s.targetId;
    let bucketTitle = s.targetTitle;
    if (s.mode === 'lesson') {
      const lessonMeta = lessonMap.get(s.targetId);
      if (lessonMeta && !isUnassignedTopicId(lessonMeta.topicId)) {
        bucketId = lessonMeta.topicId;
        bucketTitle = topicMap.get(lessonMeta.topicId)?.title ?? s.targetTitle;
      } else if (lessonMeta) {
        bucketTitle = lessonMeta.title;
      }
    } else if (s.mode === 'topic') {
      bucketTitle = topicMap.get(s.targetId)?.title ?? s.targetTitle;
    }

    const key = `${s.subjectId}::${bucketId}`;
    const existing = weakSpotMap.get(key);
    if (existing || s.accuracyPercent < 80) {
      const target = existing ?? {
        id: key,
        subjectId: s.subjectId,
        subjectName: getSubjectName(s.subjectId),
        topicId: bucketId,
        topicTitle: bucketTitle,
        accuracySum: 0,
        attempts: 0,
        wrongCount: 0,
        dueCount: 0,
      };
      target.accuracySum += s.accuracyPercent;
      target.attempts += 1;
      weakSpotMap.set(key, target);
    }
  }

  const weakSpots = finalizeWeakSpots(weakSpotMap);
  const questionTypeWeaknesses = buildQuestionTypeWeaknesses(
    activeWrongRecords,
    params.questionMap,
    nowMs,
  );

  const srsDueCount = Object.values(params.wrongBank).filter((rec) =>
    isRecordDueForSrs(rec, nowMs),
  ).length;

  const strongSubjects = subjectRows
    .filter((r) => r.attempts > 0 && r.avgPercent >= 80)
    .sort((a, b) => b.avgPercent - a.avgPercent)
    .map((r) => r.subjectName);

  const focusSubjects = subjectRows
    .filter((r) => (r.attempts > 0 && r.avgPercent < 75) || (completed.length >= 3 && r.attempts === 0))
    .sort((a, b) => a.avgPercent - b.avgPercent)
    .map((r) => r.subjectName);

  const { teacherRemark, parentActionTips } = buildPedagogicalSummary({
    studentName: params.studentName,
    semester,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    overallAvgPercent,
    srsDueCount,
    strongSubjects,
    focusSubjects,
    weakSpots,
  });

  return {
    studentName: params.studentName,
    className: params.className?.trim() || 'Lớp 4',
    email: params.email?.trim() || '',
    generatedAtIso,
    generatedDateVi: formatDateVi(generatedAtIso),
    periodLabel: `Báo cáo tiến độ 7 ngày & tổng hợp 7 môn · ${semesterLabel}`,
    semester,
    semesterLabel,
    level: params.level,
    totalXp: params.totalXp,
    studyDays: params.studyDays,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    weeklyMinutes: Math.max(0, Math.round(weeklySeconds / 60)),
    overallAvgPercent,
    srsDueCount,
    totalActiveWrongCount: activeWrongRecords.length,
    essayGradedCount: params.essayGradedCount ?? 0,
    essayPendingCount: params.essayPendingCount ?? 0,
    subjectRows,
    weakSpots,
    questionTypeWeaknesses,
    strongSubjects,
    focusSubjects,
    teacherRemark,
    parentActionTips,
  };
}

export function buildLearningReportFromAdminSnapshot(params: {
  studentName: string;
  className?: string;
  email: string;
  snapshot: AdminStudentProgressSnapshot;
  semester?: ReportSemesterFilter;
  semesterLookup?: SemesterLookupMaps;
  topics?: TopicMeta[];
  lessons?: LessonMeta[];
  nowMs?: number;
}): LearningReportData {
  const nowMs = params.nowMs ?? Date.now();
  const semester: ReportSemesterFilter = params.semester ?? 'all';
  const semesterLabel = getSemesterFilterLabel(semester);
  const generatedAtIso = new Date(nowMs).toISOString();
  const { snapshot } = params;

  const topicMap = new Map((params.topics ?? []).map((t) => [t.id, t]));
  const lessonMap = new Map((params.lessons ?? []).map((l) => [l.id, l]));

  const completed = snapshot.attempts.filter((a) => {
    if (a.status !== 'completed') return false;
    if (semester === 'all') return true;
    const resolved = resolveAttemptSemester(
      { targetId: a.targetId, targetType: a.targetType, title: a.title },
      params.semesterLookup,
    );
    return matchesSemesterFilter(resolved, semester);
  });

  const weekly = completed.filter((a) => {
    const ts = Date.parse(a.updatedAtIso);
    return Number.isFinite(ts) && nowMs - ts <= SEVEN_DAYS_MS;
  });

  const weeklySeconds = weekly.reduce((sum, a) => sum + (a.elapsedSeconds || 0), 0);
  const overallAvgPercent =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, a) => sum + a.accuracyPercent, 0) / completed.length,
        )
      : 0;

  const progBySubject = new Map(
    snapshot.subjectProgress.map((p) => [p.subjectId, p]),
  );

  const subjectRows: LearningReportSubjectRow[] = SUBJECTS.map((sub) => {
    const prog = progBySubject.get(sub.id);
    const subAttempts = completed.filter((a) => a.subjectId === sub.id);
    const attempts =
      semester === 'all'
        ? Math.max(prog?.totalAttempts ?? 0, subAttempts.length)
        : subAttempts.length;
    const attemptBest =
      subAttempts.length > 0
        ? Math.max(...subAttempts.map((a) => a.accuracyPercent))
        : 0;
    const bestPercent =
      semester === 'all'
        ? Math.max(prog?.bestPercent ?? 0, attemptBest)
        : attemptBest;
    const avgPercent =
      subAttempts.length > 0
        ? Math.round(
            subAttempts.reduce((sum, a) => sum + a.accuracyPercent, 0) /
              subAttempts.length,
          )
        : semester === 'all'
          ? bestPercent
          : 0;
    return {
      subjectId: sub.id,
      subjectName: sub.name,
      attempts,
      bestPercent,
      avgPercent,
      wrongCount: 0,
      statusLabel: getSubjectStatusLabel(attempts, avgPercent, bestPercent),
    };
  });

  const weakSpotMap = new Map<string, WeakSpotAccumulator>();
  for (const a of completed) {
    if (a.accuracyPercent >= 80) continue;
    let bucketId = a.targetId;
    let bucketTitle = a.title;
    if (a.targetType === 'lesson') {
      const lessonMeta = lessonMap.get(a.targetId);
      if (lessonMeta && !isUnassignedTopicId(lessonMeta.topicId)) {
        bucketId = lessonMeta.topicId;
        bucketTitle = topicMap.get(lessonMeta.topicId)?.title ?? a.title;
      } else if (lessonMeta) {
        bucketTitle = lessonMeta.title;
      }
    } else if (a.targetType === 'topic') {
      bucketTitle = topicMap.get(a.targetId)?.title ?? a.title;
    }
    const key = `${a.subjectId}::${bucketId}`;
    const target = weakSpotMap.get(key) ?? {
      id: key,
      subjectId: a.subjectId,
      subjectName: getSubjectName(a.subjectId),
      topicId: bucketId,
      topicTitle: bucketTitle,
      accuracySum: 0,
      attempts: 0,
      wrongCount: 0,
      dueCount: 0,
    };
    target.accuracySum += a.accuracyPercent;
    target.attempts += 1;
    weakSpotMap.set(key, target);
  }

  const weakSpots = finalizeWeakSpots(weakSpotMap);

  const strongSubjects = subjectRows
    .filter((r) => r.attempts > 0 && r.avgPercent >= 80)
    .sort((a, b) => b.avgPercent - a.avgPercent)
    .map((r) => r.subjectName);

  const focusSubjects = subjectRows
    .filter(
      (r) =>
        (r.attempts > 0 && r.avgPercent < 75) ||
        (completed.length >= 3 && r.attempts === 0),
    )
    .sort((a, b) => a.avgPercent - b.avgPercent)
    .map((r) => r.subjectName);

  const essayGradedCount = snapshot.answers.filter(
    (a) => a.status === 'teacher_graded',
  ).length;
  const essayPendingCount = snapshot.answers.filter(
    (a) => a.status === 'submitted',
  ).length;

  const { teacherRemark, parentActionTips } = buildPedagogicalSummary({
    studentName: params.studentName,
    semester,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    overallAvgPercent,
    srsDueCount: null,
    strongSubjects,
    focusSubjects,
    weakSpots,
  });

  return {
    studentName: params.studentName,
    className: params.className?.trim() || 'Lớp 4',
    email: params.email.trim(),
    generatedAtIso,
    generatedDateVi: formatDateVi(generatedAtIso),
    periodLabel: `Báo cáo học tập gửi Phụ huynh · ${semesterLabel} (Dữ liệu đồng bộ Cloud)`,
    semester,
    semesterLabel,
    level: snapshot.profile?.currentLevel ?? 1,
    totalXp: snapshot.profile?.totalXp ?? 0,
    studyDays: snapshot.profile?.activeStudyDates.length ?? 0,
    totalCompletedAttempts: completed.length,
    weeklyAttempts: weekly.length,
    weeklyMinutes: Math.max(0, Math.round(weeklySeconds / 60)),
    overallAvgPercent,
    srsDueCount: null,
    totalActiveWrongCount: 0,
    essayGradedCount,
    essayPendingCount,
    subjectRows,
    weakSpots,
    questionTypeWeaknesses: [],
    strongSubjects,
    focusSubjects,
    teacherRemark,
    parentActionTips,
  };
}

/**
 * Generates a clean, warm Vietnamese plain-text summary ready to paste
 * directly into Zalo or Messenger for parents.
 */
export function buildParentZaloSummaryText(report: LearningReportData): string {
  const lines: string[] = [
    `BÁO CÁO TỰ HỌC LỚP 4 — ${report.studentName} (${report.className})`,
    `Phạm vi: ${report.semesterLabel} · Ngày xuất: ${report.generatedDateVi}`,
    '',
    '1. TỔNG QUAN:',
    `• Chính xác TB: ${report.overallAvgPercent}% (${report.totalCompletedAttempts} lượt hoàn thành)`,
    `• 7 ngày qua: ${report.weeklyAttempts} bài (${report.weeklyMinutes} phút thực hành)`,
    `• Chuyên cần: ${report.studyDays} ngày học · Cấp ${report.level} (${report.totalXp.toLocaleString('vi-VN')} XP)`,
  ];

  if (report.srsDueCount !== null && report.srsDueCount > 0) {
    lines.push(`• Câu sai cần ôn nhắc lại hôm nay: ${report.srsDueCount} câu`);
  }

  lines.push('', '2. ĐIỂM YẾU CẦN ƯU TIÊN CỦNG CỐ:');
  if (report.weakSpots.length === 0) {
    lines.push('• Chưa ghi nhận lỗ hổng nổi bật — con đang giữ phong độ học tập ổn định.');
  } else {
    report.weakSpots.slice(0, 3).forEach((spot, idx) => {
      const metrics: string[] = [];
      if (spot.accuracyPercent !== null) metrics.push(`TB ${spot.accuracyPercent}%`);
      if (spot.wrongCount > 0) metrics.push(`${spot.wrongCount} câu cần ôn`);
      const metricText = metrics.length > 0 ? ` (${metrics.join(' · ')})` : '';
      const tag = spot.severity === 'priority' ? '[Ưu tiên] ' : '';
      lines.push(`${idx + 1}. ${tag}${spot.subjectName} — ${spot.topicTitle}${metricText}`);
    });
  }

  const activeSubjects = report.subjectRows.filter((r) => r.attempts > 0 || r.wrongCount > 0);
  if (activeSubjects.length > 0) {
    lines.push('', '3. KẾT QUẢ THEO MÔN:');
    activeSubjects.forEach((row) => {
      const wrongNote = row.wrongCount > 0 ? ` · ${row.wrongCount} câu cần ôn` : '';
      lines.push(
        `• ${row.subjectName}: TB ${row.avgPercent}% (${row.attempts} lượt · ${row.statusLabel}${wrongNote})`,
      );
    });
  }

  lines.push('', '4. GỢI Ý ĐỒNG HÀNH 15 PHÚT/NGÀY:');
  report.parentActionTips.slice(0, 3).forEach((tip, idx) => {
    lines.push(`${idx + 1}. ${tip}`);
  });

  lines.push('', '— Vương Quốc Tri Thức Lớp 4');
  return lines.join('\n');
}

