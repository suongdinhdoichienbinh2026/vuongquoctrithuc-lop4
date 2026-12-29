import {
  ExamMeta,
  LessonMeta,
  PracticeMode,
  Question,
  SavedSession,
  StudyMode,
  SubjectId,
  TopicMeta,
} from '../types/curriculum';
import { WrongQuestionBankMap } from './wrongQuestionBank';

export type CatalogSortOption = 'default' | 'priority_todo' | 'shortest_first';

/**
 * Strips Vietnamese diacritics & normalizes whitespace so searching
 * "phan so", "de 3", or "tuan 20" matches "Phân số", "Đề 3", "Tuần 20".
 */
export function normalizeVietnameseSearch(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

export function matchesVietnameseQuery(text: string | undefined | null, rawQuery: string): boolean {
  const normalizedQuery = normalizeVietnameseSearch(rawQuery);
  if (!normalizedQuery) return true;
  if (!text) return false;
  const normalizedText = normalizeVietnameseSearch(text);
  if (normalizedText.includes(normalizedQuery)) return true;
  // Multi-word AND match so "toan de 5" matches "Đề ôn tập Toán số 5"
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length <= 1) return false;
  return tokens.every((token) => normalizedText.includes(token));
}

export interface SmartNextRecommendation {
  kind: 'wrong_review' | 'low_score_retry' | 'next_lesson' | 'next_exam' | 'next_topic';
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  mode: PracticeMode;
  targetId: string;
  targetTitle: string;
  questionIds: string[];
  durationMinutes: number;
  overrideStudyMode?: StudyMode;
  shuffleQuestions?: boolean;
  forceShuffleOptions?: boolean;
}

export interface ComputeSmartNextParams {
  subjectId: SubjectId;
  subjectName: string;
  studyMode: StudyMode;
  adminDurationOverride?: number;
  lessonsAllowed: boolean;
  topicsAllowed: boolean;
  examsAllowed: boolean;
  semesterLessons: LessonMeta[];
  semesterTopics: TopicMeta[];
  semesterExams: ExamMeta[];
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  getLessonQuestions: (lessonId: string) => Question[];
  getTopicQuestions: (topicId: string) => Question[];
  getExamQuestions: (examId: string) => Question[];
  resolveScopedTargetId?: (rawId: string) => string;
  resolveScopedTitle?: (rawTitle: string) => string;
}

/**
 * Pure client-side smart recommendation engine (0 server reads/writes).
 * Priority:
 *  1. Active wrong questions in the current subject -> 1-click targeted mistake drill
 *  2. Lowest-scoring completed lesson/exam (< 80%) -> targeted retry
 *  3. First uncompleted lesson (or exam/topic) with questions in the active scope
 */
export function computeSubjectSmartRecommendation(
  params: ComputeSmartNextParams,
): SmartNextRecommendation | null {
  const {
    subjectId,
    subjectName,
    studyMode,
    adminDurationOverride,
    lessonsAllowed,
    topicsAllowed,
    examsAllowed,
    semesterLessons,
    semesterTopics,
    semesterExams,
    sessions,
    wrongBank,
    getLessonQuestions,
    getTopicQuestions,
    getExamQuestions,
    resolveScopedTargetId = (id) => id,
    resolveScopedTitle = (title) => title,
  } = params;

  // Build quick lookup of completed best accuracy per targetId
  const bestByTargetKey = new Map<string, SavedSession>();
  for (const s of sessions) {
    if (s.status !== 'completed' || s.subjectId !== subjectId) continue;
    const key = `${s.mode}:${s.targetId}`;
    const prev = bestByTargetKey.get(key);
    if (!prev || s.accuracyPercent > prev.accuracyPercent) {
      bestByTargetKey.set(key, s);
    }
  }

  // 1. Active wrong questions in this subject -> 1-click Mistake Review drill
  const subjectWrongRecords = Object.values(wrongBank)
    .filter((rec) => rec.subjectId === subjectId && rec.status === 'needs_review')
    .sort((a, b) => b.wrongCount - a.wrongCount || b.lastWrongAtIso.localeCompare(a.lastWrongAtIso));

  if (subjectWrongRecords.length > 0) {
    // Only keep question IDs that exist in current subject curriculum
    const validWrongIds: string[] = [];
    const availableIds = new Set<string>();
    for (const l of semesterLessons) {
      for (const q of getLessonQuestions(l.id)) availableIds.add(q.id);
    }
    for (const t of semesterTopics) {
      for (const q of getTopicQuestions(t.id)) availableIds.add(q.id);
    }
    for (const ex of semesterExams) {
      for (const q of getExamQuestions(ex.id)) availableIds.add(q.id);
    }

    for (const rec of subjectWrongRecords) {
      if (availableIds.has(rec.questionId)) {
        validWrongIds.push(rec.questionId);
      }
      if (validWrongIds.length >= 12) break;
    }

    if (validWrongIds.length > 0) {
      const totalWrong = subjectWrongRecords.filter((r) => availableIds.has(r.questionId)).length;
      const drillCount = validWrongIds.length;
      return {
        kind: 'wrong_review',
        kicker: 'Gợi ý ôn tập ưu tiên',
        title: `Ôn nhanh ${drillCount} câu hay sai môn ${subjectName}`,
        subtitle:
          totalWrong > drillCount
            ? `Đang có ${totalWrong} câu cần ôn lại · Làm gói ${drillCount} câu để sửa dứt điểm lỗi sai`
            : `Làm lại đúng ${drillCount} câu đã sai để củng cố kiến thức vững hơn`,
        ctaLabel: 'Ôn câu sai ngay',
        mode: 'topic',
        targetId: `smart_wrong_review_${subjectId}`,
        targetTitle: `Ôn nhanh ${drillCount} câu hay sai`,
        questionIds: validWrongIds,
        durationMinutes: Math.max(8, Math.round(drillCount * 1.5)),
        overrideStudyMode: 'practice',
        shuffleQuestions: true,
        forceShuffleOptions: true,
      };
    }
  }

  // 2. Lowest-scoring completed lesson (< 80%) in active scope
  if (lessonsAllowed) {
    let weakLesson: {
      lesson: LessonMeta;
      scopedId: string;
      scopedTitle: string;
      qIds: string[];
      bestAccuracy: number;
    } | null = null;

    for (const lesson of semesterLessons) {
      const qs = getLessonQuestions(lesson.id);
      if (qs.length === 0) continue;
      const scopedId = resolveScopedTargetId(lesson.id);
      const best = bestByTargetKey.get(`lesson:${scopedId}`);
      if (best && best.accuracyPercent < 80) {
        if (!weakLesson || best.accuracyPercent < weakLesson.bestAccuracy) {
          weakLesson = {
            lesson,
            scopedId,
            scopedTitle: resolveScopedTitle(lesson.title),
            qIds: qs.map((q) => q.id),
            bestAccuracy: best.accuracyPercent,
          };
        }
      }
    }

    if (weakLesson) {
      return {
        kind: 'low_score_retry',
        kicker: 'Gợi ý cải thiện điểm',
        title: weakLesson.scopedTitle,
        subtitle: `Điểm cao nhất hiện tại ${weakLesson.bestAccuracy}% · ${weakLesson.qIds.length} câu hỏi · Làm lại để đạt ≥80%`,
        ctaLabel: 'Luyện lại bài này',
        mode: 'lesson',
        targetId: weakLesson.scopedId,
        targetTitle: weakLesson.scopedTitle,
        questionIds: weakLesson.qIds,
        durationMinutes:
          adminDurationOverride ?? Math.max(5, weakLesson.lesson.estimatedMinutes),
        overrideStudyMode: studyMode,
        shuffleQuestions: true,
        forceShuffleOptions: true,
      };
    }
  }

  // 3. Next uncompleted lesson in active scope
  if (lessonsAllowed) {
    for (const lesson of semesterLessons) {
      const qs = getLessonQuestions(lesson.id);
      if (qs.length === 0) continue;
      const scopedId = resolveScopedTargetId(lesson.id);
      const best = bestByTargetKey.get(`lesson:${scopedId}`);
      if (!best) {
        const scopedTitle = resolveScopedTitle(lesson.title);
        return {
          kind: 'next_lesson',
          kicker: 'Gợi ý học tiếp theo',
          title: scopedTitle,
          subtitle: `${qs.length} câu hỏi · Bài học tiếp theo chưa hoàn thành`,
          ctaLabel: studyMode === 'mock_exam' ? 'Thi thử ngay' : 'Vào học ngay',
          mode: 'lesson',
          targetId: scopedId,
          targetTitle: scopedTitle,
          questionIds: qs.map((q) => q.id),
          durationMinutes: adminDurationOverride ?? Math.max(5, lesson.estimatedMinutes),
          overrideStudyMode: studyMode,
        };
      }
    }
  }

  // 4. Next uncompleted exam in active scope
  if (examsAllowed) {
    for (const exam of semesterExams) {
      const qs = getExamQuestions(exam.id);
      if (qs.length === 0) continue;
      const best = bestByTargetKey.get(`exam:${exam.id}`);
      if (!best) {
        const effectiveMode: StudyMode = exam.defaultStudyMode ?? studyMode;
        return {
          kind: 'next_exam',
          kicker: 'Gợi ý luyện đề tiếp theo',
          title: exam.title,
          subtitle: `${qs.length} câu hỏi · ${adminDurationOverride ?? exam.durationMinutes} phút · Bộ đề tiếp theo chưa làm`,
          ctaLabel: effectiveMode === 'mock_exam' ? 'Vào thi thử' : 'Làm đề ngay',
          mode: 'exam',
          targetId: exam.id,
          targetTitle: exam.title,
          questionIds: qs.map((q) => q.id),
          durationMinutes: adminDurationOverride ?? exam.durationMinutes,
          overrideStudyMode: effectiveMode,
        };
      }
    }
  }

  // 5. Fallback: first uncompleted topic
  if (topicsAllowed) {
    for (const topic of semesterTopics) {
      const qs = getTopicQuestions(topic.id);
      if (qs.length === 0) continue;
      const scopedId = resolveScopedTargetId(topic.id);
      const best = bestByTargetKey.get(`topic:${scopedId}`);
      if (!best) {
        const scopedTitle = resolveScopedTitle(topic.title);
        return {
          kind: 'next_topic',
          kicker: 'Gợi ý chuyên đề tiếp theo',
          title: scopedTitle,
          subtitle: `${qs.length} câu hỏi · Ôn tổng hợp theo chuyên đề`,
          ctaLabel: 'Bắt đầu ngay',
          mode: 'topic',
          targetId: scopedId,
          targetTitle: scopedTitle,
          questionIds: qs.map((q) => q.id),
          durationMinutes:
            adminDurationOverride ?? Math.max(15, Math.min(60, Math.round(qs.length * 1.5))),
          overrideStudyMode: studyMode,
        };
      }
    }
  }

  return null;
}

export interface QuickCatalogSearchItem {
  id: string;
  mode: PracticeMode;
  modeLabel: string;
  title: string;
  subtitle: string;
  questionCount: number;
  questionIds: string[];
  targetId: string;
  targetTitle: string;
  durationMinutes: number;
  overrideStudyMode?: StudyMode;
  hasDraft: boolean;
  bestAccuracy?: number;
}

export function sortCatalogEntries<T>(
  items: T[],
  sortBy: CatalogSortOption,
  getMeta: (item: T) => {
    hasDraft: boolean;
    needsReview: boolean;
    isDone: boolean;
    questionCount: number;
  },
): T[] {
  if (sortBy === 'default') return items;
  return [...items].sort((a, b) => {
    const ma = getMeta(a);
    const mb = getMeta(b);
    if (sortBy === 'shortest_first') {
      const qa = ma.questionCount > 0 ? ma.questionCount : 99999;
      const qb = mb.questionCount > 0 ? mb.questionCount : 99999;
      return qa - qb;
    }
    // priority_todo: in_progress (0) -> needs_review (1) -> todo (2) -> done (3)
    const rank = (m: typeof ma) => {
      if (m.hasDraft) return 0;
      if (m.needsReview) return 1;
      if (!m.isDone) return 2;
      return 3;
    };
    return rank(ma) - rank(mb);
  });
}
