import { AppSettingsRecord } from '../firebase/sharedDbTypes';
import { SubjectId } from '../types/curriculum';

export const DEFAULT_CURRICULUM_VERSION = 'v0';
export const ALL_SUBJECTS_WILDCARD = '*';
export const MAX_CLOUD_QUESTION_SUBJECTS = 30;

/**
 * Resolves the curriculum cache version key strictly from `appSettings.curriculumVersion`,
 * NEVER from `appSettings.updatedAtIso`.
 *
 * Result: Editing general system settings (banner, guest mode, access control, timers, AI tutor)
 * updates `appSettings.updatedAt` without invalidating student curriculum caches.
 */
export function resolveCurriculumVersionKey(
  appSettings?: Pick<AppSettingsRecord, 'curriculumVersion'> | null,
): string {
  const raw = typeof appSettings?.curriculumVersion === 'string'
    ? appSettings.curriculumVersion.trim()
    : '';
  return raw || DEFAULT_CURRICULUM_VERSION;
}

/**
 * Sanitizes the bounded list of subject IDs that have published teacher-authored/edited
 * questions stored in Firestore.
 */
export function sanitizeCloudQuestionSubjects(
  input: unknown,
): string[] | undefined {
  if (!Array.isArray(input)) return undefined;
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of input) {
    if (typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 64) continue;
    if (trimmed === ALL_SUBJECTS_WILDCARD) {
      return [ALL_SUBJECTS_WILDCARD];
    }
    if (/^[a-zA-Z0-9_-]+$/.test(trimmed) && !seen.has(trimmed)) {
      seen.add(trimmed);
      out.push(trimmed);
      if (out.length >= MAX_CLOUD_QUESTION_SUBJECTS) break;
    }
  }
  return out;
}

/**
 * Decides whether the client should query Firestore `/questions` on-demand for `subjectId`.
 *
 * - If `cloudQuestionSubjects` is explicitly known (`string[]`):
 *   - `[]` -> returns `false` (0 Firestore reads! Bundled baseline bank is authoritative).
 *   - `['*']` -> returns `true` (full bank was synced/seeded to Cloud).
 *   - `['toan', ...]` -> returns `true` ONLY for subjects actually modified on Cloud.
 * - If `cloudQuestionSubjects` is `undefined` (legacy `/appSettings/global` written before this upgrade):
 *   - Returns `true` so on-demand per-subject loading still discovers any pre-existing Cloud edits;
 *     the per-subject IndexedDB cache then stores even an empty `[]` result for 7 days.
 */
export function shouldFetchCloudQuestionsForSubject(
  subjectId: SubjectId | string,
  appSettings?: Pick<AppSettingsRecord, 'cloudQuestionSubjects'> | null,
): boolean {
  if (!appSettings) return false;
  const list = appSettings.cloudQuestionSubjects;
  if (list === undefined) return true;
  if (list.length === 0) return false;
  return list.includes(ALL_SUBJECTS_WILDCARD) || list.includes(subjectId);
}

/**
 * Merges newly touched question subject IDs into an existing `cloudQuestionSubjects` list.
 */
export function mergeCloudQuestionSubjects(
  existing: string[] | undefined,
  addedSubjectIds: string[] = [],
  markAllSubjects = false,
): string[] {
  if (markAllSubjects || existing?.includes(ALL_SUBJECTS_WILDCARD)) {
    return [ALL_SUBJECTS_WILDCARD];
  }
  const merged = new Set<string>(existing ?? []);
  for (const raw of addedSubjectIds) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) continue;
    if (trimmed === ALL_SUBJECTS_WILDCARD) return [ALL_SUBJECTS_WILDCARD];
    if (/^[a-zA-Z0-9_-]+$/.test(trimmed)) {
      merged.add(trimmed);
    }
  }
  return Array.from(merged).slice(0, MAX_CLOUD_QUESTION_SUBJECTS);
}

/**
 * Generates a compact version token when curriculum content is published or modified.
 */
export function generateNextCurriculumVersion(nowMs = Date.now()): string {
  return `cv_${Math.max(1, Math.floor(nowMs)).toString(36)}`;
}
