import { QuestionGradeResult, UserAnswer } from '../types/curriculum';

export const CONNECTION_CHECK_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
export const MAX_STUDENT_ANSWERS_UPLOAD_PER_SESSION = 12;

/**
 * Determines whether a Firestore query result should be persisted into IndexedDB cache.
 * - Non-empty results are always cached.
 * - Server-confirmed empty results (`[]`) MUST also be cached so empty collections
 *   do not trigger repeated `getDocs` + `getDocsFromServer` reads on every view switch.
 * - Only genuinely offline empty cache snapshots (`fromCache && !serverConfirmed && itemCount === 0`)
 *   are skipped so the client retries once back online.
 */
export function shouldCacheFirestoreQueryResult(
  itemCount: number,
  fromCache: boolean,
  serverConfirmed: boolean,
): boolean {
  if (itemCount > 0) return true;
  return !fromCache || serverConfirmed;
}

/**
 * Decides whether a student's answer needs a dedicated `/studentAnswers/{attemptId}_{qId}` document
 * for Admin Essay Grading.
 *
 * Quota & pedagogical rules:
 * - `essay`: always upload if non-empty (requires manual teacher grading).
 * - `word_problem`: upload if non-empty (multi-step reasoning reviewed by teacher).
 * - `convenient_calc`: upload ONLY if non-empty AND either multi-step (`>= 2` filled steps)
 *   or not 100% auto-graded correct. Single-blank 100%-correct fill-in items are already
 *   persisted in `users/{uid}/progress` and do not need separate Cloud grading documents.
 * - Objective questions (`multiple_choice`, `multi_part_choice`, `vertical_math`, etc.): never upload.
 */
export function shouldUploadStudentAnswerForGrading(
  answer: UserAnswer | undefined,
  grade?: Pick<QuestionGradeResult, 'earnedPoints' | 'maxPoints'> | null,
): boolean {
  if (!answer) return false;

  if (answer.kind === 'essay') {
    return typeof answer.text === 'string' && answer.text.trim().length > 0;
  }

  if (answer.kind === 'word_problem') {
    const stepEntries = answer.steps ? Object.values(answer.steps) : [];
    const hasStep = stepEntries.some(
      (s) =>
        s?.statementIndex !== null && s?.statementIndex !== undefined ||
        Boolean(s?.expressionText?.trim()) ||
        Boolean(s?.resultText?.trim()),
    );
    const hasFinal =
      typeof answer.finalAnswerText === 'string' && answer.finalAnswerText.trim().length > 0;
    const hasFreeText =
      typeof answer.freeText === 'string' && answer.freeText.trim().length > 0;
    return hasStep || hasFinal || hasFreeText;
  }

  if (answer.kind === 'convenient_calc') {
    const filledSteps = answer.stepValues
      ? Object.values(answer.stepValues).filter((s) => typeof s === 'string' && s.trim().length > 0)
      : [];
    const hasFreeText =
      typeof answer.freeText === 'string' && answer.freeText.trim().length > 0;
    if (filledSteps.length === 0 && !hasFreeText) {
      return false;
    }
    const isMultiStep = filledSteps.length >= 2 || hasFreeText;
    const isPerfectAuto =
      grade != null &&
      grade.maxPoints > 0 &&
      grade.earnedPoints >= grade.maxPoints - 0.001;
    return isMultiStep || !isPerfectAuto;
  }

  return false;
}

/**
 * Checks whether the last Firestore connectivity probe is still within the 24-hour TTL window.
 */
export function isConnectionCheckFresh(
  lastCheckedMs: number | null | undefined,
  nowMs = Date.now(),
  ttlMs = CONNECTION_CHECK_TTL_MS,
): boolean {
  if (typeof lastCheckedMs !== 'number' || !Number.isFinite(lastCheckedMs) || lastCheckedMs <= 0) {
    return false;
  }
  return nowMs - lastCheckedMs >= 0 && nowMs - lastCheckedMs < ttlMs;
}

/**
 * Returns only entries in `nextMap` that actually changed compared to `prevMap`
 * (filtering out both identical references and structurally identical cloned objects).
 * Prevents O(N) redundant Firestore writes when Admin CMS saves a single override.
 */
export function diffRecordEntries<T>(
  prevMap: Record<string, T | undefined> | undefined,
  nextMap: Record<string, T | undefined> | undefined,
): Array<[string, T]> {
  if (!nextMap) return [];
  const changed: Array<[string, T]> = [];
  for (const [id, nextVal] of Object.entries(nextMap)) {
    if (nextVal === undefined) continue;
    const prevVal = prevMap?.[id];
    if (prevVal === nextVal) continue;
    if (prevVal !== undefined) {
      try {
        if (JSON.stringify(prevVal) === JSON.stringify(nextVal)) {
          continue;
        }
      } catch {
        // Fallback to treating non-serializable values as changed
      }
    }
    changed.push([id, nextVal]);
  }
  return changed;
}

/**
 * Determines whether a CMS mutation actually affects published student-visible curriculum
 * and therefore warrants bumping `/appSettings/global.curriculumVersion`.
 * Draft-only edits and no-op updates MUST NOT invalidate all students' 30-day caches.
 */
export function shouldBumpCurriculumVersion(params: {
  patchedSubjects: Array<{ status?: string }>;
  patchedExams: Array<{ status?: string }>;
  patchedTopics: Array<{ status?: string }>;
  patchedLessons: Array<{ status?: string }>;
  patchedQuestions: Array<{ status?: string }>;
  hiddenSyncOpsCount: number;
}): boolean {
  if (params.hiddenSyncOpsCount > 0) return true;
  const hasPublished = (items: Array<{ status?: string }>) =>
    items.some((item) => item.status === 'published');
  return (
    hasPublished(params.patchedSubjects) ||
    hasPublished(params.patchedExams) ||
    hasPublished(params.patchedTopics) ||
    hasPublished(params.patchedLessons) ||
    hasPublished(params.patchedQuestions)
  );
}

