import {
  collection,
  deleteDoc,
  doc,
  DocumentData,
  getDoc,
  getDocs,
  getDocsFromServer,
  limit,
  Query,
  query,
  QueryDocumentSnapshot,
  serverTimestamp,
  setDoc,
  startAfter,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  isQuotaExceededError,
  OperationType,
} from './config';
import { trackFirestoreRead, trackFirestoreWrite } from './quotaMonitor';
import {
  deleteCachedEntriesByPrefix,
  deleteCachedEntry,
  getCachedEnvelope,
  getCachedEnvelopeSync,
  setCachedEnvelopeSync,
} from './persistentCache';
import { LessonMeta, SubjectId } from '../types/curriculum';
import { CrosswordPayload, validateCrosswordPayload } from '../utils/crosswordEngine';
import { validateHeyzineUrl } from '../utils/heyzineUrl';
import { validateYouTubeUrl } from '../utils/youtubeUrl';
import { shouldSkipSubjectByManifest } from '../utils/firestoreQuotaHelpers';
import {
  getCachedContentManifest,
  syncContentManifestPatchToCloud,
} from './sharedDbService';

export type LearningResourceCategory =
  | 'heyzine_lesson'
  | 'heyzine_comic'
  | 'video_lesson'
  | 'crossword';
export type LearningResourceSemester = 'hk1' | 'hk2' | 'all';
export type LearningResourceStatus = 'draft' | 'published' | 'archived';

export interface LearningResourceRecord {
  id: string;
  subjectId: SubjectId;
  category: LearningResourceCategory;
  title: string;
  lessonNumber: number;
  topicTitle: string;
  semester: LearningResourceSemester;
  description?: string;
  /** Validated https://heyzine.com/... URL for heyzine_lesson & heyzine_comic */
  heyzineUrl?: string;
  /** Validated https://www.youtube.com/watch?v=... URL for category === 'video_lesson' */
  youtubeUrl?: string;
  /** Optional video duration in minutes (0..180) for category === 'video_lesson' */
  videoDurationMinutes?: number;
  /** Structured crossword rows & vertical keyword for category === 'crossword' */
  crosswordData?: CrosswordPayload;
  xpReward: number;
  starReward: number;
  order: number;
  status: LearningResourceStatus;
  linkedLessonId?: string;
  createdAtIso?: string;
  updatedAtIso?: string;
  /** True only for bundled starter samples before Admin overrides/saves them to Cloud */
  isBuiltInSample?: boolean;
}

export interface SaveLearningResourceInput {
  id: string;
  subjectId: SubjectId;
  category: LearningResourceCategory;
  title: string;
  lessonNumber: number;
  topicTitle: string;
  semester: LearningResourceSemester;
  description?: string;
  heyzineUrl?: string;
  youtubeUrl?: string;
  videoDurationMinutes?: number;
  crosswordData?: CrosswordPayload;
  xpReward: number;
  starReward: number;
  order: number;
  status: LearningResourceStatus;
  linkedLessonId?: string;
}

export const LEARNING_RESOURCE_CATEGORY_LABELS: Record<LearningResourceCategory, string> = {
  heyzine_lesson: 'Bài học lý thuyết',
  heyzine_comic: 'Truyện tranh kiến thức',
  video_lesson: 'Video bài giảng',
  crossword: 'Game Ô chữ',
};

function toIso(ts: unknown): string | undefined {
  if (ts instanceof Timestamp) return ts.toDate().toISOString();
  if (typeof ts === 'string') return ts;
  return undefined;
}

function parseCrosswordData(raw: unknown): CrosswordPayload | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.rows)) return undefined;
  const rows = obj.rows
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .slice(0, 15)
    .map((item, idx) => ({
      id: typeof item.id === 'string' && item.id ? item.id.slice(0, 40) : `row_${idx + 1}`,
      clue: typeof item.clue === 'string' ? item.clue.slice(0, 260) : '',
      answer: typeof item.answer === 'string' ? item.answer.slice(0, 40) : '',
      keywordIndex: typeof item.keywordIndex === 'number' ? Math.max(0, Math.round(item.keywordIndex)) : 0,
    }))
    .filter((r) => r.clue && r.answer);

  if (rows.length === 0) return undefined;

  return {
    hasVerticalKeyword: Boolean(obj.hasVerticalKeyword),
    verticalKeyword: typeof obj.verticalKeyword === 'string' ? obj.verticalKeyword.slice(0, 40) : undefined,
    keywordHint: typeof obj.keywordHint === 'string' ? obj.keywordHint.slice(0, 240) : undefined,
    strictAccents: Boolean(obj.strictAccents),
    rows,
  };
}

function mapLearningResourceDoc(
  docId: string,
  raw: Record<string, unknown>,
): LearningResourceRecord {
  const catRaw = raw.category;
  const category: LearningResourceCategory =
    catRaw === 'heyzine_lesson' ||
    catRaw === 'heyzine_comic' ||
    catRaw === 'video_lesson' ||
    catRaw === 'crossword'
      ? catRaw
      : 'heyzine_lesson';
  const semRaw = raw.semester;
  const semester: LearningResourceSemester =
    semRaw === 'hk1' || semRaw === 'hk2' || semRaw === 'all' ? semRaw : 'hk1';
  const statusRaw = raw.status;
  const status: LearningResourceStatus =
    statusRaw === 'draft' || statusRaw === 'published' || statusRaw === 'archived'
      ? statusRaw
      : 'published';

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : docId,
    subjectId: (typeof raw.subjectId === 'string' && raw.subjectId
      ? raw.subjectId
      : 'toan') as SubjectId,
    category,
    title: typeof raw.title === 'string' ? raw.title : docId,
    lessonNumber: typeof raw.lessonNumber === 'number' ? raw.lessonNumber : 0,
    topicTitle:
      typeof raw.topicTitle === 'string' && raw.topicTitle
        ? raw.topicTitle
        : 'Bài học bổ trợ',
    semester,
    description: typeof raw.description === 'string' ? raw.description : undefined,
    heyzineUrl: typeof raw.heyzineUrl === 'string' ? raw.heyzineUrl : undefined,
    youtubeUrl: typeof raw.youtubeUrl === 'string' ? raw.youtubeUrl : undefined,
    videoDurationMinutes:
      typeof raw.videoDurationMinutes === 'number' && raw.videoDurationMinutes > 0
        ? raw.videoDurationMinutes
        : undefined,
    crosswordData: parseCrosswordData(raw.crosswordData),
    xpReward: typeof raw.xpReward === 'number' ? raw.xpReward : category === 'crossword' ? 20 : 15,
    starReward: typeof raw.starReward === 'number' ? raw.starReward : 1,
    order: typeof raw.order === 'number' ? raw.order : 0,
    status,
    linkedLessonId:
      typeof raw.linkedLessonId === 'string' && raw.linkedLessonId
        ? raw.linkedLessonId
        : undefined,
    createdAtIso: toIso(raw.createdAt),
    updatedAtIso: toIso(raw.updatedAt),
  };
}

export function sortLearningResources(list: LearningResourceRecord[]): LearningResourceRecord[] {
  return [...list].sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    if (a.lessonNumber !== b.lessonNumber) return a.lessonNumber - b.lessonNumber;
    return a.title.localeCompare(b.title, 'vi');
  });
}

function filterResourcesForSubject(
  cloudItems: LearningResourceRecord[],
  subjectId?: SubjectId,
  includeOnlyPublished = true,
): LearningResourceRecord[] {
  const byId = new Map<string, LearningResourceRecord>();
  for (const item of cloudItems) {
    if (subjectId && item.subjectId !== subjectId) continue;
    if (includeOnlyPublished && item.status !== 'published') continue;
    byId.set(item.id, item);
  }
  return sortLearningResources(Array.from(byId.values()));
}

function extractLessonNumberFromText(text: string): number {
  const match = text.match(/bài\s*0*(\d{1,3})(?!\d)/i);
  if (!match) return 0;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

/**
 * Resolves the matching curriculum SGK lesson for a learning resource.
 */
export function resolveLinkedLessonForResource(
  res: Pick<LearningResourceRecord, 'subjectId' | 'linkedLessonId' | 'lessonNumber' | 'title'>,
  lessons: LessonMeta[],
): LessonMeta | null {
  if (lessons.length === 0) return null;

  if (res.linkedLessonId) {
    const exact = lessons.find((l) => l.id === res.linkedLessonId);
    if (exact) return exact;
  }

  const targetNum =
    res.lessonNumber > 0 ? res.lessonNumber : extractLessonNumberFromText(res.title);
  if (targetNum <= 0) return null;

  const sameSubjectLessons = lessons.filter((l) => l.subjectId === res.subjectId);
  const pool = sameSubjectLessons.length > 0 ? sameSubjectLessons : lessons;

  const titleRegex = new RegExp(`(?:^|[^\\p{L}\\d])bài\\s*0*${targetNum}(?!\\d)`, 'iu');
  const byTitle = pool.find((l) => titleRegex.test(l.title));
  if (byTitle) return byTitle;

  const idRegex = new RegExp(`(?:^|[_-])b0*${targetNum}$`, 'i');
  return pool.find((l) => idRegex.test(l.id)) ?? null;
}

// Per-subject 24-hour IndexedDB cache (v4) to prevent cross-subject limit truncation
// and cut student Firestore reads by 60-80% (only fetching subjects the student actually opens).
const LEGACY_PUBLISHED_RESOURCES_CACHE_KEY = 'vqtt_cache_published_learning_resources_v1';
const PUBLISHED_RESOURCES_CACHE_KEY = 'vqtt_cache_published_learning_resources_v2';
const LEGACY_PUBLISHED_RESOURCES_IDB_KEY_V3 = 'vqtt_idb_published_learning_resources_v3';
const LEGACY_ADMIN_RESOURCES_IDB_KEY_V3 = 'vqtt_idb_admin_learning_resources_v3';

const PUBLISHED_RESOURCES_IDB_PREFIX = 'vqtt_idb_published_learning_resources_v4_';
const ADMIN_RESOURCES_IDB_KEY = 'vqtt_idb_admin_learning_resources_v4';
const RESOURCES_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (patched write-through on every Admin edit)

const PUBLISHED_PAGE_SIZE = 200;
const PUBLISHED_SUBJECT_MAX_DOCS = 500;
const ADMIN_PAGE_SIZE = 300;
const ADMIN_MAX_DOCS = 1500;

const publishedResourcesMemCache = new Map<
  SubjectId,
  { fetchedAtMs: number; items: LearningResourceRecord[] }
>();
const inflightPublishedFetchBySubject = new Map<SubjectId, Promise<LearningResourceRecord[]>>();
const publishedResourcesListeners = new Set<{
  subjectId: SubjectId;
  onData: (items: LearningResourceRecord[]) => void;
}>();

let adminResourcesCache: { fetchedAtMs: number; items: LearningResourceRecord[] } | null = null;
let inflightAdminResourcesFetch: Promise<LearningResourceRecord[]> | null = null;
const adminResourcesListeners = new Set<(items: LearningResourceRecord[]) => void>();
let legacyV3Cleaned = false;

function getPublishedSubjectIdbKey(subjectId: SubjectId): string {
  return `${PUBLISHED_RESOURCES_IDB_PREFIX}${subjectId}`;
}

function cleanupLegacyResourceCachesOnce(): void {
  if (legacyV3Cleaned) return;
  legacyV3Cleaned = true;
  deleteCachedEntry(LEGACY_PUBLISHED_RESOURCES_IDB_KEY_V3);
  deleteCachedEntry(LEGACY_ADMIN_RESOURCES_IDB_KEY_V3);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(LEGACY_PUBLISHED_RESOURCES_CACHE_KEY);
      window.localStorage.removeItem(PUBLISHED_RESOURCES_CACHE_KEY);
    } catch {
      // Ignore
    }
  }
}

function notifyPublishedResourcesListeners(
  subjectId: SubjectId,
  items: LearningResourceRecord[],
): void {
  const filtered = filterResourcesForSubject(items, subjectId, true);
  for (const sub of publishedResourcesListeners) {
    if (sub.subjectId !== subjectId) continue;
    try {
      sub.onData(filtered);
    } catch {
      // Ignore subscriber error
    }
  }
}

function notifyAdminResourcesListeners(items: LearningResourceRecord[]): void {
  const sorted = sortLearningResources(items);
  for (const fn of adminResourcesListeners) {
    try {
      fn(sorted);
    } catch {
      // Ignore subscriber error
    }
  }
}

function readPublishedResourcesSync(subjectId: SubjectId): LearningResourceRecord[] | null {
  const mem = publishedResourcesMemCache.get(subjectId);
  if (mem && Date.now() - mem.fetchedAtMs < RESOURCES_CACHE_TTL_MS) {
    return mem.items;
  }
  const env = getCachedEnvelopeSync<LearningResourceRecord[]>(
    getPublishedSubjectIdbKey(subjectId),
    { ttlMs: RESOURCES_CACHE_TTL_MS },
  );
  if (env && Array.isArray(env.data)) {
    publishedResourcesMemCache.set(subjectId, { fetchedAtMs: env.fetchedAtMs, items: env.data });
    return env.data;
  }
  return null;
}

async function readPublishedResourcesAsync(
  subjectId: SubjectId,
): Promise<LearningResourceRecord[] | null> {
  const syncHit = readPublishedResourcesSync(subjectId);
  if (syncHit !== null) return syncHit;

  cleanupLegacyResourceCachesOnce();

  // Check IndexedDB published cache for this subject
  const pubEnv = await getCachedEnvelope<LearningResourceRecord[]>(
    getPublishedSubjectIdbKey(subjectId),
    { ttlMs: RESOURCES_CACHE_TTL_MS },
  );
  if (pubEnv && Array.isArray(pubEnv.data)) {
    publishedResourcesMemCache.set(subjectId, {
      fetchedAtMs: pubEnv.fetchedAtMs,
      items: pubEnv.data,
    });
    return pubEnv.data;
  }

  return null;
}

function writePublishedResourcesCache(
  subjectId: SubjectId,
  items: LearningResourceRecord[],
): void {
  const now = Date.now();
  const sorted = filterResourcesForSubject(items, subjectId, true);
  publishedResourcesMemCache.set(subjectId, { fetchedAtMs: now, items: sorted });
  setCachedEnvelopeSync(getPublishedSubjectIdbKey(subjectId), sorted, { fetchedAtMs: now });
  notifyPublishedResourcesListeners(subjectId, sorted);
}

function writeAdminResourcesCache(items: LearningResourceRecord[]): void {
  const now = Date.now();
  const sorted = sortLearningResources(items);
  adminResourcesCache = { fetchedAtMs: now, items: sorted };
  setCachedEnvelopeSync(ADMIN_RESOURCES_IDB_KEY, sorted, { fetchedAtMs: now });

  // Cross-populate per-subject published caches simultaneously so student/catalog views need 0 extra reads
  const published = sorted.filter((r) => r.status === 'published');
  const bySubject = new Map<SubjectId, LearningResourceRecord[]>();
  for (const item of published) {
    const arr = bySubject.get(item.subjectId) ?? [];
    arr.push(item);
    bySubject.set(item.subjectId, arr);
  }

  // Include any previously cached or currently subscribed subjects so emptied subjects update to []
  const affectedSubjects = new Set<SubjectId>(bySubject.keys());
  for (const subj of publishedResourcesMemCache.keys()) {
    affectedSubjects.add(subj);
  }
  for (const sub of publishedResourcesListeners) {
    affectedSubjects.add(sub.subjectId);
  }
  for (const subj of affectedSubjects) {
    writePublishedResourcesCache(subj, bySubject.get(subj) ?? []);
  }

  const resourceSubjects = Array.from(new Set(published.map((r) => r.subjectId))).sort();
  void syncContentManifestPatchToCloud({ resourceSubjects });
}

export function invalidatePublishedLearningResourcesCache(): void {
  publishedResourcesMemCache.clear();
  inflightPublishedFetchBySubject.clear();
  deleteCachedEntriesByPrefix(PUBLISHED_RESOURCES_IDB_PREFIX);
  deleteCachedEntry(LEGACY_PUBLISHED_RESOURCES_IDB_KEY_V3);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PUBLISHED_RESOURCES_CACHE_KEY);
    window.localStorage.removeItem(LEGACY_PUBLISHED_RESOURCES_CACHE_KEY);
  } catch {
    // Ignore
  }
}

export function invalidateAdminLearningResourcesCache(): void {
  adminResourcesCache = null;
  inflightAdminResourcesFetch = null;
  deleteCachedEntry(ADMIN_RESOURCES_IDB_KEY);
  deleteCachedEntry(LEGACY_ADMIN_RESOURCES_IDB_KEY_V3);
}

function upsertResourceInCaches(item: LearningResourceRecord): void {
  if (adminResourcesCache) {
    const nextAdmin = sortLearningResources([
      ...adminResourcesCache.items.filter((r) => r.id !== item.id),
      item,
    ]);
    writeAdminResourcesCache(nextAdmin);
    notifyAdminResourcesListeners(nextAdmin);
    return;
  }

  // Remove from any other subject cache in case subjectId changed
  for (const [subj, entry] of publishedResourcesMemCache.entries()) {
    if (subj !== item.subjectId && entry.items.some((r) => r.id === item.id)) {
      writePublishedResourcesCache(
        subj,
        entry.items.filter((r) => r.id !== item.id),
      );
    }
  }

  const cachedPub = readPublishedResourcesSync(item.subjectId);
  if (cachedPub) {
    const without = cachedPub.filter((r) => r.id !== item.id);
    const nextPub =
      item.status === 'published' ? sortLearningResources([...without, item]) : without;
    writePublishedResourcesCache(item.subjectId, nextPub);
  } else {
    deleteCachedEntry(getPublishedSubjectIdbKey(item.subjectId));
  }
}

function patchResourceStatusInCaches(resourceId: string, status: LearningResourceStatus): void {
  const nowIso = new Date().toISOString();

  if (adminResourcesCache) {
    const nextAdmin = adminResourcesCache.items.map((r) =>
      r.id === resourceId ? { ...r, status, updatedAtIso: nowIso } : r,
    );
    writeAdminResourcesCache(nextAdmin);
    notifyAdminResourcesListeners(nextAdmin);
    return;
  }

  let updatedAny = false;
  for (const [subj, entry] of publishedResourcesMemCache.entries()) {
    const found = entry.items.find((r) => r.id === resourceId);
    if (!found) continue;
    updatedAny = true;
    const without = entry.items.filter((r) => r.id !== resourceId);
    const nextPub =
      status === 'published'
        ? sortLearningResources([...without, { ...found, status, updatedAtIso: nowIso }])
        : without;
    writePublishedResourcesCache(subj, nextPub);
  }

  if (!updatedAny) {
    invalidatePublishedLearningResourcesCache();
  }
}

function removeResourceFromCaches(resourceId: string): void {
  if (adminResourcesCache) {
    const nextAdmin = adminResourcesCache.items.filter((r) => r.id !== resourceId);
    writeAdminResourcesCache(nextAdmin);
    notifyAdminResourcesListeners(nextAdmin);
    return;
  }

  for (const [subj, entry] of publishedResourcesMemCache.entries()) {
    if (entry.items.some((r) => r.id === resourceId)) {
      writePublishedResourcesCache(
        subj,
        entry.items.filter((r) => r.id !== resourceId),
      );
    }
  }
}

async function fetchPublishedResourcesForSubjectOnce(
  subjectId: SubjectId,
  forceServerRefresh = false,
): Promise<LearningResourceRecord[]> {
  if (!forceServerRefresh) {
    const cached = await readPublishedResourcesAsync(subjectId);
    if (cached) return cached;
    const inflight = inflightPublishedFetchBySubject.get(subjectId);
    if (inflight) return inflight;
  }

  const req = (async () => {
    try {
      const collected: LearningResourceRecord[] = [];
      let cursor: QueryDocumentSnapshot<DocumentData> | null = null;
      let totalServerReads = 0;
      let serverConfirmed = false;

      while (collected.length < PUBLISHED_SUBJECT_MAX_DOCS) {
        const remaining = PUBLISHED_SUBJECT_MAX_DOCS - collected.length;
        const batchLimit = Math.min(PUBLISHED_PAGE_SIZE, remaining);
        const q: Query<DocumentData> = cursor
          ? query(
              collection(db, 'learningResources'),
              where('subjectId', '==', subjectId),
              where('status', '==', 'published'),
              startAfter(cursor),
              limit(batchLimit),
            )
          : query(
              collection(db, 'learningResources'),
              where('subjectId', '==', subjectId),
              where('status', '==', 'published'),
              limit(batchLimit),
            );

        // 24-hour per-subject IndexedDB cache handles 0-read local serving.
        // On cache miss/expiry or explicit refresh, query Firestore directly (never partial SDK cache).
        let snapshot = forceServerRefresh ? await getDocsFromServer(q) : await getDocs(q);
        let pageConfirmed = !snapshot.metadata.fromCache;
        if (!cursor && snapshot.empty && snapshot.metadata.fromCache) {
          try {
            snapshot = await getDocsFromServer(q);
            pageConfirmed = true;
          } catch {
            // Keep empty result without caching if genuinely offline
          }
        }
        if (pageConfirmed) {
          serverConfirmed = true;
          totalServerReads += Math.max(1, snapshot.size);
        }
        for (const d of snapshot.docs) {
          collected.push(mapLearningResourceDoc(d.id, d.data() as Record<string, unknown>));
        }
        if (snapshot.docs.length < batchLimit) break;
        cursor = snapshot.docs[snapshot.docs.length - 1];
      }

      if (totalServerReads > 0) {
        trackFirestoreRead('learning_resources', totalServerReads);
      }

      const sorted = filterResourcesForSubject(collected, subjectId, true);
      if (sorted.length > 0 || serverConfirmed) {
        writePublishedResourcesCache(subjectId, sorted);
      }
      return sorted;
    } catch (err) {
      isQuotaExceededError(err);
      const stale = await getCachedEnvelope<LearningResourceRecord[]>(
        getPublishedSubjectIdbKey(subjectId),
        { allowStale: true },
      );
      if (stale && Array.isArray(stale.data)) {
        publishedResourcesMemCache.set(subjectId, {
          fetchedAtMs: stale.fetchedAtMs,
          items: stale.data,
        });
        return stale.data;
      }
      throw err;
    }
  })().finally(() => {
    if (inflightPublishedFetchBySubject.get(subjectId) === req) {
      inflightPublishedFetchBySubject.delete(subjectId);
    }
  });

  inflightPublishedFetchBySubject.set(subjectId, req);
  return req;
}

/**
 * Explicit on-demand server refresh for a subject's student learning resource library (0 automatic reads).
 */
export async function refreshPublishedLearningResources(
  subjectId: SubjectId,
): Promise<LearningResourceRecord[]> {
  return fetchPublishedResourcesForSubjectOnce(subjectId, true);
}

/**
 * Quota-safe per-subject IndexedDB-cached loader for published learning resources
 * (Theory lessons, Videos, Comics & Crosswords — 24h TTL, 0 cross-subject truncation).
 */
export function subscribePublishedLearningResources(
  subjectId: SubjectId,
  onData: (items: LearningResourceRecord[]) => void,
): () => void {
  let cancelled = false;
  const sub = { subjectId, onData };
  publishedResourcesListeners.add(sub);

  const cachedSync = readPublishedResourcesSync(subjectId);
  if (cachedSync) {
    onData(filterResourcesForSubject(cachedSync, subjectId, true));
    return () => {
      cancelled = true;
      publishedResourcesListeners.delete(sub);
    };
  }

  // Phase 2 (P2-4): 0-read gating when Content Manifest confirms this subject has 0 Cloud resources
  const manifest = getCachedContentManifest();
  if (shouldSkipSubjectByManifest(manifest?.resourceSubjects, subjectId)) {
    onData([]);
    return () => {
      cancelled = true;
      publishedResourcesListeners.delete(sub);
    };
  }

  void fetchPublishedResourcesForSubjectOnce(subjectId, false)
    .then((cloudItems) => {
      if (cancelled) return;
      onData(filterResourcesForSubject(cloudItems, subjectId, true));
    })
    .catch((error) => {
      if (cancelled) return;
      isQuotaExceededError(error);
      console.warn('subscribePublishedLearningResources fallback:', error);
      onData([]);
    });

  return () => {
    cancelled = true;
    publishedResourcesListeners.delete(sub);
  };
}

async function fetchAllAdminResourcesOnce(forceRefresh = false): Promise<LearningResourceRecord[]> {
  cleanupLegacyResourceCachesOnce();

  if (!forceRefresh) {
    if (
      adminResourcesCache &&
      Date.now() - adminResourcesCache.fetchedAtMs < RESOURCES_CACHE_TTL_MS
    ) {
      return adminResourcesCache.items;
    }
    const idbEnv = await getCachedEnvelope<LearningResourceRecord[]>(ADMIN_RESOURCES_IDB_KEY, {
      ttlMs: RESOURCES_CACHE_TTL_MS,
    });
    if (idbEnv?.data) {
      adminResourcesCache = { fetchedAtMs: idbEnv.fetchedAtMs, items: idbEnv.data };
      return idbEnv.data;
    }
    if (inflightAdminResourcesFetch) {
      return inflightAdminResourcesFetch;
    }
  }

  const req = (async () => {
    try {
      const collected: LearningResourceRecord[] = [];
      let cursor: QueryDocumentSnapshot<DocumentData> | null = null;
      let totalServerReads = 0;

      while (collected.length < ADMIN_MAX_DOCS) {
        const remaining = ADMIN_MAX_DOCS - collected.length;
        const batchLimit = Math.min(ADMIN_PAGE_SIZE, remaining);
        const q: Query<DocumentData> = cursor
          ? query(collection(db, 'learningResources'), startAfter(cursor), limit(batchLimit))
          : query(collection(db, 'learningResources'), limit(batchLimit));

        const snapshot = forceRefresh ? await getDocsFromServer(q) : await getDocs(q);
        if (!snapshot.metadata.fromCache) {
          totalServerReads += Math.max(1, snapshot.size);
        }
        for (const d of snapshot.docs) {
          collected.push(mapLearningResourceDoc(d.id, d.data() as Record<string, unknown>));
        }
        if (snapshot.docs.length < batchLimit) break;
        cursor = snapshot.docs[snapshot.docs.length - 1];
      }

      if (totalServerReads > 0) {
        trackFirestoreRead('learning_resources', totalServerReads);
      }

      const sorted = sortLearningResources(collected);
      writeAdminResourcesCache(sorted);
      notifyAdminResourcesListeners(sorted);
      return sorted;
    } catch (err) {
      isQuotaExceededError(err);
      const stale = await getCachedEnvelope<LearningResourceRecord[]>(ADMIN_RESOURCES_IDB_KEY, {
        allowStale: true,
      });
      if (stale?.data) {
        adminResourcesCache = { fetchedAtMs: stale.fetchedAtMs, items: stale.data };
        notifyAdminResourcesListeners(stale.data);
        return stale.data;
      }
      throw err;
    }
  })().finally(() => {
    if (inflightAdminResourcesFetch === req) {
      inflightAdminResourcesFetch = null;
    }
  });

  inflightAdminResourcesFetch = req;
  return req;
}

export function refreshAllLearningResourcesForAdmin(): Promise<LearningResourceRecord[]> {
  return fetchAllAdminResourcesOnce(true);
}

/**
 * Quota-safe IndexedDB-persisted subscription for Admin CMS management (all statuses across all subjects).
 * Survives reloads (24h TTL), patches in-place on edits, and cross-populates per-subject student caches.
 */
export function subscribeAllLearningResourcesForAdmin(
  onData: (items: LearningResourceRecord[]) => void,
  onError?: (err: unknown) => void,
): () => void {
  let cancelled = false;
  adminResourcesListeners.add(onData);

  if (
    adminResourcesCache &&
    Date.now() - adminResourcesCache.fetchedAtMs < RESOURCES_CACHE_TTL_MS
  ) {
    onData(adminResourcesCache.items);
    return () => {
      cancelled = true;
      adminResourcesListeners.delete(onData);
    };
  }

  void fetchAllAdminResourcesOnce(false)
    .then((items) => {
      if (!cancelled) onData(items);
    })
    .catch((error) => {
      if (cancelled) return;
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, 'learningResources');
      }
    });

  return () => {
    cancelled = true;
    adminResourcesListeners.delete(onData);
  };
}

/**
 * Generates a clean Firestore-safe ID from a Vietnamese title.
 */
export function slugifyLearningResourceId(
  subjectId: SubjectId,
  category: LearningResourceCategory,
  title: string,
): string {
  const prefix =
    category === 'crossword'
      ? `cw_${subjectId}`
      : category === 'video_lesson'
        ? `vid_${subjectId}`
        : category === 'heyzine_comic'
          ? `comic_${subjectId}`
          : `hz_${subjectId}`;
  const ascii = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 56);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${prefix}_${ascii || 'item'}_${suffix}`.slice(0, 120);
}

/**
 * Creates or updates a LearningResourceRecord in Firestore with strict schema & URL sanitization.
 */
export async function saveLearningResourceToCloud(
  input: SaveLearningResourceInput,
): Promise<void> {
  const safeId = input.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  if (!safeId) {
    throw new Error('Mã học liệu không hợp lệ.');
  }

  const subjectId = input.subjectId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  const title = input.title.trim().slice(0, 200);
  if (!title) {
    throw new Error('Tên bài học / video / ô chữ không được để trống.');
  }
  const topicTitle = (input.topicTitle.trim() || 'Bài học bổ trợ').slice(0, 160);
  const lessonNumber = Math.max(0, Math.min(500, Math.round(Number(input.lessonNumber) || 0)));
  const xpReward = Math.max(0, Math.min(100, Math.round(Number(input.xpReward) || 0)));
  const starReward = Math.max(0, Math.min(10, Math.round(Number(input.starReward) || 0)));
  const order = Math.max(0, Math.min(5000, Math.round(Number(input.order) || 0)));
  const description = input.description?.trim().slice(0, 400);
  const linkedLessonId = input.linkedLessonId?.trim().slice(0, 128);

  let validatedHeyzineUrl: string | undefined;
  let validatedYoutubeUrl: string | undefined;
  let validatedVideoDurationMinutes: number | undefined;
  let sanitizedCrossword: Record<string, unknown> | undefined;

  if (input.category === 'heyzine_lesson' || input.category === 'heyzine_comic') {
    const urlCheck = validateHeyzineUrl(input.heyzineUrl ?? '');
    if (!urlCheck.ok) {
      throw new Error(urlCheck.error ?? 'Link Heyzine không hợp lệ.');
    }
    validatedHeyzineUrl = urlCheck.url;
  } else if (input.category === 'video_lesson') {
    const ytCheck = validateYouTubeUrl(input.youtubeUrl ?? '');
    if (!ytCheck.ok || !ytCheck.url) {
      throw new Error(ytCheck.error ?? 'Link YouTube không hợp lệ.');
    }
    validatedYoutubeUrl = ytCheck.url;
    const rawDuration = Number(input.videoDurationMinutes);
    if (Number.isFinite(rawDuration) && rawDuration > 0) {
      validatedVideoDurationMinutes = Math.max(1, Math.min(180, Math.round(rawDuration)));
    }
  } else if (input.category === 'crossword') {
    if (!input.crosswordData) {
      throw new Error('Thiếu dữ liệu hàng ngang cho Game Ô chữ.');
    }
    const cwCheck = validateCrosswordPayload(input.crosswordData);
    if (!cwCheck.ok) {
      throw new Error(cwCheck.error ?? 'Dữ liệu Game Ô chữ chưa hợp lệ.');
    }
    sanitizedCrossword = {
      hasVerticalKeyword: Boolean(input.crosswordData.hasVerticalKeyword),
      strictAccents: Boolean(input.crosswordData.strictAccents),
      rows: input.crosswordData.rows.slice(0, 15).map((r, idx) => ({
        id: (r.id || `row_${idx + 1}`).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40),
        clue: r.clue.trim().slice(0, 260),
        answer: r.answer.trim().toUpperCase().slice(0, 40),
        keywordIndex: Math.max(0, Math.min(25, Math.round(Number(r.keywordIndex) || 0))),
      })),
    };
    if (input.crosswordData.verticalKeyword?.trim()) {
      sanitizedCrossword.verticalKeyword = input.crosswordData.verticalKeyword
        .trim()
        .toUpperCase()
        .slice(0, 40);
    }
    if (input.crosswordData.keywordHint?.trim()) {
      sanitizedCrossword.keywordHint = input.crosswordData.keywordHint.trim().slice(0, 240);
    }
  }

  const ref = doc(db, 'learningResources', safeId);

  try {
    const existingSnap = await getDoc(ref);
    trackFirestoreRead('learning_resources', 1);
    const exists = existingSnap.exists();
    const existingData = exists ? (existingSnap.data() as Record<string, unknown>) : null;
    const now = serverTimestamp();

    const payload: Record<string, unknown> = {
      id: safeId,
      subjectId,
      category: input.category,
      title,
      lessonNumber,
      topicTitle,
      semester: input.semester,
      xpReward,
      starReward,
      order,
      status: input.status,
      createdAt: exists && existingData?.createdAt ? existingData.createdAt : now,
      updatedAt: now,
    };

    if (description) payload.description = description;
    if (linkedLessonId) payload.linkedLessonId = linkedLessonId;
    if (validatedHeyzineUrl) payload.heyzineUrl = validatedHeyzineUrl;
    if (validatedYoutubeUrl) payload.youtubeUrl = validatedYoutubeUrl;
    if (validatedVideoDurationMinutes !== undefined) {
      payload.videoDurationMinutes = validatedVideoDurationMinutes;
    }
    if (sanitizedCrossword) payload.crosswordData = sanitizedCrossword;

    await setDoc(ref, payload);
    trackFirestoreWrite('learning_resources', 1);

    const nowIso = new Date().toISOString();
    upsertResourceInCaches(
      mapLearningResourceDoc(safeId, {
        ...payload,
        createdAt: exists && existingData?.createdAt ? existingData.createdAt : nowIso,
        updatedAt: nowIso,
      }),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `learningResources/${safeId}`);
  }
}

export async function updateLearningResourceStatus(
  resourceId: string,
  status: LearningResourceStatus,
): Promise<void> {
  try {
    await updateDoc(doc(db, 'learningResources', resourceId), {
      status,
      updatedAt: serverTimestamp(),
    });
    trackFirestoreWrite('learning_resources', 1);
    patchResourceStatusInCaches(resourceId, status);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `learningResources/${resourceId}`);
  }
}

export async function deleteLearningResourceFromCloud(resourceId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'learningResources', resourceId));
    trackFirestoreWrite('learning_resources', 1);
    removeResourceFromCaches(resourceId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `learningResources/${resourceId}`);
  }
}
