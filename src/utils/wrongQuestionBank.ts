import {
  LessonMeta,
  Question,
  QuestionGradeResult,
  SavedSession,
  SubjectId,
  TopicMeta,
} from '../types/curriculum';

export const WRONG_BANK_STORAGE_KEY = 'vqtt_wrong_bank_v1';
export const WRONG_BANK_META_KEY = 'vqtt_wrong_bank_meta_v1';

export type WrongQuestionStatus = 'needs_review' | 'mastered';

export interface WrongQuestionRecord {
  questionId: string;
  subjectId: SubjectId;
  topicId: string;
  lessonId: string;
  wrongCount: number;
  correctCount: number;
  status: WrongQuestionStatus;
  firstWrongAtIso: string;
  lastWrongAtIso: string;
  lastMasteredAtIso?: string;
  lastSourceTitle: string;
  lastEarnedPoints: number;
  maxPoints: number;
  lastStatus: 'wrong' | 'partial' | 'correct';
  lastRecordedSessionId?: string;
}

export type WrongQuestionBankMap = Record<string, WrongQuestionRecord>;

interface WrongBankMeta {
  processedSessionIds: string[];
}

export interface WrongBankUpdateSummary {
  nextBank: WrongQuestionBankMap;
  newlyAddedCount: number;
  newlyMasteredCount: number;
  totalWrongInSession: number;
}

export interface WrongBankSubjectStats {
  pending: number;
  mastered: number;
  total: number;
}

export interface WrongBankStats {
  totalRecords: number;
  pendingCount: number;
  masteredCount: number;
  bySubject: Record<string, WrongBankSubjectStats>;
}

export interface WrongQuestionEntry {
  record: WrongQuestionRecord;
  question: Question;
}

export interface WrongLessonGroup {
  lessonId: string;
  lessonTitle: string;
  lessonSummary: string;
  lessonOrder: number;
  topicId: string;
  topicTitle: string;
  entries: WrongQuestionEntry[];
  pendingCount: number;
  masteredCount: number;
  totalWrongAttempts: number;
}

export interface WrongTopicGroup {
  topicId: string;
  topicTitle: string;
  topicOrder: number;
  lessons: WrongLessonGroup[];
  pendingCount: number;
  masteredCount: number;
}

let activeWrongBankUid: string | null = null;

export function setWrongBankStorageUser(uid: string | null): void {
  const cleaned = typeof uid === 'string' ? uid.trim() : '';
  activeWrongBankUid = cleaned.length > 0 ? cleaned : null;
}

function getScopedWrongBankKey(): string {
  return activeWrongBankUid
    ? `${WRONG_BANK_STORAGE_KEY}_${activeWrongBankUid}`
    : WRONG_BANK_STORAGE_KEY;
}

function getScopedWrongBankMetaKey(): string {
  return activeWrongBankUid
    ? `${WRONG_BANK_META_KEY}_${activeWrongBankUid}`
    : WRONG_BANK_META_KEY;
}

function hasStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function loadRawWrongBank(): WrongQuestionBankMap {
  if (!hasStorage()) return {};
  try {
    const raw = window.localStorage.getItem(getScopedWrongBankKey());
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as WrongQuestionBankMap;
  } catch {
    return {};
  }
}

export function saveWrongBank(bank: WrongQuestionBankMap): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(getScopedWrongBankKey(), JSON.stringify(bank));
  } catch (err) {
    console.error('Failed to persist wrong question bank:', err);
  }
}

function loadMeta(): WrongBankMeta {
  if (!hasStorage()) return { processedSessionIds: [] };
  try {
    const raw = window.localStorage.getItem(getScopedWrongBankMetaKey());
    if (!raw) return { processedSessionIds: [] };
    const parsed = JSON.parse(raw) as Partial<WrongBankMeta>;
    return {
      processedSessionIds: Array.isArray(parsed.processedSessionIds)
        ? parsed.processedSessionIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return { processedSessionIds: [] };
  }
}

function saveMeta(meta: WrongBankMeta): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(
      getScopedWrongBankMetaKey(),
      JSON.stringify({
        processedSessionIds: meta.processedSessionIds.slice(-300),
      }),
    );
  } catch {
    // Ignore storage quota errors for metadata
  }
}

function markSessionProcessed(sessionId: string): void {
  const meta = loadMeta();
  if (!meta.processedSessionIds.includes(sessionId)) {
    meta.processedSessionIds.push(sessionId);
    saveMeta(meta);
  }
}

/**
 * Reconciles the stored wrong-question bank with:
 * 1) Any previously completed sessions that haven't been backfilled yet (one-time per sessionId).
 * 2) Current curriculum metadata from questionMap (subjectId / topicId / lessonId / points).
 * 3) Prunes orphaned question IDs that no longer exist once questionMap is loaded.
 */
export function syncWrongBankWithSessionsAndCurriculum(
  currentBank: WrongQuestionBankMap,
  sessions: SavedSession[],
  questionMap: Record<string, Question>,
): WrongQuestionBankMap {
  const hasQuestionsLoaded = Object.keys(questionMap).length > 0;
  if (!hasQuestionsLoaded) {
    return currentBank;
  }

  let changed = false;
  const next: WrongQuestionBankMap = {};

  // 1. Reconcile existing records against live curriculum
  for (const [qId, rec] of Object.entries(currentBank)) {
    const liveQ = questionMap[qId];
    if (!liveQ) {
      changed = true;
      continue;
    }
    if (
      rec.subjectId !== liveQ.subjectId ||
      rec.topicId !== liveQ.topicId ||
      rec.lessonId !== liveQ.lessonId ||
      rec.maxPoints !== liveQ.points
    ) {
      next[qId] = {
        ...rec,
        subjectId: liveQ.subjectId,
        topicId: liveQ.topicId,
        lessonId: liveQ.lessonId,
        maxPoints: liveQ.points,
      };
      changed = true;
    } else {
      next[qId] = rec;
    }
  }

  // 2. Backfill historical completed sessions (chronological order, oldest first)
  const meta = loadMeta();
  const processedSet = new Set(meta.processedSessionIds);
  const completedSessions = sessions
    .filter((s) => s.status === 'completed' && !processedSet.has(s.sessionId))
    .slice()
    .sort((a, b) => a.updatedAtIso.localeCompare(b.updatedAtIso));

  let metaChanged = false;

  for (const sess of completedSessions) {
    const wrongSet = new Set(sess.wrongQuestionIds ?? []);
    for (const qId of sess.questionIds) {
      const q = questionMap[qId];
      if (!q) continue;

      if (wrongSet.has(qId)) {
        const prev = next[qId];
        if (!prev) {
          next[qId] = {
            questionId: q.id,
            subjectId: q.subjectId,
            topicId: q.topicId,
            lessonId: q.lessonId,
            wrongCount: 1,
            correctCount: 0,
            status: 'needs_review',
            firstWrongAtIso: sess.updatedAtIso,
            lastWrongAtIso: sess.updatedAtIso,
            lastSourceTitle: sess.targetTitle,
            lastEarnedPoints: 0,
            maxPoints: q.points,
            lastStatus: 'wrong',
            lastRecordedSessionId: sess.sessionId,
          };
          changed = true;
        } else if (prev.lastRecordedSessionId !== sess.sessionId) {
          next[qId] = {
            ...prev,
            subjectId: q.subjectId,
            topicId: q.topicId,
            lessonId: q.lessonId,
            wrongCount: prev.wrongCount + 1,
            status: 'needs_review',
            lastWrongAtIso: sess.updatedAtIso,
            lastSourceTitle: sess.targetTitle,
            maxPoints: q.points,
            lastStatus: 'wrong',
            lastRecordedSessionId: sess.sessionId,
          };
          changed = true;
        }
      } else if (next[qId] && next[qId].lastRecordedSessionId !== sess.sessionId) {
        const prev = next[qId];
        next[qId] = {
          ...prev,
          status: 'mastered',
          correctCount: prev.correctCount + 1,
          lastMasteredAtIso: sess.updatedAtIso,
          lastEarnedPoints: q.points,
          maxPoints: q.points,
          lastStatus: 'correct',
          lastRecordedSessionId: sess.sessionId,
        };
        changed = true;
      }
    }
    processedSet.add(sess.sessionId);
    metaChanged = true;
  }

  if (metaChanged) {
    saveMeta({ processedSessionIds: Array.from(processedSet) });
  }
  if (changed) {
    saveWrongBank(next);
    return next;
  }
  return currentBank;
}

/**
 * Records a single checked question during Practice Mode immediately so learners
 * don't lose mistakes even if they exit before submitting the entire session.
 */
export function recordSingleCheckIntoWrongBank(
  currentBank: WrongQuestionBankMap,
  sessionId: string,
  sourceTitle: string,
  question: Question,
  grade: QuestionGradeResult,
): WrongQuestionBankMap {
  const nowIso = new Date().toISOString();
  const prev = currentBank[question.id];

  if (grade.status !== 'correct') {
    const alreadyRecordedThisSession = prev?.lastRecordedSessionId === sessionId;
    const nextRecord: WrongQuestionRecord = prev
      ? {
          ...prev,
          subjectId: question.subjectId,
          topicId: question.topicId,
          lessonId: question.lessonId,
          wrongCount: alreadyRecordedThisSession ? prev.wrongCount : prev.wrongCount + 1,
          status: 'needs_review',
          lastWrongAtIso: nowIso,
          lastSourceTitle: sourceTitle,
          lastEarnedPoints: grade.earnedPoints,
          maxPoints: grade.maxPoints,
          lastStatus: grade.status,
          lastRecordedSessionId: sessionId,
        }
      : {
          questionId: question.id,
          subjectId: question.subjectId,
          topicId: question.topicId,
          lessonId: question.lessonId,
          wrongCount: 1,
          correctCount: 0,
          status: 'needs_review',
          firstWrongAtIso: nowIso,
          lastWrongAtIso: nowIso,
          lastSourceTitle: sourceTitle,
          lastEarnedPoints: grade.earnedPoints,
          maxPoints: grade.maxPoints,
          lastStatus: grade.status,
          lastRecordedSessionId: sessionId,
        };

    const nextBank = { ...currentBank, [question.id]: nextRecord };
    saveWrongBank(nextBank);
    return nextBank;
  }

  // If answered correctly and it already exists in the bank, mark it mastered!
  if (prev) {
    const alreadyRecordedThisSession = prev.lastRecordedSessionId === sessionId;
    const nextRecord: WrongQuestionRecord = {
      ...prev,
      subjectId: question.subjectId,
      topicId: question.topicId,
      lessonId: question.lessonId,
      correctCount: alreadyRecordedThisSession ? prev.correctCount : prev.correctCount + 1,
      status: 'mastered',
      lastMasteredAtIso: nowIso,
      lastEarnedPoints: grade.earnedPoints,
      maxPoints: grade.maxPoints,
      lastStatus: 'correct',
      lastRecordedSessionId: sessionId,
    };
    const nextBank = { ...currentBank, [question.id]: nextRecord };
    saveWrongBank(nextBank);
    return nextBank;
  }

  return currentBank;
}

/**
 * Updates the wrong-question bank when a full session is submitted & graded.
 * Avoids double-counting mistakes already captured via single-check in the same session.
 */
export function recordSessionIntoWrongBank(
  currentBank: WrongQuestionBankMap,
  session: SavedSession,
  grades: Record<string, QuestionGradeResult>,
  questionMap: Record<string, Question>,
): WrongBankUpdateSummary {
  const nowIso = session.updatedAtIso || new Date().toISOString();
  const nextBank: WrongQuestionBankMap = { ...currentBank };
  let newlyAddedCount = 0;
  let newlyMasteredCount = 0;
  let totalWrongInSession = 0;

  for (const qId of session.questionIds) {
    const q = questionMap[qId];
    const grade = grades[qId];
    if (!q || !grade) continue;

    const prev = nextBank[qId];
    const alreadyRecordedThisSession = prev?.lastRecordedSessionId === session.sessionId;

    if (grade.status !== 'correct') {
      totalWrongInSession += 1;
      if (!prev || prev.status === 'mastered') {
        newlyAddedCount += 1;
      }

      nextBank[qId] = prev
        ? {
            ...prev,
            subjectId: q.subjectId,
            topicId: q.topicId,
            lessonId: q.lessonId,
            wrongCount: alreadyRecordedThisSession ? prev.wrongCount : prev.wrongCount + 1,
            status: 'needs_review',
            lastWrongAtIso: nowIso,
            lastSourceTitle: session.targetTitle,
            lastEarnedPoints: grade.earnedPoints,
            maxPoints: grade.maxPoints,
            lastStatus: grade.status,
            lastRecordedSessionId: session.sessionId,
          }
        : {
            questionId: q.id,
            subjectId: q.subjectId,
            topicId: q.topicId,
            lessonId: q.lessonId,
            wrongCount: 1,
            correctCount: 0,
            status: 'needs_review',
            firstWrongAtIso: nowIso,
            lastWrongAtIso: nowIso,
            lastSourceTitle: session.targetTitle,
            lastEarnedPoints: grade.earnedPoints,
            maxPoints: grade.maxPoints,
            lastStatus: grade.status,
            lastRecordedSessionId: session.sessionId,
          };
    } else if (prev) {
      if (
        prev.status === 'needs_review' ||
        (alreadyRecordedThisSession && prev.lastStatus === 'correct')
      ) {
        newlyMasteredCount += 1;
      }
      nextBank[qId] = {
        ...prev,
        subjectId: q.subjectId,
        topicId: q.topicId,
        lessonId: q.lessonId,
        correctCount: alreadyRecordedThisSession ? prev.correctCount : prev.correctCount + 1,
        status: 'mastered',
        lastMasteredAtIso: nowIso,
        lastEarnedPoints: grade.earnedPoints,
        maxPoints: grade.maxPoints,
        lastStatus: 'correct',
        lastRecordedSessionId: session.sessionId,
      };
    }
  }

  saveWrongBank(nextBank);
  markSessionProcessed(session.sessionId);

  return {
    nextBank,
    newlyAddedCount,
    newlyMasteredCount,
    totalWrongInSession,
  };
}

export function markQuestionMasteredInBank(
  currentBank: WrongQuestionBankMap,
  questionId: string,
): WrongQuestionBankMap {
  const prev = currentBank[questionId];
  if (!prev) return currentBank;
  const nextBank: WrongQuestionBankMap = {
    ...currentBank,
    [questionId]: {
      ...prev,
      status: 'mastered',
      lastMasteredAtIso: new Date().toISOString(),
    },
  };
  saveWrongBank(nextBank);
  return nextBank;
}

export function requeueQuestionInBank(
  currentBank: WrongQuestionBankMap,
  questionId: string,
): WrongQuestionBankMap {
  const prev = currentBank[questionId];
  if (!prev) return currentBank;
  const nextBank: WrongQuestionBankMap = {
    ...currentBank,
    [questionId]: {
      ...prev,
      status: 'needs_review',
      lastWrongAtIso: new Date().toISOString(),
    },
  };
  saveWrongBank(nextBank);
  return nextBank;
}

export function removeQuestionFromWrongBank(
  currentBank: WrongQuestionBankMap,
  questionId: string,
): WrongQuestionBankMap {
  if (!currentBank[questionId]) return currentBank;
  const nextBank = { ...currentBank };
  delete nextBank[questionId];
  saveWrongBank(nextBank);
  return nextBank;
}

export function clearMasteredInWrongBank(
  currentBank: WrongQuestionBankMap,
  subjectId?: SubjectId,
): WrongQuestionBankMap {
  const nextBank: WrongQuestionBankMap = {};
  for (const [qId, rec] of Object.entries(currentBank)) {
    const matchesSubject = !subjectId || rec.subjectId === subjectId;
    if (rec.status === 'mastered' && matchesSubject) {
      continue;
    }
    nextBank[qId] = rec;
  }
  saveWrongBank(nextBank);
  return nextBank;
}

export function getWrongBankStats(
  bank: WrongQuestionBankMap,
  questionMap: Record<string, Question>,
): WrongBankStats {
  const bySubject: Record<string, WrongBankSubjectStats> = {};
  let pendingCount = 0;
  let masteredCount = 0;

  for (const rec of Object.values(bank)) {
    const liveQ = questionMap[rec.questionId];
    if (!liveQ) continue;
    const subjId = liveQ.subjectId;
    if (!bySubject[subjId]) {
      bySubject[subjId] = { pending: 0, mastered: 0, total: 0 };
    }
    bySubject[subjId].total += 1;
    if (rec.status === 'needs_review') {
      pendingCount += 1;
      bySubject[subjId].pending += 1;
    } else {
      masteredCount += 1;
      bySubject[subjId].mastered += 1;
    }
  }

  return {
    totalRecords: pendingCount + masteredCount,
    pendingCount,
    masteredCount,
    bySubject,
  };
}

export function groupWrongQuestionsByTopicAndLesson(
  bank: WrongQuestionBankMap,
  subjectId: SubjectId,
  statusFilter: 'needs_review' | 'mastered' | 'all',
  topics: TopicMeta[],
  lessons: LessonMeta[],
  questionMap: Record<string, Question>,
): WrongTopicGroup[] {
  const topicMap = new Map(topics.map((t) => [t.id, t]));
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));

  const topicBuckets = new Map<
    string,
    {
      topicId: string;
      topicTitle: string;
      topicOrder: number;
      lessonBuckets: Map<string, WrongLessonGroup>;
    }
  >();

  for (const rec of Object.values(bank)) {
    const q = questionMap[rec.questionId];
    if (!q || q.subjectId !== subjectId) continue;
    if (statusFilter !== 'all' && rec.status !== statusFilter) continue;

    const topicMeta = topicMap.get(q.topicId);
    const lessonMeta = lessonMap.get(q.lessonId);

    const topicId = q.topicId || 'uncategorized_topic';
    const topicTitle = topicMeta?.title ?? 'Chuyên đề tổng hợp';
    const topicOrder = topicMeta?.order ?? 999;

    const lessonId = q.lessonId || 'uncategorized_lesson';
    const lessonTitle = lessonMeta?.title ?? 'Bài học tổng hợp';
    const lessonSummary = lessonMeta?.summary ?? '';
    const lessonOrder = lessonMeta?.order ?? 999;

    let tBucket = topicBuckets.get(topicId);
    if (!tBucket) {
      tBucket = {
        topicId,
        topicTitle,
        topicOrder,
        lessonBuckets: new Map(),
      };
      topicBuckets.set(topicId, tBucket);
    }

    let lBucket = tBucket.lessonBuckets.get(lessonId);
    if (!lBucket) {
      lBucket = {
        lessonId,
        lessonTitle,
        lessonSummary,
        lessonOrder,
        topicId,
        topicTitle,
        entries: [],
        pendingCount: 0,
        masteredCount: 0,
        totalWrongAttempts: 0,
      };
      tBucket.lessonBuckets.set(lessonId, lBucket);
    }

    lBucket.entries.push({ record: rec, question: q });
    lBucket.totalWrongAttempts += rec.wrongCount;
    if (rec.status === 'needs_review') {
      lBucket.pendingCount += 1;
    } else {
      lBucket.masteredCount += 1;
    }
  }

  const result: WrongTopicGroup[] = [];

  for (const tBucket of topicBuckets.values()) {
    const sortedLessons = Array.from(tBucket.lessonBuckets.values()).sort((a, b) => {
      if (b.pendingCount !== a.pendingCount) return b.pendingCount - a.pendingCount;
      return a.lessonOrder - b.lessonOrder;
    });

    for (const lesson of sortedLessons) {
      lesson.entries.sort((a, b) => {
        if (a.record.status !== b.record.status) {
          return a.record.status === 'needs_review' ? -1 : 1;
        }
        if (b.record.wrongCount !== a.record.wrongCount) {
          return b.record.wrongCount - a.record.wrongCount;
        }
        return b.record.lastWrongAtIso.localeCompare(a.record.lastWrongAtIso);
      });
    }

    const pendingCount = sortedLessons.reduce((s, l) => s + l.pendingCount, 0);
    const masteredCount = sortedLessons.reduce((s, l) => s + l.masteredCount, 0);

    result.push({
      topicId: tBucket.topicId,
      topicTitle: tBucket.topicTitle,
      topicOrder: tBucket.topicOrder,
      lessons: sortedLessons,
      pendingCount,
      masteredCount,
    });
  }

  result.sort((a, b) => {
    if (b.pendingCount !== a.pendingCount) return b.pendingCount - a.pendingCount;
    return a.topicOrder - b.topicOrder;
  });

  return result;
}

/** Sanitizes targetId for Firestore security rule compliance (`^[a-zA-Z0-9_\-]+$`, <= 128 chars) */
export function buildSafeValleyTargetId(prefix: string, rawId: string): string {
  const clean = rawId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const combined = `valley_${prefix}_${clean}`;
  return combined.slice(0, 120);
}
