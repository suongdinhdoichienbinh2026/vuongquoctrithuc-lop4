import { Question, SemesterId } from '../types/curriculum';
import {
  MISTAKE_REASON_TAGS,
  MistakeNoteMap,
  MistakeReasonTagId,
} from './mistakeNotes';
import {
  ReportSemesterFilter,
  resolveAttemptSemester,
  SemesterLookupMaps,
} from './semesterUtils';
import {
  isRecordDueForSrs,
  WrongBankSubjectStats,
  WrongQuestionBankMap,
  WrongQuestionRecord,
} from './wrongQuestionBank';

export interface ValleyMilestoneProgress {
  masteredCount: number;
  pendingCount: number;
  dueNowCount: number;
  nextGoal: number;
  remainingToGoal: number;
  progressPercent: number;
  rankLabel: string;
  encouragementText: string;
  isAllClear: boolean;
}

export interface MistakePatternInsight {
  tagId: MistakeReasonTagId;
  label: string;
  count: number;
  tip: string;
}

export interface SemesterQuickCount {
  pending: number;
  mastered: number;
  dueNow: number;
  total: number;
}

export type ValleySemesterCounts = Record<ReportSemesterFilter, SemesterQuickCount>;

export interface ValleySubjectGroups<T extends { id: string }> {
  needsReview: T[];
  masteredOnly: T[];
  empty: T[];
  totalPendingQuestions: number;
  totalDueQuestions: number;
  totalMasteredQuestions: number;
}

const MILESTONE_TARGETS = [5, 10, 20, 35, 50, 75, 100, 150, 200, 300, 500];

const MISTAKE_REASON_TIPS: Record<MistakeReasonTagId, string> = {
  missed_detail: 'Đọc chậm lại đề và gạch chân dữ kiện quan trọng trước khi chọn đáp án.',
  calc_error: 'Đặt tính cẩn thận ra nháp và thử tính ngược lại một lần trước khi nộp.',
  forgot_rule: 'Mở nhanh Hướng dẫn 3 bước để ôn lại công thức hoặc từ vựng cốt lõi.',
  misread_question: 'Đọc kỹ câu hỏi yêu cầu tìm gì để tránh chọn nhầm đáp án gần đúng.',
};

/**
 * Strip Vietnamese diacritics for forgiving keyword search in Training Valley.
 */
export function normalizeVietnameseSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim();
}

export function matchesValleySearch(
  query: string,
  fields: Array<string | undefined | null>,
): boolean {
  const normalizedQuery = normalizeVietnameseSearch(query);
  if (!normalizedQuery) return true;
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = normalizeVietnameseSearch(
    fields.filter((f): f is string => Boolean(f)).join(' '),
  );
  return tokens.every((token) => haystack.includes(token));
}

/**
 * Compute student-friendly conquest milestone, rank label, and bite-sized encouragement
 * from existing local wrong-bank counts (0 server reads/writes).
 */
export function computeValleyMilestone(
  masteredCount: number,
  pendingCount: number,
  dueNowCount: number,
): ValleyMilestoneProgress {
  const safeMastered = Math.max(0, Math.floor(masteredCount));
  const safePending = Math.max(0, Math.floor(pendingCount));
  const safeDue = Math.max(0, Math.floor(dueNowCount));
  const total = safeMastered + safePending;
  const isAllClear = total > 0 && safePending === 0;

  const nextGoal =
    MILESTONE_TARGETS.find((target) => target > safeMastered) ??
    Math.ceil((safeMastered + 1) / 100) * 100;
  const prevGoal =
    [...MILESTONE_TARGETS].reverse().find((target) => target <= safeMastered) ?? 0;

  const span = Math.max(1, nextGoal - prevGoal);
  const progressPercent = isAllClear
    ? 100
    : Math.min(100, Math.max(0, Math.round(((safeMastered - prevGoal) / span) * 100)));
  const remainingToGoal = Math.max(0, nextGoal - safeMastered);

  let rankLabel = 'Người khởi hành';
  if (isAllClear && safeMastered >= 20) {
    rankLabel = 'Bậc thầy chinh phục';
  } else if (safeMastered >= 100) {
    rankLabel = 'Hiệp sĩ Kiên trì';
  } else if (safeMastered >= 50) {
    rankLabel = 'Chiến binh Vững vàng';
  } else if (safeMastered >= 20) {
    rankLabel = 'Thợ săn Lỗi sai';
  } else if (safeMastered >= 5) {
    rankLabel = 'Tân binh Chăm chỉ';
  }

  let encouragementText: string;
  if (total === 0) {
    encouragementText = 'Chưa có câu sai nào — con đang giữ phong độ rất tốt!';
  } else if (isAllClear) {
    encouragementText = `Xuất sắc! Con đã làm vững toàn bộ ${safeMastered.toLocaleString('vi-VN')} câu từng sai.`;
  } else if (remainingToGoal <= 3) {
    encouragementText = `Chỉ còn ${remainingToGoal} câu nữa là đạt mốc ${nextGoal} câu đã vững!`;
  } else if (safeDue > 0) {
    const biteSize = Math.min(safeDue, 5);
    encouragementText = `Có ${safeDue.toLocaleString('vi-VN')} câu đến lịch ôn — làm gọn ${biteSize} câu ngay nhé!`;
  } else {
    const biteSize = Math.min(safePending, 5);
    encouragementText = `Mỗi lượt ôn ${biteSize} câu giúp con tiến nhanh tới mốc ${nextGoal} câu vững.`;
  }

  return {
    masteredCount: safeMastered,
    pendingCount: safePending,
    dueNowCount: safeDue,
    nextGoal,
    remainingToGoal,
    progressPercent,
    rankLabel,
    encouragementText,
    isAllClear,
  };
}

/**
 * Identify the most common personal mistake tag among the currently scoped question IDs
 * so students get actionable reflection feedback and 1-tap targeted practice.
 */
export function computeTopMistakePattern(
  mistakeNotes: MistakeNoteMap,
  scopedQuestionIds: string[],
): MistakePatternInsight | null {
  if (scopedQuestionIds.length === 0) return null;
  const counts = new Map<MistakeReasonTagId, number>();

  for (const qId of scopedQuestionIds) {
    const record = mistakeNotes[qId];
    if (!record || record.tags.length === 0) continue;
    for (const tagId of record.tags) {
      counts.set(tagId, (counts.get(tagId) ?? 0) + 1);
    }
  }

  if (counts.size === 0) return null;

  let topTag: MistakeReasonTagId | null = null;
  let topCount = 0;
  for (const opt of MISTAKE_REASON_TAGS) {
    const count = counts.get(opt.id) ?? 0;
    if (count > topCount) {
      topCount = count;
      topTag = opt.id;
    }
  }

  if (!topTag || topCount === 0) return null;
  const tagMeta = MISTAKE_REASON_TAGS.find((t) => t.id === topTag);
  if (!tagMeta) return null;

  return {
    tagId: topTag,
    label: tagMeta.label,
    count: topCount,
    tip: MISTAKE_REASON_TIPS[topTag],
  };
}

/**
 * Return bite-sized sprint options (e.g. 5 or 10 questions) so large backlogs feel approachable.
 */
export function getValleySprintChoices(availableCount: number): number[] {
  const safe = Math.max(0, Math.floor(availableCount));
  if (safe === 0) return [];
  if (safe <= 5) return [safe];
  if (safe <= 10) return [5, safe];
  return [5, 10];
}

/**
 * Resolve a wrong-bank question to 'hk1' or 'hk2' consistently across semester filtering and quick counts.
 */
export function resolveWrongRecordSemester(
  record: WrongQuestionRecord,
  question: Question,
  semesterLookup: SemesterLookupMaps,
): SemesterId {
  let resolved = resolveAttemptSemester(
    {
      targetId: question.lessonId || question.topicId || question.examIds?.[0],
      targetType: question.lessonId ? 'lesson' : question.topicId ? 'topic' : 'exam',
      title: record.lastSourceTitle,
    },
    semesterLookup,
  );
  if (resolved === 'unknown' && question.topicId) {
    resolved = resolveAttemptSemester(
      { targetId: question.topicId, targetType: 'topic', title: record.lastSourceTitle },
      semesterLookup,
    );
  }
  if (resolved === 'unknown' && question.examIds?.length) {
    resolved = resolveAttemptSemester(
      { targetId: question.examIds[0], targetType: 'exam', title: record.lastSourceTitle },
      semesterLookup,
    );
  }
  return resolved === 'unknown' ? 'hk1' : resolved;
}

/**
 * Compute quick counters for 'all', 'hk1', and 'hk2' in a single local pass (0 server reads).
 */
export function computeValleySemesterCounts(
  wrongBank: WrongQuestionBankMap,
  questionMap: Record<string, Question>,
  semesterLookup: SemesterLookupMaps,
  nowMs = Date.now(),
): ValleySemesterCounts {
  const makeBucket = (): SemesterQuickCount => ({
    pending: 0,
    mastered: 0,
    dueNow: 0,
    total: 0,
  });
  const result: ValleySemesterCounts = {
    all: makeBucket(),
    hk1: makeBucket(),
    hk2: makeBucket(),
  };

  for (const [qId, record] of Object.entries(wrongBank)) {
    const question = questionMap[qId];
    if (!question) continue;
    const sem = resolveWrongRecordSemester(record, question, semesterLookup);
    const isPending = record.status === 'needs_review';
    const isDue = isRecordDueForSrs(record, nowMs);

    const targets: SemesterQuickCount[] = [result.all, result[sem]];
    for (const bucket of targets) {
      bucket.total += 1;
      if (isPending) {
        bucket.pending += 1;
      } else {
        bucket.mastered += 1;
      }
      if (isDue) {
        bucket.dueNow += 1;
      }
    }
  }

  return result;
}

/**
 * Group subjects cleanly into: needsReview (priority), masteredOnly, and empty (0 records)
 * with aggregate quick counts for clean grouped UI display.
 */
export function groupValleySubjects<T extends { id: string }>(
  subjects: T[],
  statsBySubject: Record<string, WrongBankSubjectStats>,
): ValleySubjectGroups<T> {
  const needsReview: T[] = [];
  const masteredOnly: T[] = [];
  const empty: T[] = [];
  let totalPendingQuestions = 0;
  let totalDueQuestions = 0;
  let totalMasteredQuestions = 0;

  for (const subj of subjects) {
    const st = statsBySubject[subj.id];
    const pending = st?.pending ?? 0;
    const mastered = st?.mastered ?? 0;
    const dueNow = st?.dueNow ?? 0;
    const total = st?.total ?? 0;

    totalPendingQuestions += pending;
    totalDueQuestions += dueNow;
    totalMasteredQuestions += mastered;

    if (pending > 0) {
      needsReview.push(subj);
    } else if (mastered > 0) {
      masteredOnly.push(subj);
    } else if (total === 0) {
      empty.push(subj);
    } else {
      masteredOnly.push(subj);
    }
  }

  needsReview.sort((a, b) => {
    const aSt = statsBySubject[a.id];
    const bSt = statsBySubject[b.id];
    const aPending = aSt?.pending ?? 0;
    const bPending = bSt?.pending ?? 0;
    if (bPending !== aPending) return bPending - aPending;
    const aDue = aSt?.dueNow ?? 0;
    const bDue = bSt?.dueNow ?? 0;
    if (bDue !== aDue) return bDue - aDue;
    return (bSt?.total ?? 0) - (aSt?.total ?? 0);
  });

  masteredOnly.sort((a, b) => {
    const aMastered = statsBySubject[a.id]?.mastered ?? 0;
    const bMastered = statsBySubject[b.id]?.mastered ?? 0;
    return bMastered - aMastered;
  });

  return {
    needsReview,
    masteredOnly,
    empty,
    totalPendingQuestions,
    totalDueQuestions,
    totalMasteredQuestions,
  };
}
