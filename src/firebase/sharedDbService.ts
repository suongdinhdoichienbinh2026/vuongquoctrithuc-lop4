import {
  collection,
  deleteDoc,
  doc,
  DocumentData,
  getDoc,
  getDocs,
  limit,
  query,
  Query,
  QueryDocumentSnapshot,
  QuerySnapshot,
  serverTimestamp,
  setDoc,
  startAfter,
  Timestamp,
  Unsubscribe,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  auth,
  db,
  getDocsCacheFirst,
  handleFirestoreError,
  isQuotaExceededError,
  markConnectionVerified,
  OperationType,
  storage,
  waitForPrefetchedAppSettingsDoc,
} from './config';
import {
  trackFirestoreRead,
  trackFirestoreWrite,
  updateQuotaMonitorSettings,
} from './quotaMonitor';
import {
  deleteCachedEntriesByPrefix,
  deleteCachedEntry,
  fetchWithPersistentCache,
  getCachedEnvelope,
  getCachedEnvelopeSync,
  patchCachedValue,
  setCachedEnvelope,
  setCachedEnvelopeSync,
} from './persistentCache';
import {
  generateNextCurriculumVersion,
  mergeCloudQuestionSubjects,
  resolveCurriculumVersionKey,
  sanitizeCloudQuestionSubjects,
  shouldFetchCloudCatalogMetadata,
  shouldFetchCloudQuestionsForSubject,
} from '../utils/curriculumQuotaHelper';
import {
  areContentManifestsEqual,
  MAX_STUDENT_ANSWERS_UPLOAD_PER_SESSION,
  mergeContentManifest,
  sanitizeContentManifest,
  shouldUploadStudentAnswerForGrading,
} from '../utils/firestoreQuotaHelpers';
import { normalizeQuestionForDisplay } from '../utils/questionDisplayNormalizer';
import {
  AchievementRecord,
  AdminLogRecord,
  AnswerKeyRecord,
  AppSettingsRecord,
  BackupRecord,
  ChapterRecord,
  ContentManifest,
  ContentStatus,
  ExamSetRecord,
  HiddenBaselineIds,
  ImportJobRecord,
  KnowledgeUnitRecord,
  LessonRecord,
  MediaAssetRecord,
  QuestionRecord,
  ReviewQueueRecord,
  ScoringRubricRecord,
  SHARED_COLLECTIONS,
  SourceDocumentRecord,
  StudentAnswerRecord,
  StudentAttemptRecord,
  StudentProgressRecord,
  SubjectRecord,
  TopicRecord,
} from './sharedDbTypes';
import {
  ExamMeta,
  LessonMeta,
  Question,
  QuestionGradeResult,
  SavedSession,
  SubjectId,
  SubjectMeta,
  TopicMeta,
  UserAnswer,
} from '../types/curriculum';
import { EXAMS, LESSONS, TOPICS } from '../data/curriculumMeta';
import { ALL_QUESTIONS } from '../data/questionBank';
import { SUBJECTS } from '../data/subjects';
import {
  AccessControlConfig,
  normalizeAccessControl,
  sanitizeAccessControlForCloud,
} from '../utils/accessControl';

export function sanitizeDocId(raw: string, maxLen = 120): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : `id_${Date.now()}`;
}

export function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string' && val.length > 0) return val;
  return new Date().toISOString();
}

/**
 * Strip undefined values recursively from plain objects/arrays so Firestore native Maps
 * never fail serialization, while preserving class instances like Firestore FieldValue/Timestamp.
 */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function stripUndefined<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (isPlainObject(input)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return input;
}

/**
 * Convert an app Question into a Firestore QuestionRecord's native payload map
 * (strictly native Firestore Maps/Lists — zero JSON.stringify).
 */
export function extractQuestionPayload(q: Question): Record<string, unknown> {
  const baseKeys = new Set([
    'id',
    'subjectId',
    'topicId',
    'lessonId',
    'examIds',
    'type',
    'difficulty',
    'points',
    'prompt',
    'hints',
  ]);
  const payload: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(q)) {
    if (!baseKeys.has(key) && value !== undefined) {
      payload[key] = stripUndefined(value);
    }
  }
  return payload;
}

/**
 * Hydrate a Firestore QuestionRecord back into a strongly-typed Question.
 */
export function questionRecordToQuestion(rec: QuestionRecord): Question {
  const base = {
    id: rec.id,
    subjectId: rec.subjectId,
    topicId: rec.topicId,
    lessonId: rec.lessonId,
    examIds: Array.isArray(rec.examSetIds) ? rec.examSetIds : [],
    type: rec.type,
    difficulty: rec.difficulty,
    points: rec.points,
    prompt: rec.prompt,
    hints: {
      step1: String(rec.hints?.step1 ?? ''),
      step2: String(rec.hints?.step2 ?? ''),
      step3: String(rec.hints?.step3 ?? ''),
    },
  };
  return normalizeQuestionForDisplay({
    ...rec.payload,
    ...base,
  } as Question);
}

export function questionToQuestionRecord(
  question: Question,
  status: ContentStatus = 'published',
): QuestionRecord {
  const safeId = sanitizeDocId(question.id);
  const nowIso = new Date().toISOString();
  return {
    id: safeId,
    subjectId: sanitizeDocId(question.subjectId, 64) as SubjectId,
    topicId: sanitizeDocId(question.topicId),
    lessonId: sanitizeDocId(question.lessonId),
    examSetIds: question.examIds.map((id) => sanitizeDocId(id)).slice(0, 50),
    type: question.type,
    difficulty: question.difficulty,
    points: Math.max(0.25, Math.min(100, Number(question.points) || 1)),
    prompt: question.prompt.slice(0, 4000) || 'Câu hỏi',
    hints: {
      step1: (question.hints?.step1 ?? '').slice(0, 1000),
      step2: (question.hints?.step2 ?? '').slice(0, 1000),
      step3: (question.hints?.step3 ?? '').slice(0, 1500),
    },
    payload: extractQuestionPayload(question),
    status,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}

export function buildAnswerSummaryFromQuestion(q: Question): string {
  switch (q.type) {
    case 'multiple_choice': {
      const opt = q.options.find((o) => o.id === q.correctOptionId);
      return opt ? `${opt.id.toUpperCase()}. ${opt.text}` : q.correctOptionId;
    }
    case 'multi_part_choice':
      return q.statements.map((s) => `${s.label}: ${s.isTrue ? 'Đ' : 'S'}`).join(' | ');
    case 'vertical_math':
      return `${q.operandA} ${q.operator} ${q.operandB} = ${q.finalResult.displayAnswer}`;
    case 'convenient_calc':
      return q.steps.map((s) => s.displayAnswer).join(' -> ');
    case 'drag_drop':
      return q.zones.map((z) => `${z.label}: ${z.acceptedItemIds.join(', ')}`).join(' | ');
    case 'word_problem':
      return `${q.displayFinalAnswer} ${q.finalAnswerUnit}`.trim();
    case 'essay':
      return q.modelAnswer.slice(0, 1500);
    case 'sentence_order':
      return q.correctSentence.slice(0, 1500);
    case 'matching_pairs':
      return q.pairs
        .map((p) => `${p.leftText} -> ${p.rightText}`)
        .join(' | ')
        .slice(0, 1500);
  }
}

export function buildRubricGuideFromQuestion(q: Question): string {
  if ('rubricGuide' in q && typeof q.rubricGuide === 'string' && q.rubricGuide.trim()) {
    return q.rubricGuide.slice(0, 2000);
  }
  return `Hoàn thành chính xác yêu cầu câu hỏi đạt tối đa ${q.points} điểm.`;
}

// ============================================================================
// LIVE SUBSCRIPTIONS FOR PUBLISHED SHARED CONTENT (Works on ANY device / guest)
// ============================================================================
export interface PublishedCloudSnapshot {
  subjects: SubjectRecord[];
  chapters: ChapterRecord[];
  topics: TopicRecord[];
  lessons: LessonRecord[];
  knowledgeUnits: KnowledgeUnitRecord[];
  examSets: ExamSetRecord[];
  questions: QuestionRecord[];
  answerKeys: AnswerKeyRecord[];
  scoringRubrics: ScoringRubricRecord[];
  mediaAssets: MediaAssetRecord[];
  appSettings: AppSettingsRecord | null;
}

const PUBLISHED_CACHE_STORAGE_KEY = 'vqtt_published_curriculum_cache_v2';
const PUBLISHED_IDB_CACHE_KEY = 'vqtt_idb_published_curriculum_v4';
const PUBLISHED_SUBJECT_QUESTIONS_IDB_PREFIX = 'vqtt_idb_pub_q_v1_';
const PUBLISHED_CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days (version-checked via appSettings.curriculumVersion)
const PUBLISHED_PROBE_THROTTLE_MS = 12 * 60 * 60 * 1000; // Probe appSettings/global at most once every 12 hours

interface CachedPublishedCurriculum {
  versionKey: string;
  fetchedAtMs: number;
  lastProbedAtMs?: number;
  snapshot: PublishedCloudSnapshot;
}

interface CachedSubjectQuestions {
  versionKey: string;
  fetchedAtMs: number;
  questions: QuestionRecord[];
}

let inMemoryPublishedCache: CachedPublishedCurriculum | null = null;
let inflightPublishedFetch: Promise<PublishedCloudSnapshot | null> | null = null;
const inMemorySubjectQuestionsCache = new Map<string, CachedSubjectQuestions>();
const inflightSubjectQuestionsFetch = new Map<string, Promise<QuestionRecord[]>>();

async function readPublishedCurriculumCacheAsync(): Promise<CachedPublishedCurriculum | null> {
  if (inMemoryPublishedCache) return inMemoryPublishedCache;

  // 1. Try IndexedDB persistent cache first (no 5MB localStorage overflow!)
  const idbEnv = await getCachedEnvelope<CachedPublishedCurriculum>(PUBLISHED_IDB_CACHE_KEY, {
    allowStale: true,
  });
  if (idbEnv?.data?.snapshot && typeof idbEnv.data.fetchedAtMs === 'number') {
    inMemoryPublishedCache = idbEnv.data;
    return idbEnv.data;
  }

  // 2. Migrate any legacy localStorage entry into IndexedDB once and clean up localStorage space
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(PUBLISHED_CACHE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedPublishedCurriculum;
        if (
          parsed &&
          typeof parsed.versionKey === 'string' &&
          typeof parsed.fetchedAtMs === 'number' &&
          parsed.snapshot &&
          typeof parsed.snapshot === 'object'
        ) {
          inMemoryPublishedCache = parsed;
          void setCachedEnvelope(PUBLISHED_IDB_CACHE_KEY, parsed, {
            fetchedAtMs: parsed.fetchedAtMs,
            lastProbedAtMs: parsed.lastProbedAtMs,
            versionKey: parsed.versionKey,
          });
          window.localStorage.removeItem(PUBLISHED_CACHE_STORAGE_KEY);
          return parsed;
        }
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }
  return null;
}

function writePublishedCurriculumCache(entry: CachedPublishedCurriculum): void {
  inMemoryPublishedCache = entry;
  setCachedEnvelopeSync(PUBLISHED_IDB_CACHE_KEY, entry, {
    fetchedAtMs: entry.fetchedAtMs,
    lastProbedAtMs: entry.lastProbedAtMs,
    versionKey: entry.versionKey,
  });
  if (typeof window !== 'undefined') {
    try {
      // Remove legacy bloated localStorage copy so localStorage never hits 5MB quota
      window.localStorage.removeItem(PUBLISHED_CACHE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
}

export function invalidatePublishedSubjectQuestionsCache(subjectIds?: SubjectId[]): void {
  if (subjectIds && subjectIds.length > 0) {
    for (const sid of subjectIds) {
      inMemorySubjectQuestionsCache.delete(sid);
      inflightSubjectQuestionsFetch.delete(sid);
      deleteCachedEntry(`${PUBLISHED_SUBJECT_QUESTIONS_IDB_PREFIX}${sid}`);
    }
    return;
  }
  inMemorySubjectQuestionsCache.clear();
  inflightSubjectQuestionsFetch.clear();
  deleteCachedEntriesByPrefix(PUBLISHED_SUBJECT_QUESTIONS_IDB_PREFIX);
}

export function invalidatePublishedCurriculumCache(): void {
  inMemoryPublishedCache = null;
  inflightPublishedFetch = null;
  deleteCachedEntry(PUBLISHED_IDB_CACHE_KEY);
  invalidatePublishedSubjectQuestionsCache();
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PUBLISHED_CACHE_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

const PUBLIC_SETTINGS_CACHE_KEY = 'vqtt_public_app_settings_cache_v1';
const PUBLIC_SETTINGS_CACHE_TTL_MS = 60 * 60 * 1000; // 60 minutes (invalidated immediately on Admin save)
let inflightPublicSettingsFetch: Promise<AppSettingsRecord | null> | null = null;
let cachedPublicAppSettingsMem: { fetchedAtMs: number; data: AppSettingsRecord } | null = null;

function readFreshPublicAppSettings(): AppSettingsRecord | null {
  if (
    cachedPublicAppSettingsMem &&
    Date.now() - cachedPublicAppSettingsMem.fetchedAtMs < PUBLIC_SETTINGS_CACHE_TTL_MS
  ) {
    return cachedPublicAppSettingsMem.data;
  }
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PUBLIC_SETTINGS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { fetchedAtMs: number; data: AppSettingsRecord };
    if (parsed?.data && Date.now() - parsed.fetchedAtMs < PUBLIC_SETTINGS_CACHE_TTL_MS) {
      cachedPublicAppSettingsMem = parsed;
      return parsed.data;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function writePublicAppSettingsCache(settings: AppSettingsRecord): void {
  cachedPublicAppSettingsMem = { fetchedAtMs: Date.now(), data: settings };
  setCachedEnvelopeSync(PUBLIC_SETTINGS_CACHE_KEY, settings);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      PUBLIC_SETTINGS_CACHE_KEY,
      JSON.stringify(cachedPublicAppSettingsMem),
    );
  } catch {
    // Ignore storage errors
  }
}

function mapAppSettingsDoc(id: string, d: Record<string, unknown>): AppSettingsRecord {
  const hiddenBaselineIds =
    d.hiddenBaselineIds && typeof d.hiddenBaselineIds === 'object'
      ? (d.hiddenBaselineIds as HiddenBaselineIds)
      : undefined;
  const rawAccessControl =
    d.accessControl && typeof d.accessControl === 'object'
      ? (d.accessControl as Partial<AccessControlConfig>)
      : undefined;
  const accessControl = normalizeAccessControl(
    rawAccessControl
      ? rawAccessControl
      : typeof d.allowGuestPractice === 'boolean'
        ? { guestModeEnabled: d.allowGuestPractice }
        : undefined,
    hiddenBaselineIds?.subjects,
  );
  return {
    id: String(d.id || id),
    appDisplayName: String(d.appDisplayName || 'Vương Quốc Tri Thức'),
    defaultShuffleOptions: Boolean(d.defaultShuffleOptions ?? true),
    defaultSoundEnabled: Boolean(d.defaultSoundEnabled ?? true),
    allowGuestPractice: Boolean(d.allowGuestPractice ?? accessControl.guestModeEnabled),
    aiTutorEnabled: Boolean(d.aiTutorEnabled ?? false),
    mockExamLowTimePercent: Number(d.mockExamLowTimePercent ?? 20),
    mockExamTimers: (d.mockExamTimers as Partial<Record<SubjectId, number>>) || {},
    announcementBanner: typeof d.announcementBanner === 'string' ? d.announcementBanner : '',
    hiddenBaselineIds,
    accessControl,
    curriculumVersion:
      typeof d.curriculumVersion === 'string' && d.curriculumVersion.trim()
        ? d.curriculumVersion.trim().slice(0, 64)
        : undefined,
    cloudQuestionSubjects: sanitizeCloudQuestionSubjects(d.cloudQuestionSubjects),
    contentManifest: sanitizeContentManifest(d.contentManifest),
    status: (d.status as 'published' | 'draft') || 'published',
    createdAtIso: timestampToIso(d.createdAt),
    updatedAtIso: timestampToIso(d.updatedAt),
  };
}

/**
 * Synchronous 0-read lookup for the cached `/appSettings/global.contentManifest`.
 * Returns `null` when settings haven't loaded yet so callers fall back safely to normal fetching.
 */
export function getCachedContentManifest(): ContentManifest | null {
  const settings = readFreshPublicAppSettings();
  return settings?.contentManifest ?? null;
}

/**
 * Owner-only helper: updates `/appSettings/global.contentManifest` ONLY when the merged
 * manifest actually differs from the currently cached manifest (0 reads & 0 writes when unchanged).
 * Never bumps `curriculumVersion` so student curriculum caches remain intact.
 */
export async function syncContentManifestPatchToCloud(
  patch: Partial<ContentManifest>,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;

  let cached = readFreshPublicAppSettings();
  if (!cached) {
    try {
      cached = await fetchPublicAppSettings(false);
    } catch {
      cached = null;
    }
  }
  const prevManifest = cached?.contentManifest;
  const nextManifest = mergeContentManifest(prevManifest, patch);
  if (areContentManifestsEqual(prevManifest, nextManifest)) {
    return;
  }

  const dotUpdate: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  let hasFieldUpdate = false;
  if (patch.simSubjects !== undefined && nextManifest.simSubjects !== undefined) {
    dotUpdate['contentManifest.simSubjects'] = nextManifest.simSubjects;
    hasFieldUpdate = true;
  }
  if (patch.resourceSubjects !== undefined && nextManifest.resourceSubjects !== undefined) {
    dotUpdate['contentManifest.resourceSubjects'] = nextManifest.resourceSubjects;
    hasFieldUpdate = true;
  }
  if (typeof patch.hasCustomQuests === 'boolean') {
    dotUpdate['contentManifest.hasCustomQuests'] = nextManifest.hasCustomQuests;
    hasFieldUpdate = true;
  }
  if (typeof patch.hasCustomMiniGames === 'boolean') {
    dotUpdate['contentManifest.hasCustomMiniGames'] = nextManifest.hasCustomMiniGames;
    hasFieldUpdate = true;
  }
  if (!hasFieldUpdate) return;

  const refDoc = doc(db, SHARED_COLLECTIONS.appSettings, 'global');
  try {
    await updateDoc(refDoc, dotUpdate);
    trackFirestoreWrite('admin', 1, 'Cập nhật danh mục nội dung công khai (Content Manifest)');
    const latestCached = readFreshPublicAppSettings() ?? cached;
    if (latestCached) {
      writePublicAppSettingsCache({
        ...latestCached,
        contentManifest: mergeContentManifest(latestCached.contentManifest, patch),
        updatedAtIso: new Date().toISOString(),
      });
    }
  } catch (err) {
    // Non-fatal: appSettings/global may not exist yet or caller may not be admin
    isQuotaExceededError(err);
  }
}

/**
 * Fetches published non-PII `/appSettings/global` before login (cached 10 min + single-flight)
 * so StudentAccessGate knows whether Guest Mode is enabled.
 */
export async function fetchPublicAppSettings(
  forceRefresh = false,
): Promise<AppSettingsRecord | null> {
  if (!forceRefresh) {
    const cached = readFreshPublicAppSettings();
    if (cached) return cached;
    const idbCached = await getCachedEnvelope<AppSettingsRecord>(PUBLIC_SETTINGS_CACHE_KEY, {
      ttlMs: PUBLIC_SETTINGS_CACHE_TTL_MS,
    });
    if (idbCached?.data) {
      cachedPublicAppSettingsMem = {
        fetchedAtMs: idbCached.fetchedAtMs,
        data: idbCached.data,
      };
      return idbCached.data;
    }
    if (inflightPublicSettingsFetch) return inflightPublicSettingsFetch;
  }

  const req = (async () => {
    try {
      if (!forceRefresh) {
        const prefetched = await waitForPrefetchedAppSettingsDoc();
        if (prefetched !== undefined) {
          if (!prefetched) return null;
          const mapped = mapAppSettingsDoc('global', prefetched);
          if (mapped.status !== 'published') return null;
          writePublicAppSettingsCache(mapped);
          return mapped;
        }
      }
      const snap = await getDoc(doc(db, SHARED_COLLECTIONS.appSettings, 'global'));
      trackFirestoreRead('curriculum', 1, 'Tải cài đặt công khai');
      markConnectionVerified();
      if (!snap.exists()) return null;
      const mapped = mapAppSettingsDoc(snap.id, snap.data() as Record<string, unknown>);
      if (mapped.status !== 'published') return null;
      writePublicAppSettingsCache(mapped);
      return mapped;
    } catch (err) {
      isQuotaExceededError(err);
      // Stale-on-Error fallback: return last known IndexedDB appSettings when offline/quota exceeded
      const stale = await getCachedEnvelope<AppSettingsRecord>(PUBLIC_SETTINGS_CACHE_KEY, {
        allowStale: true,
      });
      return stale?.data ?? cachedPublicAppSettingsMem?.data ?? null;
    }
  })().finally(() => {
    if (inflightPublicSettingsFetch === req) {
      inflightPublicSettingsFetch = null;
    }
  });

  inflightPublicSettingsFetch = req;
  return req;
}

/**
 * Quota-optimized published curriculum loader (IndexedDB persistent cache + single-flight):
 * 1. Serves immediately from IndexedDB if probed within 30 minutes (0 Firestore reads!).
 * 2. Otherwise checks `appSettings/global` (reusing recent public fetch or 1 Firestore read).
 * 3. If the 7-day IndexedDB cache matches `appSettings.updatedAtIso`, returns immediately (0 extra reads!).
 * 4. Otherwise runs one-time `getDocs` across published collections and persists to IndexedDB.
 */
export function subscribePublishedCurriculum(
  onUpdate: (partial: Partial<PublishedCloudSnapshot>) => void,
  onLoaded?: () => void,
): Unsubscribe {
  let cancelled = false;

  const parseSemester = (val: unknown): 'hk1' | 'hk2' | undefined =>
    val === 'hk1' || val === 'hk2' ? val : undefined;

  const fetchPublishedCollection = async <T extends { id: string }>(
    colName: string,
    maxDocs: number,
    mapper: (id: string, data: Record<string, unknown>) => T,
    options?: { pageSize?: number },
  ): Promise<T[]> => {
    try {
      const pageSize = Math.min(options?.pageSize ?? maxDocs, maxDocs);
      const collected: T[] = [];
      let cursor: QueryDocumentSnapshot<DocumentData> | null = null;

      while (collected.length < maxDocs) {
        const remaining = maxDocs - collected.length;
        const batchLimit = Math.min(pageSize, remaining);
        const q: Query<DocumentData> = cursor
          ? query(
              collection(db, colName),
              where('status', '==', 'published'),
              startAfter(cursor),
              limit(batchLimit),
            )
          : query(
              collection(db, colName),
              where('status', '==', 'published'),
              limit(batchLimit),
            );
        const { snap, fromLocalCache } = await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('curriculum', Math.max(1, snap.size));
        }
        for (const d of snap.docs) {
          collected.push(mapper(d.id, d.data() as Record<string, unknown>));
        }
        if (snap.docs.length < batchLimit) break;
        cursor = snap.docs[snap.docs.length - 1];
      }

      return collected;
    } catch (err) {
      isQuotaExceededError(err);
      console.warn(
        `Published fetch warning (${colName}):`,
        err instanceof Error ? err.message : err,
      );
      return [];
    }
  };

  const runSync = async (): Promise<PublishedCloudSnapshot | null> => {
    const cached = await readPublishedCurriculumCacheAsync();
    const now = Date.now();

    // 0. Ultra-fast path: if probed within the last 30 minutes and within 7-day TTL -> 0 Firestore reads!
    if (
      cached &&
      cached.snapshot.appSettings &&
      now - cached.fetchedAtMs < PUBLISHED_CACHE_TTL_MS &&
      now - (cached.lastProbedAtMs ?? cached.fetchedAtMs) < PUBLISHED_PROBE_THROTTLE_MS
    ) {
      return cached.snapshot;
    }

    let appSettings: AppSettingsRecord | null = cached?.snapshot.appSettings ?? null;
    let versionKey = resolveCurriculumVersionKey(appSettings);
    let settingsReadFailed = false;

    // 1. Cheap 1-read freshness probe against appSettings/global (reuses recent public settings fetch if < 10 min old)
    const recentPublicSettings = readFreshPublicAppSettings();
    if (recentPublicSettings && recentPublicSettings.status === 'published') {
      appSettings = recentPublicSettings;
      versionKey = resolveCurriculumVersionKey(recentPublicSettings);
    } else {
      try {
        const settingsSnap = await getDoc(doc(db, SHARED_COLLECTIONS.appSettings, 'global'));
        trackFirestoreRead('curriculum', 1, 'Kiểm tra phiên bản cài đặt & nội dung');
        if (settingsSnap.exists()) {
          const mapped = mapAppSettingsDoc(
            settingsSnap.id,
            settingsSnap.data() as Record<string, unknown>,
          );
          if (mapped.status === 'published') {
            appSettings = mapped;
            versionKey = resolveCurriculumVersionKey(mapped);
            writePublicAppSettingsCache(mapped);
          }
        }
      } catch (err) {
        isQuotaExceededError(err);
        settingsReadFailed = true;
        console.warn(
          'Published appSettings probe warning:',
          err instanceof Error ? err.message : err,
        );
      }
    }

    // 2. Serve cached curriculum metadata immediately if curriculumVersion matches (decoupled from settings updatedAt!)
    const cacheFresh =
      cached &&
      (settingsReadFailed ||
        (cached.versionKey === versionKey &&
          now - cached.fetchedAtMs < PUBLISHED_CACHE_TTL_MS));

    if (cacheFresh && cached) {
      const refreshedEntry: CachedPublishedCurriculum = {
        ...cached,
        lastProbedAtMs: now,
        snapshot: {
          ...cached.snapshot,
          appSettings: appSettings ?? cached.snapshot.appSettings,
        },
      };
      if (!settingsReadFailed) {
        writePublishedCurriculumCache(refreshedEntry);
      }
      return refreshedEntry.snapshot;
    }

    // If probe failed and there is no cache, finish cleanly so bundled fallback works immediately
    if (settingsReadFailed) {
      return null;
    }

    // 2b. Zero-read baseline fast-path: if Admin has not bumped `curriculumVersion` (still 'v0'),
    // the bundled TypeScript curriculum is 100% authoritative — skip the 414-doc cold collection dump!
    if (!shouldFetchCloudCatalogMetadata(appSettings)) {
      const lightweightSnapshot: PublishedCloudSnapshot = {
        subjects: [],
        chapters: [],
        topics: [],
        lessons: [],
        knowledgeUnits: [],
        examSets: [],
        questions: [],
        answerKeys: [],
        scoringRubrics: [],
        mediaAssets: [],
        appSettings,
      };
      updateQuotaMonitorSettings({ cloudCurriculumDocCount: 0 });
      const nowDone = Date.now();
      writePublishedCurriculumCache({
        versionKey,
        fetchedAtMs: nowDone,
        lastProbedAtMs: nowDone,
        snapshot: lightweightSnapshot,
      });
      return lightweightSnapshot;
    }

    // 3. Cold metadata load (only when Admin published custom CMS overrides):
    // one-time parallel cache-first queries for lightweight student-facing curriculum ONLY.
    // - NEVER scan 6,000+ /questions on app startup (loaded lazily per subject via fetchPublishedQuestionsForSubject).
    // - Skip Admin-only collections (/chapters, /knowledgeUnits, /mediaAssets) on student boot.
    const [
      subjects,
      topics,
      lessons,
      examSets,
    ] = await Promise.all([
      fetchPublishedCollection<SubjectRecord>(SHARED_COLLECTIONS.subjects, 20, (id, d) => ({
        id: (d.id || id) as SubjectId,
        name: String(d.name || ''),
        islandName: String(d.islandName || ''),
        tagline: typeof d.tagline === 'string' ? d.tagline : undefined,
        description: typeof d.description === 'string' ? d.description : undefined,
        imageUrl: typeof d.imageUrl === 'string' ? d.imageUrl : undefined,
        order: Number(d.order ?? 0),
        status: (d.status as ContentStatus) || 'published',
        createdAtIso: timestampToIso(d.createdAt),
        updatedAtIso: timestampToIso(d.updatedAt),
      })),
      fetchPublishedCollection<TopicRecord>(SHARED_COLLECTIONS.topics, 150, (id, d) => ({
        id: String(d.id || id),
        subjectId: d.subjectId as SubjectId,
        chapterId: typeof d.chapterId === 'string' ? d.chapterId : undefined,
        title: String(d.title || ''),
        description: typeof d.description === 'string' ? d.description : '',
        order: Number(d.order ?? 0),
        semester: parseSemester(d.semester),
        status: (d.status as ContentStatus) || 'published',
        createdAtIso: timestampToIso(d.createdAt),
        updatedAtIso: timestampToIso(d.updatedAt),
      })),
      fetchPublishedCollection<LessonRecord>(SHARED_COLLECTIONS.lessons, 300, (id, d) => ({
        id: String(d.id || id),
        subjectId: d.subjectId as SubjectId,
        topicId: String(d.topicId || ''),
        chapterId: typeof d.chapterId === 'string' ? d.chapterId : undefined,
        title: String(d.title || ''),
        summary: typeof d.summary === 'string' ? d.summary : '',
        estimatedMinutes: Number(d.estimatedMinutes ?? 15),
        order: Number(d.order ?? 0),
        semester: parseSemester(d.semester),
        status: (d.status as ContentStatus) || 'published',
        createdAtIso: timestampToIso(d.createdAt),
        updatedAtIso: timestampToIso(d.updatedAt),
      })),
      fetchPublishedCollection<ExamSetRecord>(SHARED_COLLECTIONS.examSets, 250, (id, d) => ({
        id: String(d.id || id),
        subjectId: d.subjectId as SubjectId,
        code: String(d.code || id),
        title: String(d.title || ''),
        description: typeof d.description === 'string' ? d.description : '',
        durationMinutes: Number(d.durationMinutes ?? 40),
        difficulty: (d.difficulty as 'co_ban' | 'nang_cao') || 'co_ban',
        questionIds: Array.isArray(d.questionIds) ? (d.questionIds as string[]) : undefined,
        order: typeof d.order === 'number' ? d.order : undefined,
        semester: parseSemester(d.semester),
        status: (d.status as ContentStatus) || 'published',
        createdAtIso: timestampToIso(d.createdAt),
        updatedAtIso: timestampToIso(d.updatedAt),
      })),
    ]);
    const chapters: ChapterRecord[] = [];
    const knowledgeUnits: KnowledgeUnitRecord[] = [];
    const mediaAssets: MediaAssetRecord[] = [];
    const questions: QuestionRecord[] = [];
    const answerKeys: AnswerKeyRecord[] = [];
    const scoringRubrics: ScoringRubricRecord[] = [];

    const fullSnapshot: PublishedCloudSnapshot = {
      subjects,
      chapters,
      topics,
      lessons,
      knowledgeUnits,
      examSets,
      questions,
      answerKeys,
      scoringRubrics,
      mediaAssets,
      appSettings,
    };

    const totalCloudDocs =
      subjects.length +
      chapters.length +
      topics.length +
      lessons.length +
      knowledgeUnits.length +
      examSets.length +
      mediaAssets.length;
    updateQuotaMonitorSettings({ cloudCurriculumDocCount: totalCloudDocs });

    const nowDone = Date.now();
    writePublishedCurriculumCache({
      versionKey,
      fetchedAtMs: nowDone,
      lastProbedAtMs: nowDone,
      snapshot: fullSnapshot,
    });

    return fullSnapshot;
  };

  if (!inflightPublishedFetch) {
    inflightPublishedFetch = runSync().finally(() => {
      inflightPublishedFetch = null;
    });
  }

  void inflightPublishedFetch.then((snapshot) => {
    if (cancelled) return;
    if (snapshot) onUpdate(snapshot);
    onLoaded?.();
  });

  return () => {
    cancelled = true;
  };
}

/**
 * Quota-optimized on-demand loader for published Cloud questions of a single subject.
 * - Skips Firestore completely (0 reads) if `appSettings.cloudQuestionSubjects` excludes this subject.
 * - Serves from 7-day IndexedDB cache keyed by `appSettings.curriculumVersion` (0 reads).
 * - Only queries Firestore `/questions` filtered by `status == 'published'` & `subjectId == subjectId`
 *   when the student actually opens that subject AND Cloud overrides exist (or on a one-time legacy probe).
 */
export async function fetchPublishedQuestionsForSubject(
  subjectId: SubjectId,
  appSettings: AppSettingsRecord | null,
): Promise<QuestionRecord[]> {
  if (!shouldFetchCloudQuestionsForSubject(subjectId, appSettings)) {
    return [];
  }

  const versionKey = resolveCurriculumVersionKey(appSettings);
  const now = Date.now();

  const mem = inMemorySubjectQuestionsCache.get(subjectId);
  if (
    mem &&
    mem.versionKey === versionKey &&
    now - mem.fetchedAtMs < PUBLISHED_CACHE_TTL_MS
  ) {
    return mem.questions;
  }

  const existingInflight = inflightSubjectQuestionsFetch.get(subjectId);
  if (existingInflight) return existingInflight;

  const req = (async (): Promise<QuestionRecord[]> => {
    const idbKey = `${PUBLISHED_SUBJECT_QUESTIONS_IDB_PREFIX}${subjectId}`;
    const idbEnv = await getCachedEnvelope<CachedSubjectQuestions>(idbKey, {
      allowStale: true,
    });
    if (
      idbEnv?.data &&
      idbEnv.data.versionKey === versionKey &&
      Date.now() - idbEnv.data.fetchedAtMs < PUBLISHED_CACHE_TTL_MS
    ) {
      inMemorySubjectQuestionsCache.set(subjectId, idbEnv.data);
      return idbEnv.data.questions;
    }

    try {
      const maxDocs = 1500;
      const pageSize = 600;
      const collected: QuestionRecord[] = [];
      let cursor: QueryDocumentSnapshot<DocumentData> | null = null;

      while (collected.length < maxDocs) {
        const remaining = maxDocs - collected.length;
        const batchLimit = Math.min(pageSize, remaining);
        const q: Query<DocumentData> = cursor
          ? query(
              collection(db, SHARED_COLLECTIONS.questions),
              where('status', '==', 'published'),
              where('subjectId', '==', subjectId),
              startAfter(cursor),
              limit(batchLimit),
            )
          : query(
              collection(db, SHARED_COLLECTIONS.questions),
              where('status', '==', 'published'),
              where('subjectId', '==', subjectId),
              limit(batchLimit),
            );
        const { snap, fromLocalCache } = await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('curriculum', Math.max(1, snap.size), `Câu hỏi Cloud môn ${subjectId}`);
        }
        for (const d of snap.docs) {
          const data = d.data() as Record<string, unknown>;
          collected.push({
            id: String(data.id || d.id),
            subjectId: data.subjectId as SubjectId,
            topicId: String(data.topicId || ''),
            lessonId: String(data.lessonId || ''),
            knowledgeUnitId:
              typeof data.knowledgeUnitId === 'string' ? data.knowledgeUnitId : undefined,
            examSetIds: Array.isArray(data.examSetIds) ? (data.examSetIds as string[]) : [],
            mediaAssetId: typeof data.mediaAssetId === 'string' ? data.mediaAssetId : undefined,
            activeVersionId:
              typeof data.activeVersionId === 'string' ? data.activeVersionId : undefined,
            type: data.type as QuestionRecord['type'],
            difficulty: (data.difficulty as QuestionRecord['difficulty']) || 'co_ban',
            points: Number(data.points ?? 1),
            prompt: String(data.prompt || ''),
            hints: (data.hints as QuestionRecord['hints']) || { step1: '', step2: '', step3: '' },
            payload: (data.payload as Record<string, unknown>) || {},
            status: (data.status as ContentStatus) || 'published',
            createdAtIso: timestampToIso(data.createdAt),
            updatedAtIso: timestampToIso(data.updatedAt),
          });
        }
        if (snap.docs.length < batchLimit) break;
        cursor = snap.docs[snap.docs.length - 1];
      }

      const entry: CachedSubjectQuestions = {
        versionKey,
        fetchedAtMs: Date.now(),
        questions: collected,
      };
      inMemorySubjectQuestionsCache.set(subjectId, entry);
      setCachedEnvelopeSync(idbKey, entry, {
        fetchedAtMs: entry.fetchedAtMs,
        versionKey: entry.versionKey,
      });
      return collected;
    } catch (err) {
      isQuotaExceededError(err);
      console.warn(
        `Published subject questions fetch warning (${subjectId}):`,
        err instanceof Error ? err.message : err,
      );
      return idbEnv?.data?.questions ?? [];
    }
  })().finally(() => {
    if (inflightSubjectQuestionsFetch.get(subjectId) === req) {
      inflightSubjectQuestionsFetch.delete(subjectId);
    }
  });

  inflightSubjectQuestionsFetch.set(subjectId, req);
  return req;
}

// ============================================================================
// ADMIN-ONLY LIVE SUBSCRIPTIONS (Includes drafts, archives, reviewQueue, logs, studentAnswers)
// ============================================================================
export interface AdminCloudCollections {
  allExamSets: ExamSetRecord[];
  allQuestions: QuestionRecord[];
  allTopics: TopicRecord[];
  allLessons: LessonRecord[];
  allSubjects: SubjectRecord[];
  allChapters: ChapterRecord[];
  allKnowledgeUnits: KnowledgeUnitRecord[];
  allMediaAssets: MediaAssetRecord[];
  reviewQueue: ReviewQueueRecord[];
  importJobs: ImportJobRecord[];
  sourceDocuments: SourceDocumentRecord[];
  adminLogs: AdminLogRecord[];
  backups: BackupRecord[];
  studentAttempts: StudentAttemptRecord[];
  studentAnswers: StudentAnswerRecord[];
}

export type AdminCollectionGroup =
  | 'curriculum_meta'
  | 'questions'
  | 'media'
  | 'moderation'
  | 'ops_logs'
  | 'student_activity';

export const ALL_ADMIN_COLLECTION_GROUPS: AdminCollectionGroup[] = [
  'curriculum_meta',
  'questions',
  'media',
  'moderation',
  'ops_logs',
  'student_activity',
];

/**
 * Maps each Admin Dashboard section to ONLY the Firestore collection groups it actually requires.
 * Prevents the massive ~3,400-read 15-collection dump when opening Overview, Quota Monitor,
 * Students, Learning Resources, Simulations, Access Control, Settings, or Essay Grading.
 */
export function getRequiredAdminGroupsForSection(section: string): AdminCollectionGroup[] {
  switch (section) {
    case 'overview':
    case 'students':
    case 'simulations':
    case 'learning_resources':
    case 'quests':
    case 'minigames':
    case 'gamification':
    case 'quota_monitor':
    case 'settings':
      return [];
    case 'access_control':
    case 'subjects':
    case 'topics':
    case 'lessons':
    case 'knowledge_map':
      return ['curriculum_meta'];
    case 'essay_grading':
      return ['student_activity'];
    case 'activity_logs':
      return ['ops_logs'];
    case 'exams':
    case 'questions':
    case 'answers_solutions':
    case 'scoring':
    case 'quality_audit':
      return ['curriculum_meta', 'questions'];
    case 'moderation':
      return ['curriculum_meta', 'questions', 'moderation'];
    case 'media':
      return ['curriculum_meta', 'questions', 'media'];
    case 'import_docs':
      return ['curriculum_meta', 'questions', 'ops_logs'];
    case 'backup_restore':
      return [...ALL_ADMIN_COLLECTION_GROUPS];
    default:
      return [];
  }
}

const ADMIN_GROUP_CACHE_PREFIX = 'vqtt_admin_group_v1_';

const ADMIN_GROUP_TTL_MS: Record<AdminCollectionGroup, number> = {
  curriculum_meta: 24 * 60 * 60 * 1000, // 24 hours (patched locally on every Admin write)
  questions: 24 * 60 * 60 * 1000, // 24 hours (huge collection; patched locally on every edit/import)
  media: 24 * 60 * 60 * 1000, // 24 hours
  moderation: 6 * 60 * 60 * 1000, // 6 hours
  ops_logs: 4 * 60 * 60 * 1000, // 4 hours (manual Refresh button still available)
  student_activity: 4 * 60 * 60 * 1000, // 4 hours (manual Refresh button still available)
};

const EMPTY_ADMIN_COLLECTIONS: AdminCloudCollections = {
  allExamSets: [],
  allQuestions: [],
  allTopics: [],
  allLessons: [],
  allSubjects: [],
  allChapters: [],
  allKnowledgeUnits: [],
  allMediaAssets: [],
  reviewQueue: [],
  importJobs: [],
  sourceDocuments: [],
  adminLogs: [],
  backups: [],
  studentAttempts: [],
  studentAnswers: [],
};

function getAdminGroupCacheKey(group: AdminCollectionGroup): string {
  return `${ADMIN_GROUP_CACHE_PREFIX}${group}`;
}

function extractGroupSlice(
  data: AdminCloudCollections,
  group: AdminCollectionGroup,
): Partial<AdminCloudCollections> {
  switch (group) {
    case 'curriculum_meta':
      return {
        allSubjects: data.allSubjects,
        allChapters: data.allChapters,
        allTopics: data.allTopics,
        allLessons: data.allLessons,
        allKnowledgeUnits: data.allKnowledgeUnits,
        allExamSets: data.allExamSets,
      };
    case 'questions':
      return { allQuestions: data.allQuestions };
    case 'media':
      return { allMediaAssets: data.allMediaAssets };
    case 'moderation':
      return { reviewQueue: data.reviewQueue };
    case 'ops_logs':
      return {
        importJobs: data.importJobs,
        sourceDocuments: data.sourceDocuments,
        adminLogs: data.adminLogs,
        backups: data.backups,
      };
    case 'student_activity':
      return {
        studentAttempts: data.studentAttempts,
        studentAnswers: data.studentAnswers,
      };
  }
}

let adminCloudCache: { fetchedAtMs: number; data: AdminCloudCollections } | null = null;
const loadedAdminGroups = new Set<AdminCollectionGroup>();

export function invalidateAdminCollectionsCache(groups?: AdminCollectionGroup[]): void {
  if (!groups || groups.length === 0) {
    adminCloudCache = null;
    loadedAdminGroups.clear();
    deleteCachedEntriesByPrefix(ADMIN_GROUP_CACHE_PREFIX);
    return;
  }
  for (const g of groups) {
    loadedAdminGroups.delete(g);
    deleteCachedEntry(getAdminGroupCacheKey(g));
  }
}

export function getCachedAdminCollections(): AdminCloudCollections | null {
  if (adminCloudCache) return adminCloudCache.data;
  let merged: AdminCloudCollections | null = null;
  for (const group of ALL_ADMIN_COLLECTION_GROUPS) {
    const env = getCachedEnvelopeSync<Partial<AdminCloudCollections>>(
      getAdminGroupCacheKey(group),
      { ttlMs: ADMIN_GROUP_TTL_MS[group] },
    );
    if (env?.data) {
      merged = { ...(merged ?? EMPTY_ADMIN_COLLECTIONS), ...env.data };
    }
  }
  return merged;
}

/**
 * Updates both the in-memory Admin cache AND persistent IndexedDB group caches directly
 * after local writes/imports so Admin UI survives reloads with 0 Firestore re-reads.
 */
export function patchAdminCollectionsCache(
  updater: (prev: AdminCloudCollections) => AdminCloudCollections,
): AdminCloudCollections | null {
  const base = adminCloudCache?.data ?? getCachedAdminCollections();
  if (!base) return null;
  const next = updater(base);
  const now = Date.now();
  adminCloudCache = { fetchedAtMs: now, data: next };

  for (const group of loadedAdminGroups) {
    const slice = extractGroupSlice(next, group);
    setCachedEnvelopeSync(getAdminGroupCacheKey(group), slice, { fetchedAtMs: now });
  }
  return next;
}

async function fetchAdminCollectionDocs<T>(
  colName: string,
  maxDocs: number,
  mapper: (id: string, data: Record<string, unknown>) => T,
  options?: { pageSize?: number; forceRefresh?: boolean },
): Promise<T[]> {
  try {
    const pageSize = Math.min(options?.pageSize ?? maxDocs, maxDocs);
    const collected: T[] = [];
    let cursor: QueryDocumentSnapshot<DocumentData> | null = null;

    while (collected.length < maxDocs) {
      const remaining = maxDocs - collected.length;
      const batchLimit = Math.min(pageSize, remaining);
      const q: Query<DocumentData> = cursor
        ? query(collection(db, colName), startAfter(cursor), limit(batchLimit))
        : query(collection(db, colName), limit(batchLimit));
      let snap: QuerySnapshot<DocumentData>;
      let fromLocalCache = false;
      if (options?.forceRefresh) {
        snap = await getDocs(q);
      } else {
        const res = await getDocsCacheFirst(q);
        snap = res.snap;
        fromLocalCache = res.fromLocalCache;
      }
      if (!fromLocalCache) {
        trackFirestoreRead('admin', Math.max(1, snap.size));
      }
      for (const d of snap.docs) {
        collected.push(mapper(d.id, d.data() as Record<string, unknown>));
      }
      if (snap.docs.length < batchLimit) break;
      cursor = snap.docs[snap.docs.length - 1];
    }

    return collected;
  } catch (err) {
    isQuotaExceededError(err);
    console.warn(`Admin fetch warning (${colName}):`, err instanceof Error ? err.message : err);
    return [];
  }
}

function parseAdminSemester(val: unknown): 'hk1' | 'hk2' | undefined {
  return val === 'hk1' || val === 'hk2' ? val : undefined;
}

async function fetchAdminGroupFromFirestore(
  group: AdminCollectionGroup,
): Promise<Partial<AdminCloudCollections>> {
  switch (group) {
    case 'curriculum_meta': {
      const [
        allSubjects,
        allChapters,
        allTopics,
        allLessons,
        allKnowledgeUnits,
        allExamSets,
      ] = await Promise.all([
        fetchAdminCollectionDocs<SubjectRecord>(SHARED_COLLECTIONS.subjects, 30, (id, d) => ({
          id: (d.id || id) as SubjectId,
          name: String(d.name || ''),
          islandName: String(d.islandName || ''),
          tagline: typeof d.tagline === 'string' ? d.tagline : undefined,
          description: typeof d.description === 'string' ? d.description : undefined,
          imageUrl: typeof d.imageUrl === 'string' ? d.imageUrl : undefined,
          order: Number(d.order ?? 0),
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
        fetchAdminCollectionDocs<ChapterRecord>(SHARED_COLLECTIONS.chapters, 100, (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          title: String(d.title || ''),
          description: typeof d.description === 'string' ? d.description : undefined,
          order: Number(d.order ?? 0),
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
        fetchAdminCollectionDocs<TopicRecord>(SHARED_COLLECTIONS.topics, 200, (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          chapterId: typeof d.chapterId === 'string' ? d.chapterId : undefined,
          title: String(d.title || ''),
          description: typeof d.description === 'string' ? d.description : '',
          order: Number(d.order ?? 0),
          semester: parseAdminSemester(d.semester),
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
        fetchAdminCollectionDocs<LessonRecord>(SHARED_COLLECTIONS.lessons, 400, (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          topicId: String(d.topicId || ''),
          chapterId: typeof d.chapterId === 'string' ? d.chapterId : undefined,
          title: String(d.title || ''),
          summary: typeof d.summary === 'string' ? d.summary : '',
          estimatedMinutes: Number(d.estimatedMinutes ?? 15),
          order: Number(d.order ?? 0),
          semester: parseAdminSemester(d.semester),
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
        fetchAdminCollectionDocs<KnowledgeUnitRecord>(
          SHARED_COLLECTIONS.knowledgeUnits,
          300,
          (id, d) => ({
            id: String(d.id || id),
            subjectId: d.subjectId as SubjectId,
            topicId: String(d.topicId || ''),
            lessonId: String(d.lessonId || ''),
            title: String(d.title || ''),
            description: typeof d.description === 'string' ? d.description : undefined,
            order: Number(d.order ?? 0),
            status: (d.status as ContentStatus) || 'published',
            createdAtIso: timestampToIso(d.createdAt),
            updatedAtIso: timestampToIso(d.updatedAt),
          }),
        ),
        fetchAdminCollectionDocs<ExamSetRecord>(SHARED_COLLECTIONS.examSets, 300, (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          code: String(d.code || id),
          title: String(d.title || ''),
          description: typeof d.description === 'string' ? d.description : '',
          durationMinutes: Number(d.durationMinutes ?? 40),
          difficulty: (d.difficulty as 'co_ban' | 'nang_cao') || 'co_ban',
          questionIds: Array.isArray(d.questionIds) ? (d.questionIds as string[]) : undefined,
          order: typeof d.order === 'number' ? d.order : undefined,
          semester: parseAdminSemester(d.semester),
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
      ]);
      return {
        allSubjects,
        allChapters,
        allTopics,
        allLessons,
        allKnowledgeUnits,
        allExamSets,
      };
    }

    case 'questions': {
      const allQuestions = await fetchAdminCollectionDocs<QuestionRecord>(
        SHARED_COLLECTIONS.questions,
        6000,
        (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          topicId: String(d.topicId || ''),
          lessonId: String(d.lessonId || ''),
          knowledgeUnitId: typeof d.knowledgeUnitId === 'string' ? d.knowledgeUnitId : undefined,
          examSetIds: Array.isArray(d.examSetIds) ? (d.examSetIds as string[]) : [],
          mediaAssetId: typeof d.mediaAssetId === 'string' ? d.mediaAssetId : undefined,
          activeVersionId: typeof d.activeVersionId === 'string' ? d.activeVersionId : undefined,
          type: d.type as QuestionRecord['type'],
          difficulty: (d.difficulty as QuestionRecord['difficulty']) || 'co_ban',
          points: Number(d.points ?? 1),
          prompt: String(d.prompt || ''),
          hints: (d.hints as QuestionRecord['hints']) || { step1: '', step2: '', step3: '' },
          payload: (d.payload as Record<string, unknown>) || {},
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        }),
        { pageSize: 1200 },
      );
      return { allQuestions };
    }

    case 'media': {
      const allMediaAssets = await fetchAdminCollectionDocs<MediaAssetRecord>(
        SHARED_COLLECTIONS.mediaAssets,
        50,
        (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          questionId: typeof d.questionId === 'string' ? d.questionId : undefined,
          title: String(d.title || ''),
          altText: typeof d.altText === 'string' ? d.altText : undefined,
          url: String(d.url || ''),
          storagePath: typeof d.storagePath === 'string' ? d.storagePath : undefined,
          mimeType: typeof d.mimeType === 'string' ? d.mimeType : undefined,
          status: (d.status as ContentStatus) || 'published',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        }),
      );
      return { allMediaAssets };
    }

    case 'moderation': {
      const reviewQueue = await fetchAdminCollectionDocs<ReviewQueueRecord>(
        SHARED_COLLECTIONS.reviewQueue,
        50,
        (id, d) => ({
          id: String(d.id || id),
          questionId: String(d.questionId || id),
          subjectId: d.subjectId as SubjectId,
          status: (d.status as ReviewQueueRecord['status']) || 'pending',
          note: typeof d.note === 'string' ? d.note : undefined,
          reviewerEmail: typeof d.reviewerEmail === 'string' ? d.reviewerEmail : undefined,
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        }),
      );
      return { reviewQueue };
    }

    case 'ops_logs': {
      const [importJobsRaw, sourceDocumentsRaw, adminLogsRaw, backupsRaw] = await Promise.all([
        fetchAdminCollectionDocs<ImportJobRecord>(SHARED_COLLECTIONS.importJobs, 20, (id, d) => ({
          id: String(d.id || id),
          subjectId: d.subjectId as SubjectId,
          sourceDocumentId:
            typeof d.sourceDocumentId === 'string' ? d.sourceDocumentId : undefined,
          targetExamSetId: typeof d.targetExamSetId === 'string' ? d.targetExamSetId : undefined,
          createdBy: String(d.createdBy || ''),
          importedCount: Number(d.importedCount ?? 0),
          createdQuestionIds: Array.isArray(d.createdQuestionIds)
            ? (d.createdQuestionIds as string[])
            : [],
          summary: typeof d.summary === 'string' ? d.summary : undefined,
          status: (d.status as ImportJobRecord['status']) || 'completed',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
        fetchAdminCollectionDocs<SourceDocumentRecord>(
          SHARED_COLLECTIONS.sourceDocuments,
          20,
          (id, d) => ({
            id: String(d.id || id),
            subjectId: d.subjectId as SubjectId,
            fileName: String(d.fileName || ''),
            mimeType: typeof d.mimeType === 'string' ? d.mimeType : undefined,
            fileSizeBytes: typeof d.fileSizeBytes === 'number' ? d.fileSizeBytes : undefined,
            storagePath: typeof d.storagePath === 'string' ? d.storagePath : undefined,
            downloadUrl: typeof d.downloadUrl === 'string' ? d.downloadUrl : undefined,
            uploadedBy: String(d.uploadedBy || ''),
            status: (d.status as SourceDocumentRecord['status']) || 'processed',
            createdAtIso: timestampToIso(d.createdAt),
            updatedAtIso: timestampToIso(d.updatedAt),
          }),
        ),
        fetchAdminCollectionDocs<AdminLogRecord>(SHARED_COLLECTIONS.adminLogs, 30, (id, d) => ({
          id: String(d.id || id),
          actorUid: String(d.actorUid || ''),
          actorEmail: String(d.actorEmail || ''),
          section: String(d.section || ''),
          action: String(d.action || ''),
          targetCollection:
            typeof d.targetCollection === 'string' ? d.targetCollection : undefined,
          targetId: typeof d.targetId === 'string' ? d.targetId : undefined,
          detail: String(d.detail || ''),
          status: (d.status as AdminLogRecord['status']) || 'recorded',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
        fetchAdminCollectionDocs<BackupRecord>(SHARED_COLLECTIONS.backups, 15, (id, d) => ({
          id: String(d.id || id),
          createdBy: String(d.createdBy || ''),
          label: String(d.label || ''),
          totalQuestions: Number(d.totalQuestions ?? 0),
          totalExamSets: Number(d.totalExamSets ?? 0),
          totalTopics: Number(d.totalTopics ?? 0),
          totalLessons: Number(d.totalLessons ?? 0),
          status: (d.status as BackupRecord['status']) || 'completed',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        })),
      ]);
      return {
        importJobs: importJobsRaw.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso)),
        sourceDocuments: sourceDocumentsRaw.sort((a, b) =>
          b.createdAtIso.localeCompare(a.createdAtIso),
        ),
        adminLogs: adminLogsRaw.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso)),
        backups: backupsRaw.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso)),
      };
    }

    case 'student_activity': {
      const [studentAttemptsRaw, studentAnswersRaw] = await Promise.all([
        fetchAdminCollectionDocs<StudentAttemptRecord>(
          SHARED_COLLECTIONS.studentAttempts,
          30,
          (id, d) => ({
            id: String(d.id || id),
            userId: String(d.userId || ''),
            studentName: typeof d.studentName === 'string' ? d.studentName : undefined,
            mode: (d.mode as StudentAttemptRecord['mode']) || 'exam',
            studyMode: (d.studyMode as StudentAttemptRecord['studyMode']) || 'practice',
            subjectId: d.subjectId as SubjectId,
            targetId: String(d.targetId || ''),
            targetTitle: String(d.targetTitle || ''),
            questionIds: Array.isArray(d.questionIds) ? (d.questionIds as string[]) : [],
            wrongQuestionIds: Array.isArray(d.wrongQuestionIds)
              ? (d.wrongQuestionIds as string[])
              : [],
            score: Number(d.score ?? 0),
            maxScore: Number(d.maxScore ?? 0),
            accuracyPercent: Number(d.accuracyPercent ?? 0),
            elapsedSeconds: Number(d.elapsedSeconds ?? 0),
            status: (d.status as StudentAttemptRecord['status']) || 'completed',
            createdAtIso: timestampToIso(d.createdAt),
            updatedAtIso: timestampToIso(d.updatedAt),
          }),
        ),
        fetchAdminCollectionDocs<StudentAnswerRecord>(
          SHARED_COLLECTIONS.studentAnswers,
          40,
          (id, d) => ({
            id: String(d.id || id),
            attemptId: String(d.attemptId || ''),
            userId: String(d.userId || ''),
            questionId: String(d.questionId || ''),
            subjectId: d.subjectId as SubjectId,
            answerPayload: (d.answerPayload as Record<string, unknown>) || {},
            autoScore: Number(d.autoScore ?? 0),
            maxPoints: Number(d.maxPoints ?? 0),
            teacherEarnedPoints:
              typeof d.teacherEarnedPoints === 'number' ? d.teacherEarnedPoints : undefined,
            teacherFeedback:
              typeof d.teacherFeedback === 'string' ? d.teacherFeedback : undefined,
            gradedBy: typeof d.gradedBy === 'string' ? d.gradedBy : undefined,
            status: (d.status as StudentAnswerRecord['status']) || 'submitted',
            createdAtIso: timestampToIso(d.createdAt),
            updatedAtIso: timestampToIso(d.updatedAt),
          }),
        ),
      ]);
      return {
        studentAttempts: studentAttemptsRaw.sort((a, b) =>
          b.updatedAtIso.localeCompare(a.updatedAtIso),
        ),
        studentAnswers: studentAnswersRaw.sort((a, b) =>
          b.updatedAtIso.localeCompare(a.updatedAtIso),
        ),
      };
    }
  }
}

/**
 * Quota-optimized Lazy Admin CMS Loader:
 * - Only fetches the specific `groups` requested by the active Admin tab (never dumps all 15 collections!).
 * - Persists every group in IndexedDB (24h for curriculum_meta & questions, 12h for media, 30m-2h for logs/activity)
 *   so F5 reloads and tab switches cost 0 Firestore reads!
 * - Deduplicates concurrent requests via single-flight cache.
 */
export function subscribeAdminCollections(
  onUpdate: (partial: Partial<AdminCloudCollections>) => void,
  options?: { forceRefresh?: boolean; groups?: AdminCollectionGroup[] },
): Unsubscribe {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) {
    return () => {};
  }

  let cancelled = false;
  if (options?.groups !== undefined && options.groups.length === 0) {
    return () => {};
  }
  const targetGroups =
    options?.groups !== undefined ? options.groups : ALL_ADMIN_COLLECTION_GROUPS;
  const forceRefresh = Boolean(options?.forceRefresh);

  void (async () => {
    // 1. Hydrate any already-cached groups from IndexedDB first (0 Firestore reads!)
    const hydratedPartial: Partial<AdminCloudCollections> = {};
    let hasHydrated = false;
    for (const group of ALL_ADMIN_COLLECTION_GROUPS) {
      if (forceRefresh && targetGroups.includes(group)) continue;
      const env = await getCachedEnvelope<Partial<AdminCloudCollections>>(
        getAdminGroupCacheKey(group),
        { ttlMs: ADMIN_GROUP_TTL_MS[group] },
      );
      if (env?.data) {
        Object.assign(hydratedPartial, env.data);
        loadedAdminGroups.add(group);
        hasHydrated = true;
      }
    }

    if (hasHydrated) {
      const merged: AdminCloudCollections = {
        ...(adminCloudCache?.data ?? EMPTY_ADMIN_COLLECTIONS),
        ...hydratedPartial,
      };
      adminCloudCache = { fetchedAtMs: Date.now(), data: merged };
      if (!cancelled) onUpdate(merged);
    }

    // 2. Fetch ONLY the requested groups that are not freshly cached (or explicitly force-refreshed)
    const slices = await Promise.all(
      targetGroups.map((group) =>
        fetchWithPersistentCache<Partial<AdminCloudCollections>>(
          getAdminGroupCacheKey(group),
          () => fetchAdminGroupFromFirestore(group),
          {
            ttlMs: ADMIN_GROUP_TTL_MS[group],
            forceRefresh,
          },
        ).then((slice) => {
          loadedAdminGroups.add(group);
          return slice;
        }),
      ),
    );

    if (cancelled) return;

    const merged: AdminCloudCollections = {
      ...(adminCloudCache?.data ?? EMPTY_ADMIN_COLLECTIONS),
    };
    for (const slice of slices) {
      Object.assign(merged, slice);
    }
    adminCloudCache = { fetchedAtMs: Date.now(), data: merged };
    onUpdate(merged);
  })();

  return () => {
    cancelled = true;
  };
}

// ============================================================================
// GENERIC SAFE UPSERT HELPER (Respects createdAt == request.time on create, immutable on update)
// ============================================================================
function isNotFoundFirestoreError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const code = 'code' in error ? String((error as { code?: unknown }).code) : '';
  const msg = error instanceof Error ? error.message : String(error);
  return code === 'not-found' || /no document to update|not-found/i.test(msg);
}

async function upsertWithServerTimestamps(
  colName: string,
  docId: string,
  fields: Record<string, unknown>,
  updateKeys: string[],
  options?: { knownMode?: 'create' | 'update' },
): Promise<void> {
  const safeId = sanitizeDocId(docId);
  const path = `${colName}/${safeId}`;
  const refDoc = doc(db, colName, safeId);
  const cleanFields = stripUndefined(fields);

  const category =
    colName === SHARED_COLLECTIONS.studentAttempts ||
    colName === SHARED_COLLECTIONS.studentAnswers ||
    colName === SHARED_COLLECTIONS.studentProgress ||
    colName === SHARED_COLLECTIONS.achievements
      ? 'progress'
      : 'admin';

  const buildUpdatePatch = (): Record<string, unknown> => {
    const patch: Record<string, unknown> = { updatedAt: serverTimestamp() };
    for (const k of updateKeys) {
      if (k in cleanFields) {
        patch[k] = cleanFields[k];
      }
    }
    return patch;
  };

  const createPayload = {
    ...cleanFields,
    id: safeId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    // Fast path 1: caller knows this is a brand-new generated doc ID -> 0 reads, 1 write!
    if (options?.knownMode === 'create') {
      await setDoc(refDoc, createPayload);
      trackFirestoreWrite(category, 1);
      return;
    }

    // Fast path 2: caller knows this doc already exists -> try updateDoc directly (0 reads, 1 write!)
    // Falls back cleanly to setDoc if the doc wasn't actually materialized yet.
    if (options?.knownMode === 'update') {
      try {
        await updateDoc(refDoc, buildUpdatePatch());
        trackFirestoreWrite(category, 1);
        return;
      } catch (updateErr) {
        if (isNotFoundFirestoreError(updateErr)) {
          await setDoc(refDoc, createPayload);
          trackFirestoreWrite(category, 1);
          return;
        }
        throw updateErr;
      }
    }

    // Safe default path: check existence once
    const existingSnap = await getDoc(refDoc);
    trackFirestoreRead(category, 1);
    if (existingSnap.exists()) {
      await updateDoc(refDoc, buildUpdatePatch());
      trackFirestoreWrite(category, 1);
    } else {
      await setDoc(refDoc, createPayload);
      trackFirestoreWrite(category, 1);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// ============================================================================
// OWNER / ADMIN CLOUD WRITE OPERATIONS (All 22 Collections)
// ============================================================================
export async function writeAdminLogDoc(params: {
  section: string;
  action: string;
  detail: string;
  targetCollection?: string;
  targetId?: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const id = sanitizeDocId(`log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `${SHARED_COLLECTIONS.adminLogs}/${id}`;
  try {
    await setDoc(doc(db, SHARED_COLLECTIONS.adminLogs, id), {
      ...stripUndefined({
        id,
        actorUid: user.uid,
        actorEmail: (user.email || 'owner@local').slice(0, 160),
        section: params.section.slice(0, 120) || 'Quản trị',
        action: params.action.slice(0, 160) || 'Cập nhật',
        targetCollection: params.targetCollection?.slice(0, 64),
        targetId: params.targetId ? sanitizeDocId(params.targetId) : undefined,
        detail: params.detail.slice(0, 600) || 'Cập nhật dữ liệu',
        status: 'recorded',
      }),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    trackFirestoreWrite('admin', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function upsertSubjectDoc(
  subject: SubjectMeta,
  status: ContentStatus = 'published',
  order = 1,
  knownMode?: 'create' | 'update',
): Promise<void> {
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.subjects,
    subject.id,
    {
      id: sanitizeDocId(subject.id, 64),
      name: subject.name.slice(0, 120),
      islandName: subject.islandName.slice(0, 120),
      tagline: subject.tagline.slice(0, 240),
      description: subject.description.slice(0, 600),
      imageUrl: subject.imageUrl.slice(0, 500),
      order: Math.max(0, Math.min(100, order)),
      status,
    },
    ['name', 'islandName', 'tagline', 'description', 'imageUrl', 'order', 'status'],
    knownMode ? { knownMode } : undefined,
  );
}

export async function upsertChapterDoc(params: {
  id: string;
  subjectId: SubjectId;
  title: string;
  description?: string;
  order: number;
  status?: ContentStatus;
}): Promise<void> {
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.chapters,
    params.id,
    {
      id: sanitizeDocId(params.id),
      subjectId: sanitizeDocId(params.subjectId, 64),
      title: params.title.slice(0, 200),
      description: (params.description ?? '').slice(0, 600),
      order: Math.max(0, Math.min(1000, params.order)),
      status: params.status ?? 'published',
    },
    ['subjectId', 'title', 'description', 'order', 'status'],
  );
}

export async function upsertTopicDoc(
  topic: TopicMeta,
  status: ContentStatus = 'published',
  chapterId?: string,
  knownMode?: 'create' | 'update',
): Promise<void> {
  const safeSemester =
    topic.semester === 'hk1' || topic.semester === 'hk2' ? topic.semester : undefined;
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.topics,
    topic.id,
    {
      id: sanitizeDocId(topic.id),
      subjectId: sanitizeDocId(topic.subjectId, 64),
      chapterId: chapterId ? sanitizeDocId(chapterId) : undefined,
      title: topic.title.slice(0, 220),
      description: topic.description.slice(0, 800),
      order: Math.max(0, Math.min(1000, topic.order)),
      semester: safeSemester,
      status,
    },
    ['subjectId', 'chapterId', 'title', 'description', 'order', 'semester', 'status'],
    knownMode ? { knownMode } : undefined,
  );
}

export async function upsertLessonDoc(
  lesson: LessonMeta,
  status: ContentStatus = 'published',
  chapterId?: string,
  knownMode?: 'create' | 'update',
): Promise<void> {
  const safeSemester =
    lesson.semester === 'hk1' || lesson.semester === 'hk2' ? lesson.semester : undefined;
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.lessons,
    lesson.id,
    {
      id: sanitizeDocId(lesson.id),
      subjectId: sanitizeDocId(lesson.subjectId, 64),
      topicId: sanitizeDocId(lesson.topicId),
      chapterId: chapterId ? sanitizeDocId(chapterId) : undefined,
      title: lesson.title.slice(0, 220),
      summary: lesson.summary.slice(0, 800),
      estimatedMinutes: Math.max(1, Math.min(300, lesson.estimatedMinutes || 15)),
      order: Math.max(0, Math.min(1000, lesson.order)),
      semester: safeSemester,
      status,
    },
    [
      'subjectId',
      'topicId',
      'chapterId',
      'title',
      'summary',
      'estimatedMinutes',
      'order',
      'semester',
      'status',
    ],
    knownMode ? { knownMode } : undefined,
  );
}

export async function upsertKnowledgeUnitDoc(params: {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  lessonId: string;
  title: string;
  description?: string;
  order: number;
  status?: ContentStatus;
}): Promise<void> {
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.knowledgeUnits,
    params.id,
    {
      id: sanitizeDocId(params.id),
      subjectId: sanitizeDocId(params.subjectId, 64),
      topicId: sanitizeDocId(params.topicId),
      lessonId: sanitizeDocId(params.lessonId),
      title: params.title.slice(0, 220),
      description: (params.description ?? '').slice(0, 1000),
      order: Math.max(0, Math.min(1000, params.order)),
      status: params.status ?? 'published',
    },
    ['subjectId', 'topicId', 'lessonId', 'title', 'description', 'order', 'status'],
  );
}

export async function upsertExamSetDoc(
  exam: ExamMeta,
  status: ContentStatus = 'published',
  questionIds?: string[],
  order?: number,
  knownMode?: 'create' | 'update',
): Promise<void> {
  const safeSemester =
    exam.semester === 'hk1' || exam.semester === 'hk2' ? exam.semester : undefined;
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.examSets,
    exam.id,
    {
      id: sanitizeDocId(exam.id),
      subjectId: sanitizeDocId(exam.subjectId, 64),
      code: (exam.code || exam.id).slice(0, 64),
      title: exam.title.slice(0, 180),
      description: (exam.description ?? '').slice(0, 500),
      durationMinutes: Math.max(5, Math.min(180, exam.durationMinutes || 40)),
      difficulty: exam.difficulty === 'nang_cao' ? 'nang_cao' : 'co_ban',
      questionIds: questionIds ? questionIds.map((id) => sanitizeDocId(id)).slice(0, 100) : undefined,
      order: typeof order === 'number' ? Math.max(0, Math.min(5000, order)) : undefined,
      semester: safeSemester,
      status,
    },
    [
      'subjectId',
      'code',
      'title',
      'description',
      'durationMinutes',
      'difficulty',
      'questionIds',
      'order',
      'semester',
      'status',
    ],
    knownMode ? { knownMode } : undefined,
  );
}

/**
 * Save/publish a Question directly to Cloud Firestore in a SINGLE canonical write (/questions/{id}).
 * Quota-optimized: /questions/{id} already stores full points, hints, and payload (answers/explanations),
 * eliminating 3 redundant writes per question (answerKeys, scoringRubrics, questionVersions).
 */
export async function upsertQuestionDoc(
  question: Question,
  options?: {
    status?: ContentStatus;
    changeNote?: string;
    recordVersion?: boolean;
    knownMode?: 'create' | 'update';
  },
): Promise<void> {
  const status: ContentStatus = options?.status ?? 'published';
  const safeId = sanitizeDocId(question.id);
  const payload = extractQuestionPayload(question);

  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.questions,
    safeId,
    {
      id: safeId,
      subjectId: sanitizeDocId(question.subjectId, 64),
      topicId: sanitizeDocId(question.topicId),
      lessonId: sanitizeDocId(question.lessonId),
      examSetIds: question.examIds.map((id) => sanitizeDocId(id)).slice(0, 50),
      type: question.type,
      difficulty: question.difficulty,
      points: Math.max(0.25, Math.min(100, Number(question.points) || 1)),
      prompt: question.prompt.slice(0, 4000) || 'Câu hỏi',
      hints: {
        step1: (question.hints?.step1 ?? '').slice(0, 1000),
        step2: (question.hints?.step2 ?? '').slice(0, 1000),
        step3: (question.hints?.step3 ?? '').slice(0, 1500),
      },
      payload,
      status,
    },
    [
      'subjectId',
      'topicId',
      'lessonId',
      'knowledgeUnitId',
      'examSetIds',
      'mediaAssetId',
      'activeVersionId',
      'type',
      'difficulty',
      'points',
      'prompt',
      'hints',
      'payload',
      'status',
    ],
    { knownMode: options?.knownMode },
  );
}

export async function upsertReviewQueueDoc(params: {
  questionId: string;
  subjectId: SubjectId;
  status: 'pending' | 'approved' | 'needs_revision';
  note?: string;
  reviewerEmail?: string;
  knownMode?: 'create' | 'update';
}): Promise<void> {
  const safeQId = sanitizeDocId(params.questionId);
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.reviewQueue,
    safeQId,
    {
      id: safeQId,
      questionId: safeQId,
      subjectId: sanitizeDocId(params.subjectId, 64),
      status: params.status,
      note: (params.note ?? '').slice(0, 600),
      reviewerEmail: (params.reviewerEmail ?? auth.currentUser?.email ?? '').slice(0, 160),
    },
    ['status', 'note', 'reviewerEmail'],
    { knownMode: params.knownMode },
  );
}

/**
 * Optional Cloud Storage upload helper for source documents & media images.
 * Gracefully falls back if bucket CORS/Storage rules are not configured.
 */
export async function tryUploadToCloudStorage(
  file: File,
  folder: 'source_documents' | 'media_assets',
): Promise<{ storagePath: string; downloadUrl: string } | null> {
  try {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
    const storagePath = `${folder}/${Date.now()}_${safeName}`;
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return { storagePath, downloadUrl };
  } catch (err) {
    console.warn('Cloud Storage upload skipped (metadata still saved to Firestore):', err);
    return null;
  }
}

export async function upsertMediaAssetDoc(params: {
  id: string;
  subjectId: SubjectId;
  questionId?: string;
  title: string;
  altText?: string;
  url: string;
  storagePath?: string;
  mimeType?: string;
  status?: ContentStatus;
}): Promise<void> {
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.mediaAssets,
    params.id,
    {
      id: sanitizeDocId(params.id),
      subjectId: sanitizeDocId(params.subjectId, 64),
      questionId: params.questionId ? sanitizeDocId(params.questionId) : undefined,
      title: params.title.slice(0, 200),
      altText: (params.altText ?? params.title).slice(0, 400),
      url: params.url.slice(0, 1000),
      storagePath: params.storagePath?.slice(0, 500),
      mimeType: params.mimeType?.slice(0, 120),
      status: params.status ?? 'published',
    },
    ['subjectId', 'questionId', 'title', 'altText', 'url', 'storagePath', 'mimeType', 'status'],
  );
}

export async function publishImportedExamAndQuestionsToCloud(params: {
  subjectId: SubjectId;
  examSet?: ExamMeta;
  /** Multiple auto-extracted or newly created Exam Sets from the imported Word/PDF document */
  examSets?: ExamMeta[];
  /** Auto-extracted new Topics (Chuyên đề) to create in Cloud Firestore */
  newTopics?: TopicMeta[];
  /** Auto-extracted new Lessons (Bài học) to create in Cloud Firestore */
  newLessons?: LessonMeta[];
  questions: Question[];
  publishImmediately: boolean;
  sourceFileName?: string;
  sourceFile?: File | null;
}): Promise<{
  examSetId?: string;
  createdExamIds: string[];
  createdTopicCount: number;
  createdLessonCount: number;
  createdExamCount: number;
  importJobId: string;
  importedCount: number;
}> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Cần đăng nhập tài khoản Chủ sở hữu đã xác minh để xuất bản lên đám mây.');
  }

  const contentStatus: ContentStatus = params.publishImmediately ? 'published' : 'draft';
  const nowIso = new Date().toISOString();
  let sourceDocId: string | undefined;
  let createdSourceDocRecord: SourceDocumentRecord | null = null;

  type CreateBatchOp = {
    col: string;
    id: string;
    data: Record<string, unknown>;
  };
  const createOps: CreateBatchOp[] = [];
  const existingTopicIds = new Set((adminCloudCache?.data.allTopics ?? []).map((t) => t.id));
  const existingLessonIds = new Set((adminCloudCache?.data.allLessons ?? []).map((l) => l.id));
  const existingExamIds = new Set((adminCloudCache?.data.allExamSets ?? []).map((e) => e.id));
  const existingQuestionIds = new Set((adminCloudCache?.data.allQuestions ?? []).map((q) => q.id));

  // 1. Optional sourceDocument metadata (+ Cloud Storage upload if file attached)
  if (params.sourceFileName || params.sourceFile) {
    sourceDocId = sanitizeDocId(`src_${params.subjectId}_${Date.now()}`);
    const uploaded = params.sourceFile
      ? await tryUploadToCloudStorage(params.sourceFile, 'source_documents')
      : null;

    const srcFields = stripUndefined({
      id: sourceDocId,
      subjectId: sanitizeDocId(params.subjectId, 64),
      fileName: (params.sourceFile?.name ?? params.sourceFileName ?? 'tai-lieu-nhap.txt').slice(0, 240),
      mimeType: (params.sourceFile?.type || 'text/plain').slice(0, 120),
      fileSizeBytes: params.sourceFile?.size ?? 0,
      storagePath: uploaded?.storagePath,
      downloadUrl: uploaded?.downloadUrl,
      uploadedBy: user.uid,
      status: 'processed',
    });
    createOps.push({
      col: SHARED_COLLECTIONS.sourceDocuments,
      id: sourceDocId,
      data: srcFields,
    });
    createdSourceDocRecord = {
      id: sourceDocId,
      subjectId: params.subjectId,
      fileName: String(srcFields.fileName),
      mimeType: typeof srcFields.mimeType === 'string' ? srcFields.mimeType : undefined,
      fileSizeBytes: typeof srcFields.fileSizeBytes === 'number' ? srcFields.fileSizeBytes : undefined,
      storagePath: uploaded?.storagePath,
      downloadUrl: uploaded?.downloadUrl,
      uploadedBy: user.uid,
      status: 'processed',
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };
  }

  // 2. Auto-extracted Topics (Chuyên đề)
  const topicsToCreate = params.newTopics ?? [];
  const createdTopicRecords: TopicRecord[] = [];
  for (const topic of topicsToCreate) {
    const safeId = sanitizeDocId(topic.id);
    const topicPayload = stripUndefined({
      id: safeId,
      subjectId: sanitizeDocId(topic.subjectId, 64),
      title: topic.title.slice(0, 220),
      description: topic.description.slice(0, 800),
      order: Math.max(0, Math.min(1000, topic.order)),
      status: contentStatus,
    });
    if (existingTopicIds.has(safeId)) {
      await upsertTopicDoc(topic, contentStatus);
    } else {
      createOps.push({ col: SHARED_COLLECTIONS.topics, id: safeId, data: topicPayload });
    }
    createdTopicRecords.push({
      id: safeId,
      subjectId: topic.subjectId,
      title: String(topicPayload.title),
      description: String(topicPayload.description),
      order: Number(topicPayload.order),
      status: contentStatus,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  }

  // 3. Auto-extracted Lessons (Bài học)
  const lessonsToCreate = params.newLessons ?? [];
  const createdLessonRecords: LessonRecord[] = [];
  for (const lesson of lessonsToCreate) {
    const safeId = sanitizeDocId(lesson.id);
    const lessonPayload = stripUndefined({
      id: safeId,
      subjectId: sanitizeDocId(lesson.subjectId, 64),
      topicId: sanitizeDocId(lesson.topicId),
      title: lesson.title.slice(0, 220),
      summary: lesson.summary.slice(0, 800),
      estimatedMinutes: Math.max(1, Math.min(300, lesson.estimatedMinutes || 15)),
      order: Math.max(0, Math.min(1000, lesson.order)),
      status: contentStatus,
    });
    if (existingLessonIds.has(safeId)) {
      await upsertLessonDoc(lesson, contentStatus);
    } else {
      createOps.push({ col: SHARED_COLLECTIONS.lessons, id: safeId, data: lessonPayload });
    }
    createdLessonRecords.push({
      id: safeId,
      subjectId: lesson.subjectId,
      topicId: String(lessonPayload.topicId),
      title: String(lessonPayload.title),
      summary: String(lessonPayload.summary),
      estimatedMinutes: Number(lessonPayload.estimatedMinutes),
      order: Number(lessonPayload.order),
      status: contentStatus,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  }

  // 4. ExamSet documents (deduplicated merge of single examSet + multiple examSets)
  const examMap = new Map<string, ExamMeta>();
  if (params.examSet) {
    examMap.set(params.examSet.id, params.examSet);
  }
  for (const ex of params.examSets ?? []) {
    examMap.set(ex.id, ex);
  }
  const examsToCreate = Array.from(examMap.values());
  const createdExamIds: string[] = [];
  const createdExamRecords: ExamSetRecord[] = [];

  for (const ex of examsToCreate) {
    const safeExId = sanitizeDocId(ex.id);
    const linkedQuestionIds = params.questions
      .filter((q) => q.examIds.includes(ex.id) || q.examIds.includes(safeExId))
      .map((q) => sanitizeDocId(q.id));
    const resolvedQIds = (
      linkedQuestionIds.length > 0
        ? linkedQuestionIds
        : params.questions.map((q) => sanitizeDocId(q.id))
    ).slice(0, 100);

    const examPayload = stripUndefined({
      id: safeExId,
      subjectId: sanitizeDocId(ex.subjectId, 64),
      code: (ex.code || ex.id).slice(0, 64),
      title: ex.title.slice(0, 180),
      description: (ex.description ?? '').slice(0, 500),
      durationMinutes: Math.max(5, Math.min(180, ex.durationMinutes || 40)),
      difficulty: ex.difficulty === 'nang_cao' ? 'nang_cao' : 'co_ban',
      questionIds: resolvedQIds,
      status: contentStatus,
    });

    if (existingExamIds.has(safeExId)) {
      await upsertExamSetDoc(ex, contentStatus, resolvedQIds);
    } else {
      createOps.push({ col: SHARED_COLLECTIONS.examSets, id: safeExId, data: examPayload });
    }
    createdExamIds.push(safeExId);
    createdExamRecords.push({
      id: safeExId,
      subjectId: ex.subjectId,
      code: String(examPayload.code),
      title: String(examPayload.title),
      description: String(examPayload.description),
      durationMinutes: Number(examPayload.durationMinutes),
      difficulty: examPayload.difficulty as 'co_ban' | 'nang_cao',
      questionIds: resolvedQIds,
      status: contentStatus,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  }
  const primaryExamSetId = createdExamIds[0];

  // 5. Questions (1 write per question via writeBatch! ReviewQueue only created for draft imports)
  const createdQuestionRecords: QuestionRecord[] = [];
  const createdReviewRecords: ReviewQueueRecord[] = [];
  for (const q of params.questions) {
    const rec = questionToQuestionRecord(q, contentStatus);
    createdQuestionRecords.push(rec);

    if (existingQuestionIds.has(rec.id)) {
      await upsertQuestionDoc(q, { status: contentStatus, knownMode: 'update' });
    } else {
      createOps.push({
        col: SHARED_COLLECTIONS.questions,
        id: rec.id,
        data: stripUndefined({
          id: rec.id,
          subjectId: rec.subjectId,
          topicId: rec.topicId,
          lessonId: rec.lessonId,
          examSetIds: rec.examSetIds,
          type: rec.type,
          difficulty: rec.difficulty,
          points: rec.points,
          prompt: rec.prompt,
          hints: rec.hints,
          payload: rec.payload,
          status: rec.status,
        }),
      });
    }

    // Only write a /reviewQueue doc when importing as draft needing moderation (saves 1 write/question on direct publish!)
    if (!params.publishImmediately) {
      const rqData = stripUndefined({
        id: rec.id,
        questionId: rec.id,
        subjectId: rec.subjectId,
        status: 'pending' as const,
        note: 'Chờ kiểm duyệt trước khi xuất bản',
        reviewerEmail: (user.email ?? '').slice(0, 160),
      });
      createOps.push({ col: SHARED_COLLECTIONS.reviewQueue, id: rec.id, data: rqData });
      createdReviewRecords.push({
        id: rec.id,
        questionId: rec.id,
        subjectId: rec.subjectId,
        status: 'pending',
        note: 'Chờ kiểm duyệt trước khi xuất bản',
        reviewerEmail: user.email ?? undefined,
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      });
    }
  }

  // 6. ImportJob record
  const structureParts: string[] = [];
  if (topicsToCreate.length > 0) structureParts.push(`${topicsToCreate.length} chuyên đề mới`);
  if (lessonsToCreate.length > 0) structureParts.push(`${lessonsToCreate.length} bài học mới`);
  if (examsToCreate.length > 0) structureParts.push(`${examsToCreate.length} bộ đề mới`);
  const structureSuffix = structureParts.length > 0 ? ` · Tạo tự động: ${structureParts.join(', ')}` : '';

  const importJobId = sanitizeDocId(`imp_${params.subjectId}_${Date.now()}`);
  const importJobData = stripUndefined({
    id: importJobId,
    subjectId: sanitizeDocId(params.subjectId, 64),
    sourceDocumentId: sourceDocId,
    targetExamSetId: primaryExamSetId,
    createdBy: user.uid,
    importedCount: params.questions.length,
    createdQuestionIds: params.questions.map((q) => sanitizeDocId(q.id)).slice(0, 200),
    summary: `Nhập ${params.questions.length} câu hỏi${structureSuffix} (${contentStatus === 'published' ? 'Đã xuất bản' : 'Bản nháp'})`,
    status: 'completed' as const,
  });
  createOps.push({ col: SHARED_COLLECTIONS.importJobs, id: importJobId, data: importJobData });

  // Commit all new documents in chunked atomic batches (0 pre-check reads, 1 write/doc!)
  const BATCH_CHUNK = 350;
  for (let i = 0; i < createOps.length; i += BATCH_CHUNK) {
    const slice = createOps.slice(i, i + BATCH_CHUNK);
    const batch = writeBatch(db);
    for (const op of slice) {
      batch.set(doc(db, op.col, op.id), {
        ...op.data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    try {
      await batch.commit();
      trackFirestoreWrite('admin', slice.length);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, slice[0]?.col ?? 'questions');
    }
  }

  // Patch local Admin cache in-memory instead of wiping it (0 Firestore re-reads!)
  const createdImportJobRecord: ImportJobRecord = {
    id: importJobId,
    subjectId: params.subjectId,
    sourceDocumentId: sourceDocId,
    targetExamSetId: primaryExamSetId,
    createdBy: user.uid,
    importedCount: params.questions.length,
    createdQuestionIds: params.questions.map((q) => sanitizeDocId(q.id)).slice(0, 200),
    summary: String(importJobData.summary),
    status: 'completed',
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  patchAdminCollectionsCache((prev) => {
    const mergeById = <T extends { id: string }>(existing: T[], incoming: T[]): T[] => {
      if (incoming.length === 0) return existing;
      const map = new Map(existing.map((item) => [item.id, item]));
      for (const item of incoming) map.set(item.id, item);
      return Array.from(map.values());
    };
    return {
      ...prev,
      allTopics: mergeById(prev.allTopics, createdTopicRecords),
      allLessons: mergeById(prev.allLessons, createdLessonRecords),
      allExamSets: mergeById(prev.allExamSets, createdExamRecords),
      allQuestions: mergeById(prev.allQuestions, createdQuestionRecords),
      reviewQueue: mergeById(prev.reviewQueue, createdReviewRecords),
      importJobs: [createdImportJobRecord, ...prev.importJobs],
      sourceDocuments: createdSourceDocRecord
        ? [createdSourceDocRecord, ...prev.sourceDocuments]
        : prev.sourceDocuments,
    };
  });

  invalidatePublishedSubjectQuestionsCache([params.subjectId]);
  if (params.publishImmediately) {
    invalidatePublishedCurriculumCache();
    void touchPublishedCurriculumVersion({
      force: true,
      touchedQuestionSubjects: [params.subjectId],
    });
  }

  return {
    examSetId: primaryExamSetId,
    createdExamIds,
    createdTopicCount: topicsToCreate.length,
    createdLessonCount: lessonsToCreate.length,
    createdExamCount: examsToCreate.length,
    importJobId,
    importedCount: params.questions.length,
  };
}

export async function gradeStudentEssayAnswerInCloud(params: {
  answerId: string;
  attemptId: string;
  userId: string;
  questionId: string;
  subjectId: SubjectId;
  answerText: string;
  earnedPoints: number;
  maxPoints: number;
  teacherFeedback: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeDocId(params.answerId);

  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.studentAnswers,
    safeId,
    {
      id: safeId,
      attemptId: sanitizeDocId(params.attemptId),
      userId: sanitizeDocId(params.userId),
      questionId: sanitizeDocId(params.questionId),
      subjectId: sanitizeDocId(params.subjectId, 64),
      answerPayload: { type: 'essay', text: params.answerText.slice(0, 3000) },
      autoScore: 0,
      maxPoints: Math.max(0, Math.min(100, params.maxPoints)),
      teacherEarnedPoints: Math.max(0, Math.min(100, params.earnedPoints)),
      teacherFeedback: params.teacherFeedback.slice(0, 1200),
      gradedBy: (user.email || user.uid).slice(0, 160),
      status: 'teacher_graded',
    },
    ['teacherEarnedPoints', 'teacherFeedback', 'gradedBy', 'status'],
  );
}

export async function deleteEssayGradeInCloud(answerId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeDocId(answerId);
  const path = `${SHARED_COLLECTIONS.studentAnswers}/${safeId}`;
  try {
    await deleteDoc(doc(db, SHARED_COLLECTIONS.studentAnswers, safeId));
    trackFirestoreWrite('admin', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteMediaAssetDoc(assetId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeDocId(assetId);
  const path = `${SHARED_COLLECTIONS.mediaAssets}/${safeId}`;
  try {
    await deleteDoc(doc(db, SHARED_COLLECTIONS.mediaAssets, safeId));
    trackFirestoreWrite('admin', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteKnowledgeUnitDoc(unitId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeId = sanitizeDocId(unitId);
  const path = `${SHARED_COLLECTIONS.knowledgeUnits}/${safeId}`;
  try {
    await deleteDoc(doc(db, SHARED_COLLECTIONS.knowledgeUnits, safeId));
    trackFirestoreWrite('admin', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function sanitizeHiddenBaselineIds(input?: HiddenBaselineIds): HiddenBaselineIds | undefined {
  if (!input) return undefined;
  const cleanList = (arr: string[] | undefined, maxLen: number) =>
    Array.from(new Set((arr ?? []).map((id) => sanitizeDocId(id)))).slice(0, maxLen);
  return {
    subjects: cleanList(input.subjects, 100),
    exams: cleanList(input.exams, 300),
    topics: cleanList(input.topics, 300),
    lessons: cleanList(input.lessons, 500),
    questions: cleanList(input.questions, 1000),
  };
}

export async function saveAppSettingsToCloud(params: {
  appDisplayName: string;
  defaultShuffleOptions: boolean;
  defaultSoundEnabled: boolean;
  allowGuestPractice: boolean;
  aiTutorEnabled?: boolean;
  mockExamLowTimePercent: number;
  mockExamTimers: Partial<Record<SubjectId, number>>;
  announcementBanner: string;
  hiddenBaselineIds?: HiddenBaselineIds;
  accessControl?: AccessControlConfig;
}): Promise<AppSettingsRecord> {
  const cleanTimers: Record<string, number> = {};
  for (const [k, v] of Object.entries(params.mockExamTimers).slice(0, 20)) {
    if (typeof v === 'number' && Number.isFinite(v) && v >= 5 && v <= 180) {
      cleanTimers[sanitizeDocId(k, 32)] = Math.round(v);
    }
  }

  let existingData: Record<string, unknown> | null = null;
  let resolvedHidden = sanitizeHiddenBaselineIds(params.hiddenBaselineIds);
  const cachedSettingsForPreserve = readFreshPublicAppSettings();
  if (
    !resolvedHidden ||
    !params.accessControl ||
    params.aiTutorEnabled === undefined ||
    !cachedSettingsForPreserve
  ) {
    try {
      const existingSnap = await getDoc(doc(db, SHARED_COLLECTIONS.appSettings, 'global'));
      trackFirestoreRead('admin', 1);
      if (existingSnap.exists()) {
        existingData = existingSnap.data() as Record<string, unknown>;
      }
      if (!resolvedHidden && existingData?.hiddenBaselineIds) {
        resolvedHidden = sanitizeHiddenBaselineIds(
          existingData.hiddenBaselineIds as HiddenBaselineIds,
        );
      }
    } catch {
      // ignore read miss
    }
  }

  const preservedCurriculumVersion =
    typeof existingData?.curriculumVersion === 'string' && existingData.curriculumVersion.trim()
      ? existingData.curriculumVersion.trim().slice(0, 64)
      : cachedSettingsForPreserve?.curriculumVersion;
  const preservedCloudQuestionSubjects =
    existingData && 'cloudQuestionSubjects' in existingData
      ? sanitizeCloudQuestionSubjects(existingData.cloudQuestionSubjects)
      : cachedSettingsForPreserve?.cloudQuestionSubjects;
  const preservedContentManifest =
    existingData && 'contentManifest' in existingData
      ? sanitizeContentManifest(existingData.contentManifest)
      : cachedSettingsForPreserve?.contentManifest;

  const rawAccessControl =
    params.accessControl ??
    (existingData?.accessControl && typeof existingData.accessControl === 'object'
      ? (existingData.accessControl as Partial<AccessControlConfig>)
      : { guestModeEnabled: Boolean(params.allowGuestPractice) });

  const cleanAccessControl = sanitizeAccessControlForCloud(
    rawAccessControl,
    params.accessControl ? undefined : resolvedHidden?.subjects,
  );

  // Keep hiddenBaselineIds.subjects synchronized with accessControl.hiddenKingdoms
  const syncedHidden: HiddenBaselineIds = {
    subjects: cleanAccessControl.hiddenKingdoms.slice(0, 100),
    exams: resolvedHidden?.exams ?? [],
    topics: resolvedHidden?.topics ?? [],
    lessons: resolvedHidden?.lessons ?? [],
    questions: resolvedHidden?.questions ?? [],
  };

  const allowGuest = Boolean(cleanAccessControl.guestModeEnabled);
  const resolvedAiTutorEnabled =
    params.aiTutorEnabled !== undefined
      ? Boolean(params.aiTutorEnabled)
      : Boolean(existingData?.aiTutorEnabled ?? false);
  const appDisplayName = (params.appDisplayName.trim() || 'Vương Quốc Tri Thức').slice(0, 120);
  const mockExamLowTimePercent = Math.max(
    5,
    Math.min(50, Math.round(params.mockExamLowTimePercent || 20)),
  );
  const announcementBanner = params.announcementBanner.slice(0, 400);

  const upsertPayload: Record<string, unknown> = {
    id: 'global',
    appDisplayName,
    defaultShuffleOptions: Boolean(params.defaultShuffleOptions),
    defaultSoundEnabled: Boolean(params.defaultSoundEnabled),
    allowGuestPractice: allowGuest,
    aiTutorEnabled: resolvedAiTutorEnabled,
    mockExamLowTimePercent,
    mockExamTimers: cleanTimers,
    announcementBanner,
    hiddenBaselineIds: syncedHidden,
    accessControl: cleanAccessControl,
    status: 'published',
  };
  const updateFields = [
    'appDisplayName',
    'defaultShuffleOptions',
    'defaultSoundEnabled',
    'allowGuestPractice',
    'aiTutorEnabled',
    'mockExamLowTimePercent',
    'mockExamTimers',
    'announcementBanner',
    'hiddenBaselineIds',
    'accessControl',
    'status',
  ];
  if (preservedCurriculumVersion) {
    upsertPayload.curriculumVersion = preservedCurriculumVersion;
    updateFields.push('curriculumVersion');
  }
  if (preservedCloudQuestionSubjects !== undefined) {
    upsertPayload.cloudQuestionSubjects = preservedCloudQuestionSubjects;
    updateFields.push('cloudQuestionSubjects');
  }
  if (preservedContentManifest !== undefined) {
    upsertPayload.contentManifest = preservedContentManifest;
    updateFields.push('contentManifest');
  }

  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.appSettings,
    'global',
    upsertPayload,
    updateFields,
    existingData ? { knownMode: 'update' } : undefined,
  );

  const nowIso = new Date().toISOString();
  const savedRecord: AppSettingsRecord = {
    id: 'global',
    appDisplayName,
    defaultShuffleOptions: Boolean(params.defaultShuffleOptions),
    defaultSoundEnabled: Boolean(params.defaultSoundEnabled),
    allowGuestPractice: allowGuest,
    aiTutorEnabled: resolvedAiTutorEnabled,
    mockExamLowTimePercent,
    mockExamTimers: cleanTimers as Partial<Record<SubjectId, number>>,
    announcementBanner,
    hiddenBaselineIds: syncedHidden,
    accessControl: cleanAccessControl,
    curriculumVersion: preservedCurriculumVersion,
    cloudQuestionSubjects: preservedCloudQuestionSubjects,
    contentManifest: preservedContentManifest,
    status: 'published',
    createdAtIso: timestampToIso(existingData?.createdAt ?? nowIso),
    updatedAtIso: nowIso,
  };

  writePublicAppSettingsCache(savedRecord);
  const cachedPub = await readPublishedCurriculumCacheAsync();
  if (cachedPub) {
    // Keep cachedPub.versionKey (curriculumVersion) untouched so saving settings NEVER invalidates curriculum cache!
    writePublishedCurriculumCache({
      ...cachedPub,
      lastProbedAtMs: Date.now(),
      snapshot: {
        ...cachedPub.snapshot,
        appSettings: savedRecord,
      },
    });
  }

  return savedRecord;
}

/**
 * Toggles the global AI Tutor & AI Essay Grading master switch in `/appSettings/global`
 * while preserving every other system setting and logging an audit entry.
 */
export async function saveGlobalAiTutorSettingToCloud(
  enabled: boolean,
  currentSettings?: AppSettingsRecord | null,
): Promise<AppSettingsRecord> {
  let base = currentSettings ?? null;
  if (!base) {
    try {
      const snap = await getDoc(doc(db, SHARED_COLLECTIONS.appSettings, 'global'));
      trackFirestoreRead('admin', 1);
      if (snap.exists()) {
        base = mapAppSettingsDoc(snap.id, snap.data() as Record<string, unknown>);
      }
    } catch {
      // Fall back to defaults below
    }
  }

  const saved = await saveAppSettingsToCloud({
    appDisplayName: base?.appDisplayName || 'Vương Quốc Tri Thức',
    defaultShuffleOptions: base?.defaultShuffleOptions ?? true,
    defaultSoundEnabled: base?.defaultSoundEnabled ?? true,
    allowGuestPractice: base?.allowGuestPractice ?? false,
    aiTutorEnabled: Boolean(enabled),
    mockExamLowTimePercent: base?.mockExamLowTimePercent ?? 20,
    mockExamTimers: base?.mockExamTimers ?? {},
    announcementBanner: base?.announcementBanner ?? '',
    hiddenBaselineIds: base?.hiddenBaselineIds,
    accessControl: base?.accessControl,
  });

  void writeAdminLogDoc({
    section: 'Quản lý Học sinh',
    action: enabled ? 'Bật Gia sư AI toàn hệ thống' : 'Tắt Gia sư AI toàn hệ thống',
    targetCollection: SHARED_COLLECTIONS.appSettings,
    targetId: 'global',
    detail: enabled
      ? 'Đã BẬT Gia sư AI (chỉ học sinh được cấp quyền mới sử dụng được).'
      : 'Đã TẮT Gia sư AI trên toàn hệ thống để tiết kiệm hạn mức.',
  });

  return saved;
}

let lastCurriculumTouchMs = 0;
const CURRICULUM_TOUCH_THROTTLE_MS = 60 * 1000; // At most 1 version bump per 60 seconds

export interface TouchCurriculumVersionOptions {
  force?: boolean;
  touchedQuestionSubjects?: SubjectId[];
  markAllSubjects?: boolean;
}

/**
 * Bumps appSettings/global.curriculumVersion (separate from general settings updatedAt)
 * ONLY when Owner publishes curriculum changes so student devices refresh curriculum caches
 * without being invalidated by banner/timer/permission changes.
 * Also merges any touched question subject IDs into `cloudQuestionSubjects`.
 */
export async function touchPublishedCurriculumVersion(
  options: boolean | TouchCurriculumVersionOptions = false,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const opts: TouchCurriculumVersionOptions =
    typeof options === 'boolean' ? { force: options } : options;
  const hasSubjectUpdate =
    Boolean(opts.markAllSubjects) ||
    Boolean(opts.touchedQuestionSubjects && opts.touchedQuestionSubjects.length > 0);
  const now = Date.now();
  if (!opts.force && !hasSubjectUpdate && now - lastCurriculumTouchMs < CURRICULUM_TOUCH_THROTTLE_MS) {
    return;
  }
  lastCurriculumTouchMs = now;
  const nextVersion = generateNextCurriculumVersion(now);
  try {
    const refDoc = doc(db, SHARED_COLLECTIONS.appSettings, 'global');
    const patch: Record<string, unknown> = {
      curriculumVersion: nextVersion,
      updatedAt: serverTimestamp(),
    };
    let nextSubjects: string[] | undefined;
    if (hasSubjectUpdate) {
      const existingCached = readFreshPublicAppSettings();
      let existingList = existingCached?.cloudQuestionSubjects;
      if (existingList === undefined && !opts.markAllSubjects) {
        try {
          const snap = await getDoc(refDoc);
          trackFirestoreRead('admin', 1);
          if (snap.exists()) {
            existingList = sanitizeCloudQuestionSubjects(
              (snap.data() as Record<string, unknown>).cloudQuestionSubjects,
            );
          }
        } catch {
          // Proceed with adding touched subjects
        }
      }
      nextSubjects = mergeCloudQuestionSubjects(
        existingList,
        opts.touchedQuestionSubjects ?? [],
        Boolean(opts.markAllSubjects),
      );
      patch.cloudQuestionSubjects = nextSubjects;
    }

    await updateDoc(refDoc, patch);
    trackFirestoreWrite('admin', 1, 'Cập nhật phiên bản nội dung học');

    const cachedSettings = readFreshPublicAppSettings();
    if (cachedSettings) {
      writePublicAppSettingsCache({
        ...cachedSettings,
        curriculumVersion: nextVersion,
        ...(nextSubjects !== undefined ? { cloudQuestionSubjects: nextSubjects } : {}),
        updatedAtIso: new Date(now).toISOString(),
      });
    }
  } catch {
    // Non-critical version bump (e.g., global doc not initialized yet)
  }
}

/**
 * Resets `appSettings/global.curriculumVersion` to `'v0'` and `cloudQuestionSubjects` to `[]`
 * so ALL student browsers & new devices serve the bundled TypeScript curriculum directly
 * with 0 Cloud catalog/question reads (eliminates the 414–550 cold-load read spike caused by
 * previously seeded baseline documents in Firestore).
 */
export async function resetCurriculumToBaselineOnlyInCloud(): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Cần đăng nhập tài khoản Chủ sở hữu đã xác minh để bật chế độ Học liệu Gốc 0-Read.');
  }
  const refDoc = doc(db, SHARED_COLLECTIONS.appSettings, 'global');
  await updateDoc(refDoc, {
    curriculumVersion: 'v0',
    cloudQuestionSubjects: [],
    updatedAt: serverTimestamp(),
  });
  trackFirestoreWrite('admin', 1, 'Bật chế độ Học liệu Gốc 0-Read');

  const nowIso = new Date().toISOString();
  const cachedSettings = readFreshPublicAppSettings();
  if (cachedSettings) {
    writePublicAppSettingsCache({
      ...cachedSettings,
      curriculumVersion: 'v0',
      cloudQuestionSubjects: [],
      updatedAtIso: nowIso,
    });
  }
  invalidatePublishedCurriculumCache();
  updateQuotaMonitorSettings({ cloudCurriculumDocCount: 0 });
}

/**
 * Syncs hidden/deleted IDs into /appSettings/global so hiding or deleting
 * any baseline or cloud item takes effect immediately on every student device.
 * Quota-optimized: skips writing if hiddenBaselineIds did not actually change;
 * uses a single direct updateDoc (also bumping updatedAt) when doc exists.
 * Returns true if appSettings/global was updated.
 */
export async function syncHiddenBaselineIdsInCloud(
  updates: { kind: keyof HiddenBaselineIds; id: string; hidden: boolean }[],
): Promise<boolean> {
  if (updates.length === 0) return false;
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;

  const refDoc = doc(db, SHARED_COLLECTIONS.appSettings, 'global');
  let existingData: Record<string, unknown> | null = null;
  let docExists = false;
  try {
    const snap = await getDoc(refDoc);
    trackFirestoreRead('admin', 1);
    if (snap.exists()) {
      docExists = true;
      existingData = snap.data() as Record<string, unknown>;
    }
  } catch {
    existingData = null;
  }

  const prevHidden: HiddenBaselineIds =
    (existingData?.hiddenBaselineIds as HiddenBaselineIds | undefined) ?? {};
  const sets: Record<keyof HiddenBaselineIds, Set<string>> = {
    subjects: new Set(prevHidden.subjects ?? []),
    exams: new Set(prevHidden.exams ?? []),
    topics: new Set(prevHidden.topics ?? []),
    lessons: new Set(prevHidden.lessons ?? []),
    questions: new Set(prevHidden.questions ?? []),
  };

  let changed = false;
  let subjectsChanged = false;
  for (const u of updates) {
    const safe = sanitizeDocId(u.id);
    if (u.hidden) {
      if (!sets[u.kind].has(safe)) {
        sets[u.kind].add(safe);
        changed = true;
        if (u.kind === 'subjects') subjectsChanged = true;
      }
    } else if (sets[u.kind].has(safe)) {
      sets[u.kind].delete(safe);
      changed = true;
      if (u.kind === 'subjects') subjectsChanged = true;
    }
  }

  if (!changed) return false;

  const nextHidden: HiddenBaselineIds = {
    subjects: Array.from(sets.subjects).slice(0, 100),
    exams: Array.from(sets.exams).slice(0, 300),
    topics: Array.from(sets.topics).slice(0, 300),
    lessons: Array.from(sets.lessons).slice(0, 500),
    questions: Array.from(sets.questions).slice(0, 1000),
  };

  if (docExists) {
    const patchPayload: Record<string, unknown> = {
      hiddenBaselineIds: nextHidden,
      updatedAt: serverTimestamp(),
    };
    if (subjectsChanged) {
      const existingAc =
        existingData?.accessControl && typeof existingData.accessControl === 'object'
          ? (existingData.accessControl as Partial<AccessControlConfig>)
          : {
              guestModeEnabled: Boolean(existingData?.allowGuestPractice ?? false),
            };
      patchPayload.accessControl = sanitizeAccessControlForCloud({
        ...normalizeAccessControl(existingAc),
        hiddenKingdoms: nextHidden.subjects ?? [],
      });
    }
    await updateDoc(refDoc, patchPayload);
    trackFirestoreWrite('admin', 1);
    lastCurriculumTouchMs = Date.now();
    return true;
  }

  await saveAppSettingsToCloud({
    appDisplayName:
      typeof existingData?.appDisplayName === 'string'
        ? existingData.appDisplayName
        : 'Vương Quốc Tri Thức',
    defaultShuffleOptions:
      typeof existingData?.defaultShuffleOptions === 'boolean'
        ? existingData.defaultShuffleOptions
        : true,
    defaultSoundEnabled:
      typeof existingData?.defaultSoundEnabled === 'boolean'
        ? existingData.defaultSoundEnabled
        : true,
    allowGuestPractice:
      typeof existingData?.allowGuestPractice === 'boolean'
        ? existingData.allowGuestPractice
        : true,
    mockExamLowTimePercent:
      typeof existingData?.mockExamLowTimePercent === 'number'
        ? existingData.mockExamLowTimePercent
        : 20,
    mockExamTimers:
      (existingData?.mockExamTimers as Partial<Record<SubjectId, number>> | undefined) ?? {},
    announcementBanner:
      typeof existingData?.announcementBanner === 'string'
        ? existingData.announcementBanner
        : '',
    hiddenBaselineIds: nextHidden,
  });
  lastCurriculumTouchMs = Date.now();
  return true;
}

export async function createCloudBackupRecord(params: {
  label: string;
  totalQuestions: number;
  totalExamSets: number;
  totalTopics: number;
  totalLessons: number;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const id = sanitizeDocId(`bak_${Date.now()}`);
  await upsertWithServerTimestamps(
    SHARED_COLLECTIONS.backups,
    id,
    {
      id,
      createdBy: user.uid,
      label: params.label.slice(0, 200),
      totalQuestions: Math.max(0, params.totalQuestions),
      totalExamSets: Math.max(0, params.totalExamSets),
      totalTopics: Math.max(0, params.totalTopics),
      totalLessons: Math.max(0, params.totalLessons),
      status: 'completed',
    },
    ['label', 'status'],
  );
}

/**
 * One-click owner tool: Materializes the entire built-in baseline
 * (subjects, chapters, topics, lessons, knowledgeUnits, examSets, questions)
 * into Cloud Firestore in safe 200-op batches.
 *
 * Respects `firestore.rules` immutability constraints:
 * - New documents use `batch.set` with `createdAt` & `updatedAt`.
 * - Existing documents use `batch.update` (omitting immutable `id` & `createdAt`).
 * - If a batch encounters `permission-denied` or `not-found` due to cache/Cloud drift,
 *   automatically reconciles existence for that slice via `getDoc` and retries once.
 */
export async function seedBaselineCurriculumToCloud(
  onProgress?: (percent: number, stageLabel: string) => void,
  options?: {
    existingIdsByCollection?: Partial<Record<string, Set<string>>>;
  },
): Promise<{
  totalWritten: number;
  createdCount: number;
  updatedCount: number;
  summary: {
    subjects: number;
    topics: number;
    lessons: number;
    exams: number;
    questions: number;
  };
}> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error(
      'Cần đăng nhập tài khoản Chủ sở hữu đã xác minh để đồng bộ dữ liệu gốc lên Cloud Firestore.',
    );
  }

  type BatchOp = {
    col: string;
    id: string;
    createData: Record<string, unknown>;
    updateData: Record<string, unknown>;
  };

  const ops: BatchOp[] = [];
  const nowIso = new Date().toISOString();

  // Seed known existing IDs from caller or warm admin cache (0 extra reads)
  const cachedAdmin = getCachedAdminCollections();
  const knownExisting: Record<string, Set<string>> = {
    [SHARED_COLLECTIONS.subjects]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.subjects] ??
        (cachedAdmin?.allSubjects.map((x) => x.id) ?? []),
    ),
    [SHARED_COLLECTIONS.chapters]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.chapters] ??
        (cachedAdmin?.allChapters.map((x) => x.id) ?? []),
    ),
    [SHARED_COLLECTIONS.topics]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.topics] ??
        (cachedAdmin?.allTopics.map((x) => x.id) ?? []),
    ),
    [SHARED_COLLECTIONS.lessons]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.lessons] ??
        (cachedAdmin?.allLessons.map((x) => x.id) ?? []),
    ),
    [SHARED_COLLECTIONS.knowledgeUnits]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.knowledgeUnits] ??
        (cachedAdmin?.allKnowledgeUnits.map((x) => x.id) ?? []),
    ),
    [SHARED_COLLECTIONS.examSets]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.examSets] ??
        (cachedAdmin?.allExamSets.map((x) => x.id) ?? []),
    ),
    [SHARED_COLLECTIONS.questions]: new Set(
      options?.existingIdsByCollection?.[SHARED_COLLECTIONS.questions] ??
        (cachedAdmin?.allQuestions.map((x) => x.id) ?? []),
    ),
  };

  const syncedSubjects: SubjectRecord[] = [];
  const syncedChapters: ChapterRecord[] = [];
  const syncedTopics: TopicRecord[] = [];
  const syncedLessons: LessonRecord[] = [];
  const syncedKnowledgeUnits: KnowledgeUnitRecord[] = [];
  const syncedExamSets: ExamSetRecord[] = [];
  const syncedQuestions: QuestionRecord[] = [];

  // 1. Subjects
  SUBJECTS.forEach((s, idx) => {
    const id = sanitizeDocId(s.id, 64);
    const mutable = {
      name: s.name.slice(0, 120),
      islandName: s.islandName.slice(0, 120),
      tagline: s.tagline.slice(0, 240),
      description: s.description.slice(0, 600),
      imageUrl: s.imageUrl.slice(0, 500),
      order: idx + 1,
      status: 'published' as const,
    };
    ops.push({
      col: SHARED_COLLECTIONS.subjects,
      id,
      createData: { id, ...mutable },
      updateData: mutable,
    });
    syncedSubjects.push({
      id: id as SubjectId,
      ...mutable,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  });

  // 2. Topics + default Chapters
  TOPICS.forEach((t) => {
    const safeSubjectId = sanitizeDocId(t.subjectId, 64) as SubjectId;
    const chapterId = sanitizeDocId(`ch_${t.id}`);
    const chapterMutable = {
      subjectId: safeSubjectId,
      title: t.title.slice(0, 200),
      description: t.description.slice(0, 600),
      order: Math.max(0, Math.min(1000, t.order)),
      status: 'published' as const,
    };
    ops.push({
      col: SHARED_COLLECTIONS.chapters,
      id: chapterId,
      createData: { id: chapterId, ...chapterMutable },
      updateData: chapterMutable,
    });
    syncedChapters.push({
      id: chapterId,
      ...chapterMutable,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });

    const topicId = sanitizeDocId(t.id);
    const topicMutable = {
      subjectId: safeSubjectId,
      chapterId,
      title: t.title.slice(0, 220),
      description: t.description.slice(0, 800),
      order: Math.max(0, Math.min(1000, t.order)),
      status: 'published' as const,
    };
    const topicCreate: Record<string, unknown> = { id: topicId, ...topicMutable };
    if (t.semester === 'hk1' || t.semester === 'hk2') {
      topicCreate.semester = t.semester;
    }
    ops.push({
      col: SHARED_COLLECTIONS.topics,
      id: topicId,
      createData: topicCreate,
      updateData: topicMutable,
    });
    syncedTopics.push({
      id: topicId,
      ...topicMutable,
      semester: t.semester,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  });

  // 3. Lessons + KnowledgeUnits
  LESSONS.forEach((l) => {
    const safeSubjectId = sanitizeDocId(l.subjectId, 64) as SubjectId;
    const safeLessonId = sanitizeDocId(l.id);
    const safeTopicId = sanitizeDocId(l.topicId);
    const chapterId = sanitizeDocId(`ch_${l.topicId}`);
    const lessonMutable = {
      subjectId: safeSubjectId,
      topicId: safeTopicId,
      chapterId,
      title: l.title.slice(0, 220),
      summary: l.summary.slice(0, 800),
      estimatedMinutes: Math.max(1, Math.min(300, l.estimatedMinutes || 15)),
      order: Math.max(0, Math.min(1000, l.order)),
      status: 'published' as const,
    };
    const lessonCreate: Record<string, unknown> = { id: safeLessonId, ...lessonMutable };
    if (l.semester === 'hk1' || l.semester === 'hk2') {
      lessonCreate.semester = l.semester;
    }
    ops.push({
      col: SHARED_COLLECTIONS.lessons,
      id: safeLessonId,
      createData: lessonCreate,
      updateData: lessonMutable,
    });
    syncedLessons.push({
      id: safeLessonId,
      ...lessonMutable,
      semester: l.semester,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });

    const kuId = sanitizeDocId(`ku_${l.id}`);
    const kuMutable = {
      subjectId: safeSubjectId,
      topicId: safeTopicId,
      lessonId: safeLessonId,
      title: l.title.slice(0, 220),
      description: l.summary.slice(0, 1000),
      order: Math.max(0, Math.min(1000, l.order)),
      status: 'published' as const,
    };
    ops.push({
      col: SHARED_COLLECTIONS.knowledgeUnits,
      id: kuId,
      createData: { id: kuId, ...kuMutable },
      updateData: kuMutable,
    });
    syncedKnowledgeUnits.push({
      id: kuId,
      ...kuMutable,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  });

  // 4. ExamSets
  EXAMS.forEach((ex, idx) => {
    const safeExamId = sanitizeDocId(ex.id);
    const safeSubjectId = sanitizeDocId(ex.subjectId, 64) as SubjectId;
    const qIds = ALL_QUESTIONS.filter((q) => q.examIds.includes(ex.id))
      .map((q) => sanitizeDocId(q.id))
      .slice(0, 100);
    const examMutable = {
      subjectId: safeSubjectId,
      code: (ex.code || ex.id).slice(0, 64),
      title: ex.title.slice(0, 180),
      description: (ex.description || '').slice(0, 500),
      durationMinutes: Math.max(5, Math.min(180, ex.durationMinutes || 40)),
      difficulty: (ex.difficulty === 'nang_cao' ? 'nang_cao' : 'co_ban') as 'co_ban' | 'nang_cao',
      questionIds: qIds,
      order: Math.max(0, Math.min(5000, idx + 1)),
      status: 'published' as const,
    };
    const examCreate: Record<string, unknown> = { id: safeExamId, ...examMutable };
    if (ex.semester === 'hk1' || ex.semester === 'hk2') {
      examCreate.semester = ex.semester;
    }
    ops.push({
      col: SHARED_COLLECTIONS.examSets,
      id: safeExamId,
      createData: examCreate,
      updateData: examMutable,
    });
    syncedExamSets.push({
      id: safeExamId,
      ...examMutable,
      semester: ex.semester,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  });

  // 5. Questions
  ALL_QUESTIONS.forEach((q) => {
    const safeId = sanitizeDocId(q.id);
    const safeSubjectId = sanitizeDocId(q.subjectId, 64) as SubjectId;
    const safeTopicId = sanitizeDocId(q.topicId);
    const safeLessonId = sanitizeDocId(q.lessonId);
    const safeExamSetIds = q.examIds.map((eId) => sanitizeDocId(eId)).slice(0, 50);
    const safeHints = {
      step1: (q.hints.step1 || '').slice(0, 1000),
      step2: (q.hints.step2 || '').slice(0, 1000),
      step3: (q.hints.step3 || '').slice(0, 1500),
    };
    const payload = extractQuestionPayload(q);
    const qMutable = {
      subjectId: safeSubjectId,
      topicId: safeTopicId,
      lessonId: safeLessonId,
      knowledgeUnitId: sanitizeDocId(`ku_${q.lessonId}`),
      examSetIds: safeExamSetIds,
      type: q.type,
      difficulty: q.difficulty,
      points: Math.max(0.25, Math.min(100, q.points)),
      prompt: q.prompt.slice(0, 4000),
      hints: safeHints,
      payload,
      status: 'published' as const,
    };
    ops.push({
      col: SHARED_COLLECTIONS.questions,
      id: safeId,
      createData: { id: safeId, ...qMutable },
      updateData: qMutable,
    });
    syncedQuestions.push({
      id: safeId,
      ...qMutable,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  });

  const commitSlice = async (
    slice: BatchOp[],
    existsLookup: (op: BatchOp) => boolean,
  ): Promise<{ created: number; updated: number }> => {
    const batch = writeBatch(db);
    let created = 0;
    let updated = 0;
    for (const op of slice) {
      const refDoc = doc(db, op.col, op.id);
      if (existsLookup(op)) {
        batch.update(refDoc, {
          ...stripUndefined(op.updateData),
          updatedAt: serverTimestamp(),
        });
        updated += 1;
      } else {
        batch.set(refDoc, {
          ...stripUndefined(op.createData),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        created += 1;
      }
    }
    await batch.commit();
    trackFirestoreWrite('admin', slice.length);
    return { created, updated };
  };

  const chunkSize = 200;
  let written = 0;
  let createdCount = 0;
  let updatedCount = 0;

  for (let i = 0; i < ops.length; i += chunkSize) {
    const slice = ops.slice(i, i + chunkSize);
    try {
      const res = await commitSlice(slice, (op) => Boolean(knownExisting[op.col]?.has(op.id)));
      createdCount += res.created;
      updatedCount += res.updated;
    } catch (error) {
      if (isQuotaExceededError(error)) {
        handleFirestoreError(error, OperationType.WRITE, slice[0]?.col ?? 'questions');
      }
      const errMsg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
      const errCode =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code).toLowerCase()
          : '';
      const isCreateUpdateMismatch =
        errCode.includes('permission-denied') ||
        errCode.includes('not-found') ||
        errMsg.includes('permission') ||
        errMsg.includes('not-found') ||
        errMsg.includes('no document to update');

      if (!isCreateUpdateMismatch) {
        handleFirestoreError(error, OperationType.WRITE, slice[0]?.col ?? 'questions');
      }

      // Reconcile actual existence on Cloud for just this 200-doc slice and retry once
      if (onProgress) {
        onProgress(
          Math.min(99, Math.round((written / ops.length) * 100)),
          `Đang đối chiếu bản ghi đã tồn tại trên Cloud (${written}/${ops.length})...`,
        );
      }
      const exactExists = new Map<string, boolean>();
      const probeConcurrency = 25;
      for (let p = 0; p < slice.length; p += probeConcurrency) {
        const probeChunk = slice.slice(p, p + probeConcurrency);
        const snaps = await Promise.all(
          probeChunk.map((op) => getDoc(doc(db, op.col, op.id))),
        );
        trackFirestoreRead('admin', snaps.length);
        probeChunk.forEach((op, idx) => {
          const exists = snaps[idx].exists();
          exactExists.set(`${op.col}/${op.id}`, exists);
          if (exists) {
            knownExisting[op.col]?.add(op.id);
          } else {
            knownExisting[op.col]?.delete(op.id);
          }
        });
      }

      try {
        const retryRes = await commitSlice(
          slice,
          (op) => exactExists.get(`${op.col}/${op.id}`) === true,
        );
        createdCount += retryRes.created;
        updatedCount += retryRes.updated;
      } catch (retryError) {
        handleFirestoreError(retryError, OperationType.WRITE, slice[0]?.col ?? 'questions');
      }
    }

    written += slice.length;
    if (onProgress) {
      onProgress(
        Math.min(100, Math.round((written / ops.length) * 100)),
        `Đã đồng bộ ${written.toLocaleString('vi-VN')}/${ops.length.toLocaleString('vi-VN')} bản ghi lên Cloud Firestore...`,
      );
    }
  }

  // Update Admin in-memory + IndexedDB cache in-place so the 22 collection counters update immediately (0 extra reads)
  patchAdminCollectionsCache((cur) => {
    const mergeById = <T extends { id: string }>(prev: T[], next: T[]): T[] => {
      const map = new Map<string, T>();
      for (const item of prev) map.set(item.id, item);
      for (const item of next) map.set(item.id, item);
      return Array.from(map.values());
    };
    return {
      ...cur,
      allSubjects: mergeById(cur.allSubjects, syncedSubjects),
      allChapters: mergeById(cur.allChapters, syncedChapters),
      allTopics: mergeById(cur.allTopics, syncedTopics),
      allLessons: mergeById(cur.allLessons, syncedLessons),
      allKnowledgeUnits: mergeById(cur.allKnowledgeUnits, syncedKnowledgeUnits),
      allExamSets: mergeById(cur.allExamSets, syncedExamSets),
      allQuestions: mergeById(cur.allQuestions, syncedQuestions),
    };
  });
  invalidatePublishedCurriculumCache();
  void touchPublishedCurriculumVersion({ force: true, markAllSubjects: true });

  return {
    totalWritten: written,
    createdCount,
    updatedCount,
    summary: {
      subjects: SUBJECTS.length,
      topics: TOPICS.length,
      lessons: LESSONS.length,
      exams: EXAMS.length,
      questions: ALL_QUESTIONS.length,
    },
  };
}

// ============================================================================
// STUDENT CLOUD SYNC (studentAttempts, studentAnswers, studentProgress, achievements)
// ============================================================================
function serializeUserAnswerToMap(ans: UserAnswer): Record<string, unknown> {
  return stripUndefined({ ...ans } as unknown as Record<string, unknown>);
}

export async function syncStudentAttemptAndAnswersToCloud(
  session: SavedSession,
  grades: Record<string, QuestionGradeResult>,
  allCompletedInSubject: SavedSession[],
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;

  const attemptId = sanitizeDocId(session.sessionId);
  const attemptsCacheKey = `vqtt_synced_attempts_v1_${user.uid}`;
  const progressSubjCacheKey = `vqtt_synced_progress_subj_v1_${user.uid}`;

  const loadLocalIdSet = (key: string): Set<string> => {
    if (typeof window === 'undefined') return new Set();
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
    } catch {
      return new Set();
    }
  };
  const saveLocalIdSet = (key: string, set: Set<string>): void => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(Array.from(set).slice(-250)));
    } catch {
      // Ignore storage quota errors
    }
  };

  const completedAttemptsCacheKey = `vqtt_synced_completed_attempts_v1_${user.uid}`;
  const syncedAttemptsSet = loadLocalIdSet(attemptsCacheKey);
  const syncedCompletedAttemptsSet = loadLocalIdSet(completedAttemptsCacheKey);
  const isAlreadySyncedAttempt = syncedAttemptsSet.has(attemptId);

  // Quota optimization: never re-write an already-synced completed attempt (saves 3–15 write units!)
  if (session.status === 'completed' && syncedCompletedAttemptsSet.has(attemptId)) {
    return;
  }

  try {
    // 1. /studentAttempts/{attemptId} (1 doc per completed session — 0 pre-read getDoc!)
    const attemptPayload = {
      id: attemptId,
      userId: user.uid,
      studentName: (user.displayName || 'Học sinh').slice(0, 100),
      mode: session.mode,
      studyMode: session.studyMode ?? 'practice',
      subjectId: sanitizeDocId(session.subjectId, 64),
      targetId: sanitizeDocId(session.targetId),
      targetTitle: session.targetTitle.slice(0, 180) || 'Bài luyện tập',
      questionIds: session.questionIds.map((id) => sanitizeDocId(id)).slice(0, 200),
      wrongQuestionIds: session.wrongQuestionIds.map((id) => sanitizeDocId(id)).slice(0, 200),
      score: Math.max(0, Math.min(1000, Number(session.score.toFixed(2)))),
      maxScore: Math.max(0, Math.min(1000, Number(session.maxScore.toFixed(2)))),
      accuracyPercent: Math.max(0, Math.min(100, Math.round(session.accuracyPercent))),
      elapsedSeconds: Math.max(0, Math.min(86400, Math.round(session.elapsedSeconds))),
      status: session.status,
    };
    const attemptUpdateKeys = [
      'wrongQuestionIds',
      'score',
      'maxScore',
      'accuracyPercent',
      'elapsedSeconds',
      'status',
    ];
    try {
      await upsertWithServerTimestamps(
        SHARED_COLLECTIONS.studentAttempts,
        attemptId,
        attemptPayload,
        attemptUpdateKeys,
        { knownMode: isAlreadySyncedAttempt ? 'update' : 'create' },
      );
    } catch (attemptErr) {
      if (isQuotaExceededError(attemptErr)) throw attemptErr;
      // Rare collision (e.g. session synced on another device) -> safe fallback once
      await upsertWithServerTimestamps(
        SHARED_COLLECTIONS.studentAttempts,
        attemptId,
        attemptPayload,
        attemptUpdateKeys,
      );
    }

    // 2. /studentAnswers/{attemptId}_{questionId}
    // Quota optimization: ONLY upload non-empty essays, word problems, and multi-step/incorrect
    // convenient_calc answers needed by Admin Essay Grading (skips trivial single-blank auto-graded items).
    const essayEntries = Object.entries(session.answers)
      .filter(([qId, ans]) => shouldUploadStudentAnswerForGrading(ans, grades[qId]))
      .slice(0, MAX_STUDENT_ANSWERS_UPLOAD_PER_SESSION);

    for (const [qId, ans] of essayEntries) {
      const safeQId = sanitizeDocId(qId);
      const answerDocId = sanitizeDocId(`${attemptId}_${safeQId}`);
      const g = grades[qId];
      const answerPayload = {
        id: answerDocId,
        attemptId,
        userId: user.uid,
        questionId: safeQId,
        subjectId: sanitizeDocId(session.subjectId, 64),
        answerPayload: serializeUserAnswerToMap(ans),
        autoScore: Math.max(0, Math.min(100, Number((g?.earnedPoints ?? 0).toFixed(2)))),
        maxPoints: Math.max(0, Math.min(100, Number((g?.maxPoints ?? 1).toFixed(2)))),
        status: ans.kind === 'essay' ? 'submitted' : 'auto_graded',
      };
      try {
        await upsertWithServerTimestamps(
          SHARED_COLLECTIONS.studentAnswers,
          answerDocId,
          answerPayload,
          ['answerPayload', 'autoScore', 'status'],
          { knownMode: isAlreadySyncedAttempt ? 'update' : 'create' },
        );
      } catch (ansErr) {
        if (isQuotaExceededError(ansErr)) throw ansErr;
        await upsertWithServerTimestamps(
          SHARED_COLLECTIONS.studentAnswers,
          answerDocId,
          answerPayload,
          ['answerPayload', 'autoScore', 'status'],
        );
      }
    }

    if (!isAlreadySyncedAttempt) {
      syncedAttemptsSet.add(attemptId);
      saveLocalIdSet(attemptsCacheKey, syncedAttemptsSet);
    }
    if (session.status === 'completed') {
      syncedCompletedAttemptsSet.add(attemptId);
      saveLocalIdSet(completedAttemptsCacheKey, syncedCompletedAttemptsSet);
    }

    // 3. /studentProgress/{uid}_{subjectId}
    if (session.status === 'completed') {
      const progressId = sanitizeDocId(`${user.uid}_${session.subjectId}`);
      const syncedProgSet = loadLocalIdSet(progressSubjCacheKey);
      const completedTargetIds = Array.from(
        new Set(allCompletedInSubject.map((s) => sanitizeDocId(s.targetId))),
      ).slice(0, 200);
      const bestPercent = Math.max(
        ...allCompletedInSubject.map((s) => s.accuracyPercent),
        session.accuracyPercent,
      );

      await upsertWithServerTimestamps(
        SHARED_COLLECTIONS.studentProgress,
        progressId,
        {
          id: progressId,
          userId: user.uid,
          subjectId: sanitizeDocId(session.subjectId, 64),
          completedTargetIds,
          bestPercent: Math.max(0, Math.min(100, Math.round(bestPercent))),
          totalAttempts: Math.max(1, allCompletedInSubject.length),
          status: 'active',
        },
        ['completedTargetIds', 'bestPercent', 'totalAttempts'],
        syncedProgSet.has(progressId) ? { knownMode: 'update' } : undefined,
      );
      if (!syncedProgSet.has(progressId)) {
        syncedProgSet.add(progressId);
        saveLocalIdSet(progressSubjCacheKey, syncedProgSet);
      }

      // Write-through patch studentProgress IndexedDB cache so reloads/subject switches cost 0 reads
      const nowIsoForCache = new Date().toISOString();
      void patchCachedValue<StudentProgressRecord[]>(
        `vqtt_student_progress_docs_v1_${sanitizeDocId(user.uid)}`,
        (prev) => {
          const existingIdx = prev.findIndex((p) => p.id === progressId);
          const nextRec: StudentProgressRecord = {
            id: progressId,
            userId: user.uid,
            subjectId: session.subjectId,
            completedTargetIds,
            bestPercent: Math.min(100, Math.max(0, Math.round(bestPercent))),
            totalAttempts: Math.min(10000, Math.max(1, allCompletedInSubject.length)),
            status: 'active',
            createdAtIso: existingIdx >= 0 ? prev[existingIdx].createdAtIso : nowIsoForCache,
            updatedAtIso: nowIsoForCache,
          };
          if (existingIdx >= 0) {
            const copy = [...prev];
            copy[existingIdx] = nextRec;
            return copy;
          }
          return [nextRec, ...prev];
        },
      );

      // 4. /achievements/{uid}_{code} (Unlock milestones — skip already-synced codes via local cache!)
      const achCacheKey = `vqtt_synced_cloud_ach_v1_${user.uid}`;
      let syncedAchSet = new Set<string>();
      if (typeof window !== 'undefined') {
        try {
          const raw = window.localStorage.getItem(achCacheKey);
          if (raw) {
            const arr = JSON.parse(raw);
            if (Array.isArray(arr)) syncedAchSet = new Set(arr.map(String));
          }
        } catch {
          // Ignore
        }
      }

      const milestones: { code: string; title: string; description: string }[] = [];
      if (allCompletedInSubject.length >= 1) {
        milestones.push({
          code: `first_${session.subjectId}`,
          title: 'Khởi hành chinh phục đảo tri thức',
          description: `Hoàn thành bài đầu tiên ở môn ${session.subjectId}.`,
        });
      }
      if (session.accuracyPercent === 100 && session.maxScore > 0) {
        milestones.push({
          code: `perfect_${session.subjectId}`,
          title: 'Điểm tuyệt đối 100%',
          description: `Đạt 100% chính xác ở bài "${session.targetTitle}".`,
        });
      }
      if (session.studyMode === 'mock_exam') {
        milestones.push({
          code: `mock_arena_${session.subjectId}`,
          title: 'Chiến binh Đấu trường thi thử',
          description: `Hoàn thành lượt thi thử tính giờ "${session.targetTitle}".`,
        });
      }

      let achCacheDirty = false;
      for (const m of milestones) {
        const achId = sanitizeDocId(`${user.uid}_${m.code}`);
        if (syncedAchSet.has(achId)) continue;
        const achRef = doc(db, SHARED_COLLECTIONS.achievements, achId);
        // Quota optimization: /achievements is create-only for students -> attempt direct setDoc (0 pre-reads!)
        try {
          await setDoc(achRef, {
            id: achId,
            userId: user.uid,
            subjectId: sanitizeDocId(session.subjectId, 64),
            code: m.code.slice(0, 64),
            title: m.title.slice(0, 160),
            description: m.description.slice(0, 400),
            status: 'unlocked',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          trackFirestoreWrite('progress', 1);
        } catch (achErr) {
          if (isQuotaExceededError(achErr)) throw achErr;
          const code = String((achErr as { code?: unknown })?.code ?? '').toLowerCase();
          const msg = (achErr instanceof Error ? achErr.message : String(achErr)).toLowerCase();
          if (
            !code.includes('already-exists') &&
            !code.includes('permission-denied') &&
            !msg.includes('already exists') &&
            !msg.includes('missing or insufficient permissions')
          ) {
            throw achErr;
          }
        }
        syncedAchSet.add(achId);
        achCacheDirty = true;
        // Write-through patch student achievements IndexedDB cache so 0 re-reads are needed
        const unlockedNowIso = new Date().toISOString();
        void patchCachedValue<AchievementRecord[]>(
          `vqtt_student_achievements_v1_${sanitizeDocId(user.uid)}`,
          (prev) => {
            if (prev.some((item) => item.id === achId)) return prev;
            return [
              {
                id: achId,
                userId: user.uid,
                subjectId: session.subjectId,
                code: m.code.slice(0, 64),
                title: m.title.slice(0, 160),
                description: m.description.slice(0, 400),
                status: 'unlocked',
                createdAtIso: unlockedNowIso,
                updatedAtIso: unlockedNowIso,
              },
              ...prev,
            ];
          },
        );
      }

      if (achCacheDirty && typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(achCacheKey, JSON.stringify(Array.from(syncedAchSet)));
        } catch {
          // Ignore
        }
      }
    }
  } catch (error) {
    if (isQuotaExceededError(error)) {
      console.warn('Firestore daily quota reached; attempt & progress kept locally.');
      return;
    }
    throw error;
  }
}

const STUDENT_ACHIEVEMENTS_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (patched write-through on unlock)
const STUDENT_PROGRESS_DOCS_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours (patched write-through on completion)
const MY_STUDENT_ANSWERS_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours (forceRefresh on manual refresh button)

export function invalidateMyStudentAnswersCache(uid: string): void {
  if (!uid) return;
  deleteCachedEntry(`vqtt_my_student_answers_v1_${sanitizeDocId(uid)}`);
}

export async function fetchStudentAchievements(
  forceRefresh = false,
): Promise<AchievementRecord[]> {
  const user = auth.currentUser;
  if (!user) return [];
  const path = SHARED_COLLECTIONS.achievements;
  const cacheKey = `vqtt_student_achievements_v1_${sanitizeDocId(user.uid)}`;
  try {
    return await fetchWithPersistentCache<AchievementRecord[]>(
      cacheKey,
      async () => {
        const q = query(
          collection(db, path),
          where('userId', '==', user.uid),
          limit(50),
        );
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(q), fromLocalCache: false }
          : await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('progress', Math.max(1, snap.size));
        }
        return snap.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: String(data.id || d.id),
            userId: String(data.userId || user.uid),
            subjectId:
              typeof data.subjectId === 'string' ? (data.subjectId as SubjectId) : undefined,
            code: String(data.code || ''),
            title: String(data.title || ''),
            description: typeof data.description === 'string' ? data.description : undefined,
            status: (data.status as AchievementRecord['status']) || 'unlocked',
            createdAtIso: timestampToIso(data.createdAt),
            updatedAtIso: timestampToIso(data.updatedAt),
          };
        });
      },
      { ttlMs: STUDENT_ACHIEVEMENTS_TTL_MS, forceRefresh },
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchStudentProgressDocs(
  forceRefresh = false,
): Promise<StudentProgressRecord[]> {
  const user = auth.currentUser;
  if (!user) return [];
  const path = SHARED_COLLECTIONS.studentProgress;
  const cacheKey = `vqtt_student_progress_docs_v1_${sanitizeDocId(user.uid)}`;
  try {
    return await fetchWithPersistentCache<StudentProgressRecord[]>(
      cacheKey,
      async () => {
        const q = query(
          collection(db, path),
          where('userId', '==', user.uid),
          limit(20),
        );
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(q), fromLocalCache: false }
          : await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('progress', Math.max(1, snap.size));
        }
        return snap.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: String(data.id || d.id),
            userId: String(data.userId || user.uid),
            subjectId: data.subjectId as SubjectId,
            completedTargetIds: Array.isArray(data.completedTargetIds)
              ? (data.completedTargetIds as string[])
              : [],
            bestPercent: Number(data.bestPercent ?? 0),
            totalAttempts: Number(data.totalAttempts ?? 0),
            status: (data.status as StudentProgressRecord['status']) || 'active',
            createdAtIso: timestampToIso(data.createdAt),
            updatedAtIso: timestampToIso(data.updatedAt),
          };
        });
      },
      { ttlMs: STUDENT_PROGRESS_DOCS_TTL_MS, forceRefresh },
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchMyStudentAnswers(
  uid: string,
  forceRefresh = false,
): Promise<StudentAnswerRecord[]> {
  if (!uid) return [];
  const path = SHARED_COLLECTIONS.studentAnswers;
  const cacheKey = `vqtt_my_student_answers_v1_${sanitizeDocId(uid)}`;
  try {
    return await fetchWithPersistentCache<StudentAnswerRecord[]>(
      cacheKey,
      async () => {
        const q = query(
          collection(db, path),
          where('userId', '==', uid),
          limit(40),
        );
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(q), fromLocalCache: false }
          : await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('progress', Math.max(1, snap.size));
        }
        return snap.docs
          .map((d) => {
            const data = d.data() as Record<string, unknown>;
            return {
              id: String(data.id || d.id),
              attemptId: String(data.attemptId || ''),
              userId: String(data.userId || uid),
              questionId: String(data.questionId || ''),
              subjectId: data.subjectId as SubjectId,
              answerPayload: (data.answerPayload as Record<string, unknown>) || {},
              autoScore: Number(data.autoScore ?? 0),
              maxPoints: Number(data.maxPoints ?? 0),
              teacherEarnedPoints:
                typeof data.teacherEarnedPoints === 'number' ? data.teacherEarnedPoints : undefined,
              teacherFeedback:
                typeof data.teacherFeedback === 'string' ? data.teacherFeedback : undefined,
              gradedBy: typeof data.gradedBy === 'string' ? data.gradedBy : undefined,
              status: (data.status as StudentAnswerRecord['status']) || 'submitted',
              createdAtIso: timestampToIso(data.createdAt),
              updatedAtIso: timestampToIso(data.updatedAt),
            };
          })
          .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
      },
      { ttlMs: MY_STUDENT_ANSWERS_TTL_MS, forceRefresh },
    );
  } catch (error) {
    if (isQuotaExceededError(error)) {
      console.warn('Firestore daily quota reached; skipping studentAnswers fetch.');
      return [];
    }
    console.warn('Unable to load studentAnswers for feedback view:', error);
    return [];
  }
}

