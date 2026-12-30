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

// ============================================================================
// Phase 2 Helpers: Shared-PC Cache Security, Content Manifest & Idle Listener
// ============================================================================

export const ENROLLMENT_IDLE_PAUSE_MS = 2 * 60 * 1000; // 2 minutes

export interface ContentManifestShape {
  simSubjects?: string[];
  resourceSubjects?: string[];
  hasCustomQuests?: boolean;
  hasCustomMiniGames?: boolean;
}

/**
 * Prefixes of IndexedDB cache keys containing Admin PII/drafts or private per-user records.
 * Cleared on `signOut()` so shared school computers never leak data across accounts,
 * while preserving public published curriculum/simulation caches (0 extra reads on next sign-in).
 */
export const SENSITIVE_IDB_CACHE_PREFIXES = [
  'vqtt_admin_',
  'vqtt_idb_admin_',
  'vqtt_user_profile_cache_',
  'vqtt_user_stats_write_ts_v1_',
  'vqtt_my_whitelist_',
  'vqtt_cloud_sessions_',
  'vqtt_progress_sync_meta_',
  'vqtt_student_progress_docs_',
  'vqtt_student_achievements_',
  'vqtt_my_student_answers_',
  'vqtt_idb_player_profile_',
  'vqtt_idb_my_xp_txs_',
  'vqtt_idb_my_quest_claims_',
  'vqtt_idb_my_minigame_runs_',
] as const;

export const SENSITIVE_IDB_EXACT_KEYS = [
  'vqtt_pending_student_count_v1',
  'vqtt_approved_student_count_v1',
  'vqtt_idb_gamification_audit_v1',
] as const;

export const SENSITIVE_LS_CACHE_PREFIXES = [
  'vqtt_user_profile_cache_v1_',
  'vqtt_user_stats_write_ts_v1_',
  'vqtt_synced_attempts_v1_',
  'vqtt_synced_progress_subj_v1_',
  'vqtt_synced_completed_attempts_v1_',
  'vqtt_synced_cloud_ach_v1_',
  'vqtt_synced_xp_events_v1_',
  'vqtt_synced_player_ach_v1_',
  'vqtt_synced_quest_claims_v1_',
  'vqtt_synced_mg_runs_v1_',
] as const;

export const SENSITIVE_LS_EXACT_KEYS = [
  'vqtt_last_gradebook_sheet_v1',
] as const;

export function isSensitiveIdbCacheKey(key: string): boolean {
  if (!key) return false;
  if ((SENSITIVE_IDB_EXACT_KEYS as readonly string[]).includes(key)) return true;
  return SENSITIVE_IDB_CACHE_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export function isSensitiveLocalStorageKey(key: string): boolean {
  if (!key) return false;
  if ((SENSITIVE_LS_EXACT_KEYS as readonly string[]).includes(key)) return true;
  return SENSITIVE_LS_CACHE_PREFIXES.some((prefix) => key.startsWith(prefix));
}

function normalizeSubjectIdList(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const set = new Set<string>();
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const clean = item.trim().slice(0, 64);
    if (clean && /^[a-zA-Z0-9_-]+$/.test(clean)) {
      set.add(clean);
    }
    if (set.size >= 30) break;
  }
  return Array.from(set).sort();
}

export function sanitizeContentManifest(raw: unknown): ContentManifestShape | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const obj = raw as Record<string, unknown>;
  const out: ContentManifestShape = {};
  const simSubjects = normalizeSubjectIdList(obj.simSubjects);
  if (simSubjects !== undefined) out.simSubjects = simSubjects;
  const resourceSubjects = normalizeSubjectIdList(obj.resourceSubjects);
  if (resourceSubjects !== undefined) out.resourceSubjects = resourceSubjects;
  if (typeof obj.hasCustomQuests === 'boolean') out.hasCustomQuests = obj.hasCustomQuests;
  if (typeof obj.hasCustomMiniGames === 'boolean') out.hasCustomMiniGames = obj.hasCustomMiniGames;
  return Object.keys(out).length > 0 ? out : undefined;
}

export function mergeContentManifest(
  prev: ContentManifestShape | undefined,
  patch: Partial<ContentManifestShape>,
): ContentManifestShape {
  const merged: ContentManifestShape = { ...(prev ?? {}) };
  if (patch.simSubjects !== undefined) {
    merged.simSubjects = normalizeSubjectIdList(patch.simSubjects) ?? [];
  }
  if (patch.resourceSubjects !== undefined) {
    merged.resourceSubjects = normalizeSubjectIdList(patch.resourceSubjects) ?? [];
  }
  if (typeof patch.hasCustomQuests === 'boolean') {
    merged.hasCustomQuests = patch.hasCustomQuests;
  }
  if (typeof patch.hasCustomMiniGames === 'boolean') {
    merged.hasCustomMiniGames = patch.hasCustomMiniGames;
  }
  return merged;
}

function areSortedListsEqual(a?: string[], b?: string[]): boolean {
  if (a === undefined && b === undefined) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function areContentManifestsEqual(
  a: ContentManifestShape | undefined,
  b: ContentManifestShape | undefined,
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    areSortedListsEqual(a.simSubjects, b.simSubjects) &&
    areSortedListsEqual(a.resourceSubjects, b.resourceSubjects) &&
    a.hasCustomQuests === b.hasCustomQuests &&
    a.hasCustomMiniGames === b.hasCustomMiniGames
  );
}

/**
 * Returns true ONLY when the manifest explicitly lists populated subject IDs
 * AND `subjectId` is NOT present. When the manifest field is `undefined`
 * (not yet initialized on Cloud), returns false so existing data is NEVER hidden.
 */
export function shouldSkipSubjectByManifest(
  manifestSubjects: string[] | undefined,
  subjectId: string,
): boolean {
  if (!Array.isArray(manifestSubjects)) return false;
  return !manifestSubjects.includes(subjectId);
}

/**
 * Returns true ONLY when the manifest boolean flag is explicitly `false`.
 * When `undefined` (not yet initialized), returns false so custom records are fetched normally.
 */
export function shouldSkipCollectionByManifestFlag(flag: boolean | undefined): boolean {
  return flag === false;
}

export interface VisibilityPauseTimerApi {
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (handle: unknown) => void;
}

/**
 * Pure lifecycle controller for pausing a live Firestore `onSnapshot` listener
 * when the browser tab stays hidden beyond `idleDelayMs` (default 2 minutes),
 * and transparently re-attaching it as soon as the user returns to the tab.
 */
export function createVisibilityPauseController(params: {
  attach: () => () => void;
  idleDelayMs?: number;
  initiallyHidden?: boolean;
  timers?: VisibilityPauseTimerApi;
}): {
  onVisibilityChange: (hidden: boolean) => void;
  isAttached: () => boolean;
  dispose: () => void;
} {
  const delayMs = params.idleDelayMs ?? ENROLLMENT_IDLE_PAUSE_MS;
  const timers: VisibilityPauseTimerApi = params.timers ?? {
    setTimeout: (fn, ms) => globalThis.setTimeout(fn, ms),
    clearTimeout: (h) => globalThis.clearTimeout(h as ReturnType<typeof setTimeout>),
  };

  let disposed = false;
  let unsub: (() => void) | null = null;
  let idleTimer: unknown = null;

  const clearIdleTimer = () => {
    if (idleTimer !== null) {
      timers.clearTimeout(idleTimer);
      idleTimer = null;
    }
  };

  const ensureAttached = () => {
    if (disposed || unsub !== null) return;
    unsub = params.attach();
  };

  const detach = () => {
    if (unsub !== null) {
      const fn = unsub;
      unsub = null;
      fn();
    }
  };

  if (!params.initiallyHidden) {
    ensureAttached();
  }

  return {
    onVisibilityChange(hidden: boolean) {
      if (disposed) return;
      if (hidden) {
        if (idleTimer === null && unsub !== null) {
          idleTimer = timers.setTimeout(() => {
            idleTimer = null;
            if (!disposed) {
              detach();
            }
          }, delayMs);
        }
      } else {
        clearIdleTimer();
        ensureAttached();
      }
    },
    isAttached() {
      return unsub !== null;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      clearIdleTimer();
      detach();
    },
  };
}


