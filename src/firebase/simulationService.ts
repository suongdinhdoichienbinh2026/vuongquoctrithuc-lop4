import {
  collection,
  doc,
  getDoc,
  getDocs,
  getDocsFromServer,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  getDocCacheFirst,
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
import {
  MAX_SIMULATION_HTML_BYTES,
  MathSimulationSemester,
  parseSimulationHtmlText,
} from '../utils/simulationHtmlParser';
import { shouldSkipSubjectByManifest } from '../utils/firestoreQuotaHelpers';
import {
  getCachedContentManifest,
  syncContentManifestPatchToCloud,
} from './sharedDbService';

export type SimulationPublishStatus = 'draft' | 'published' | 'archived';

export interface MathSimulationMeta {
  id: string;
  subjectId: SubjectId;
  title: string;
  lessonNumber: number;
  topicTitle: string;
  semester: MathSimulationSemester;
  description?: string;
  fileName: string;
  fileSizeBytes: number;
  xpReward: number;
  starReward: number;
  order: number;
  status: SimulationPublishStatus;
  linkedLessonId?: string;
  createdAtIso?: string;
  updatedAtIso?: string;
  /** True only for the bundled starter sample before Admin saves it to Firestore */
  isBuiltInSample?: boolean;
  staticAssetUrl?: string;
}

export interface SaveSimulationInput {
  id: string;
  subjectId?: SubjectId;
  title: string;
  lessonNumber: number;
  topicTitle: string;
  semester: MathSimulationSemester;
  description?: string;
  fileName: string;
  fileSizeBytes: number;
  xpReward: number;
  starReward: number;
  order: number;
  status: SimulationPublishStatus;
  linkedLessonId?: string;
  htmlContent?: string;
}

export const BUILTIN_STARTER_SIMULATION_ID = 'sim_toan_bai_3_so_chan_so_le';
export const BUILTIN_STARTER_SIMULATION_URL =
  '/assets/aistudio/mo-phong-bai-3-so-chan-so-le-toan-4_c1bebcc9.html';

export const BUILTIN_SCIENCE_STARTER_ID = 'sim_khoa_hoc_bai_2_su_chuyen_the_cua_nuoc';
export const BUILTIN_SCIENCE_STARTER_URL =
  '/assets/simulations/mo-phong-bai-2-su-chuyen-the-cua-nuoc-khoa-hoc-4.html';

export const BUILTIN_SIMULATIONS: MathSimulationMeta[] = [
  {
    id: BUILTIN_STARTER_SIMULATION_ID,
    subjectId: 'toan',
    title: 'Bài 3. Số chẵn, số lẻ',
    lessonNumber: 3,
    topicTitle: 'Số và phép tính',
    semester: 'hk1',
    description:
      'Ghép các viên ngọc thành từng cặp · Kèm trò chơi tương tác và phiếu học tập in A4.',
    fileName: 'mo-phong-bai-3-so-chan-so-le-toan-4.html',
    fileSizeBytes: 18500,
    xpReward: 15,
    starReward: 1,
    order: 3,
    status: 'published',
    linkedLessonId: 'toan_sgk_b3',
    isBuiltInSample: true,
    staticAssetUrl: BUILTIN_STARTER_SIMULATION_URL,
  },
  {
    id: BUILTIN_SCIENCE_STARTER_ID,
    subjectId: 'khoa_hoc',
    title: 'Bài 2. Sự chuyển thể của nước và vòng tuần hoàn của nước',
    lessonNumber: 2,
    topicTitle: 'Chủ đề Chất',
    semester: 'hk1',
    description:
      'Thí nghiệm đun nóng – làm lạnh nước 3 thể (Rắn, Lỏng, Khí), vòng tuần hoàn nước & phiếu A4.',
    fileName: 'mo-phong-bai-2-su-chuyen-the-cua-nuoc-khoa-hoc-4.html',
    fileSizeBytes: 16800,
    xpReward: 15,
    starReward: 1,
    order: 2,
    status: 'published',
    linkedLessonId: 'kh_sgk_b2',
    isBuiltInSample: true,
    staticAssetUrl: BUILTIN_SCIENCE_STARTER_URL,
  },
];

// Backward-compatible export alias
export const BUILTIN_MATH_SIMULATIONS = BUILTIN_SIMULATIONS;

function extractLessonNumberFromText(text: string): number {
  const match = text.match(/bài\s*0*(\d{1,3})(?!\d)/i);
  if (!match) return 0;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

/**
 * Resolves the matching curriculum lesson for a simulation:
 * 1) Explicit `linkedLessonId` selected by Admin.
 * 2) Automatic match by lesson number (e.g., Bài 2 -> "Bài 2. ..." or id ending with "_b2").
 */
export function resolveLinkedLessonForSimulation(
  sim: Pick<MathSimulationMeta, 'subjectId' | 'linkedLessonId' | 'lessonNumber' | 'title'>,
  lessons: LessonMeta[],
): LessonMeta | null {
  if (lessons.length === 0) return null;

  if (sim.linkedLessonId) {
    const exact = lessons.find((l) => l.id === sim.linkedLessonId);
    if (exact) return exact;
  }

  const targetNum =
    sim.lessonNumber > 0 ? sim.lessonNumber : extractLessonNumberFromText(sim.title);
  if (targetNum <= 0) return null;

  const sameSubjectLessons = lessons.filter((l) => l.subjectId === sim.subjectId);
  const pool = sameSubjectLessons.length > 0 ? sameSubjectLessons : lessons;

  const titleRegex = new RegExp(`(?:^|[^\\p{L}\\d])bài\\s*0*${targetNum}(?!\\d)`, 'iu');
  const byTitle = pool.find((l) => titleRegex.test(l.title));
  if (byTitle) return byTitle;

  const idRegex = new RegExp(`(?:^|[_-])b0*${targetNum}$`, 'i');
  const byId = pool.find((l) => idRegex.test(l.id));
  return byId ?? null;
}

// In-memory body cache so re-opening a simulation uses 0 extra Firestore reads
const simulationBodyCache = new Map<string, string>();

function toIso(ts: unknown): string | undefined {
  if (ts instanceof Timestamp) return ts.toDate().toISOString();
  if (typeof ts === 'string') return ts;
  return undefined;
}

function mapSimulationDoc(docId: string, raw: Record<string, unknown>): MathSimulationMeta {
  const semRaw = raw.semester;
  const semester: MathSimulationSemester =
    semRaw === 'hk1' || semRaw === 'hk2' || semRaw === 'all' ? semRaw : 'hk1';
  const statusRaw = raw.status;
  const status: SimulationPublishStatus =
    statusRaw === 'draft' || statusRaw === 'published' || statusRaw === 'archived'
      ? statusRaw
      : 'published';

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : docId,
    subjectId: (typeof raw.subjectId === 'string' && raw.subjectId
      ? raw.subjectId
      : 'toan') as SubjectId,
    title: typeof raw.title === 'string' ? raw.title : docId,
    lessonNumber: typeof raw.lessonNumber === 'number' ? raw.lessonNumber : 0,
    topicTitle:
      typeof raw.topicTitle === 'string' && raw.topicTitle
        ? raw.topicTitle
        : 'Khám phá Toán học',
    semester,
    description: typeof raw.description === 'string' ? raw.description : undefined,
    fileName: typeof raw.fileName === 'string' ? raw.fileName : `${docId}.html`,
    fileSizeBytes: typeof raw.fileSizeBytes === 'number' ? raw.fileSizeBytes : 1024,
    xpReward: typeof raw.xpReward === 'number' ? raw.xpReward : 15,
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

export function sortSimulations(list: MathSimulationMeta[]): MathSimulationMeta[] {
  return [...list].sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    if (a.lessonNumber !== b.lessonNumber) return a.lessonNumber - b.lessonNumber;
    return a.title.localeCompare(b.title, 'vi');
  });
}

function mergeWithBuiltInSamples(
  cloudItems: MathSimulationMeta[],
  subjectId?: SubjectId,
  includeOnlyPublished = true,
): MathSimulationMeta[] {
  const byId = new Map<string, MathSimulationMeta>();
  for (const item of cloudItems) {
    if (subjectId && item.subjectId !== subjectId) continue;
    if (includeOnlyPublished && item.status !== 'published') continue;
    byId.set(item.id, item);
  }
  for (const starter of BUILTIN_MATH_SIMULATIONS) {
    if (subjectId && starter.subjectId !== subjectId) continue;
    // Show built-in sample only if not yet saved/overridden in Cloud
    if (!byId.has(starter.id)) {
      byId.set(starter.id, starter);
    }
  }
  return sortSimulations(Array.from(byId.values()));
}

const LEGACY_PUBLISHED_SIMS_CACHE_KEY = 'vqtt_cache_published_simulations_v1';
const PUBLISHED_SIMS_CACHE_KEY = 'vqtt_cache_published_simulations_v2';
const LEGACY_PUBLISHED_SIMS_IDB_KEY = 'vqtt_idb_published_simulations_v3';
const LEGACY_ADMIN_SIMS_IDB_KEY = 'vqtt_idb_admin_simulations_v3';
const PUBLISHED_SIMS_IDB_KEY = 'vqtt_idb_published_simulations_v4';
const ADMIN_SIMS_IDB_KEY = 'vqtt_idb_admin_simulations_v4';
const SIM_BODY_IDB_PREFIX = 'vqtt_idb_sim_body_v1_';
const SIMS_CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours (patched write-through on every Admin edit + manual Refresh button)
const SIM_BODY_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days (invalidated immediately when sim.updatedAtIso changes)

let publishedSimsMemCache: { fetchedAtMs: number; items: MathSimulationMeta[] } | null = null;
let inflightPublishedSimsFetch: Promise<MathSimulationMeta[]> | null = null;
const publishedSimsListeners = new Set<{
  subjectId: SubjectId;
  onData: (items: MathSimulationMeta[]) => void;
}>();

let adminSimsCache: { fetchedAtMs: number; items: MathSimulationMeta[] } | null = null;
let inflightAdminSimsFetch: Promise<MathSimulationMeta[]> | null = null;
const adminSimsListeners = new Set<(items: MathSimulationMeta[]) => void>();

function notifyPublishedSimsListeners(cloudPublishedItems: MathSimulationMeta[]): void {
  for (const sub of publishedSimsListeners) {
    try {
      sub.onData(mergeWithBuiltInSamples(cloudPublishedItems, sub.subjectId, true));
    } catch {
      // Ignore subscriber error
    }
  }
}

function notifyAdminSimsListeners(items: MathSimulationMeta[]): void {
  const sorted = sortSimulations(items);
  for (const fn of adminSimsListeners) {
    try {
      fn(sorted);
    } catch {
      // Ignore subscriber error
    }
  }
}

function readPublishedSimsSync(): MathSimulationMeta[] | null {
  if (
    publishedSimsMemCache &&
    Date.now() - publishedSimsMemCache.fetchedAtMs < SIMS_CACHE_TTL_MS
  ) {
    return publishedSimsMemCache.items;
  }
  const env = getCachedEnvelopeSync<MathSimulationMeta[]>(PUBLISHED_SIMS_IDB_KEY, {
    ttlMs: SIMS_CACHE_TTL_MS,
  });
  if (env && Array.isArray(env.data)) {
    publishedSimsMemCache = { fetchedAtMs: env.fetchedAtMs, items: env.data };
    return env.data;
  }
  return null;
}

async function readPublishedSimsAsync(): Promise<MathSimulationMeta[] | null> {
  const syncHit = readPublishedSimsSync();
  if (syncHit !== null) return syncHit;

  const pubEnv = await getCachedEnvelope<MathSimulationMeta[]>(PUBLISHED_SIMS_IDB_KEY, {
    ttlMs: SIMS_CACHE_TTL_MS,
  });
  if (pubEnv && Array.isArray(pubEnv.data)) {
    publishedSimsMemCache = { fetchedAtMs: pubEnv.fetchedAtMs, items: pubEnv.data };
    return pubEnv.data;
  }

  deleteCachedEntry(LEGACY_PUBLISHED_SIMS_IDB_KEY);
  deleteCachedEntry(LEGACY_ADMIN_SIMS_IDB_KEY);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(LEGACY_PUBLISHED_SIMS_CACHE_KEY);
      window.localStorage.removeItem(PUBLISHED_SIMS_CACHE_KEY);
    } catch {
      // Ignore
    }
  }
  return null;
}

function writePublishedSimsCache(items: MathSimulationMeta[]): void {
  const now = Date.now();
  publishedSimsMemCache = { fetchedAtMs: now, items };
  setCachedEnvelopeSync(PUBLISHED_SIMS_IDB_KEY, items, { fetchedAtMs: now });
  notifyPublishedSimsListeners(items);
}

function writeAdminSimsCache(items: MathSimulationMeta[]): void {
  const now = Date.now();
  const sorted = sortSimulations(items);
  adminSimsCache = { fetchedAtMs: now, items: sorted };
  setCachedEnvelopeSync(ADMIN_SIMS_IDB_KEY, sorted, { fetchedAtMs: now });
  const pub = sorted.filter((s) => s.status === 'published');
  writePublishedSimsCache(pub);
  const simSubjects = Array.from(new Set(pub.map((s) => s.subjectId))).sort();
  void syncContentManifestPatchToCloud({ simSubjects });
}

export function invalidatePublishedSimulationsCache(): void {
  publishedSimsMemCache = null;
  inflightPublishedSimsFetch = null;
  deleteCachedEntry(PUBLISHED_SIMS_IDB_KEY);
  deleteCachedEntry(LEGACY_PUBLISHED_SIMS_IDB_KEY);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PUBLISHED_SIMS_CACHE_KEY);
    window.localStorage.removeItem(LEGACY_PUBLISHED_SIMS_CACHE_KEY);
  } catch {
    // Ignore
  }
}

export function invalidateAdminSimulationsCache(): void {
  adminSimsCache = null;
  inflightAdminSimsFetch = null;
  deleteCachedEntry(ADMIN_SIMS_IDB_KEY);
  deleteCachedEntry(LEGACY_ADMIN_SIMS_IDB_KEY);
}

function upsertSimulationInCaches(item: MathSimulationMeta): void {
  if (adminSimsCache) {
    const nextAdmin = sortSimulations([
      ...adminSimsCache.items.filter((s) => s.id !== item.id),
      item,
    ]);
    writeAdminSimsCache(nextAdmin);
    notifyAdminSimsListeners(nextAdmin);
    return;
  }

  const cachedPub = readPublishedSimsSync();
  if (cachedPub) {
    const without = cachedPub.filter((s) => s.id !== item.id);
    const nextPub = item.status === 'published' ? sortSimulations([...without, item]) : without;
    writePublishedSimsCache(nextPub);
  } else {
    invalidatePublishedSimulationsCache();
  }
}

function patchSimulationStatusInCaches(simId: string, status: SimulationPublishStatus): void {
  const nowIso = new Date().toISOString();
  let updatedItem: MathSimulationMeta | null = null;

  if (adminSimsCache) {
    const nextAdmin = adminSimsCache.items.map((s) => {
      if (s.id === simId) {
        updatedItem = { ...s, status, updatedAtIso: nowIso };
        return updatedItem;
      }
      return s;
    });
    writeAdminSimsCache(nextAdmin);
    notifyAdminSimsListeners(nextAdmin);
    return;
  }

  const cachedPub = readPublishedSimsSync();
  if (cachedPub) {
    const without = cachedPub.filter((s) => s.id !== simId);
    const nextPub =
      status === 'published' && updatedItem ? sortSimulations([...without, updatedItem]) : without;
    writePublishedSimsCache(nextPub);
  } else {
    invalidatePublishedSimulationsCache();
  }
}

function removeSimulationFromCaches(simId: string): void {
  simulationBodyCache.delete(simId);
  deleteCachedEntry(`${SIM_BODY_IDB_PREFIX}${simId}`);
  if (adminSimsCache) {
    const nextAdmin = adminSimsCache.items.filter((s) => s.id !== simId);
    writeAdminSimsCache(nextAdmin);
    notifyAdminSimsListeners(nextAdmin);
    return;
  }

  const cachedPub = readPublishedSimsSync();
  if (cachedPub) {
    writePublishedSimsCache(cachedPub.filter((s) => s.id !== simId));
  }
}

async function fetchAllPublishedSimulationsOnce(
  forceServerRefresh = false,
): Promise<MathSimulationMeta[]> {
  if (!forceServerRefresh) {
    const cached = await readPublishedSimsAsync();
    if (cached) return cached;
    if (inflightPublishedSimsFetch) return inflightPublishedSimsFetch;
  }

  const q = query(
    collection(db, 'mathSimulations'),
    where('status', '==', 'published'),
    limit(250),
  );

  const req = (async () => {
    try {
      // 12-hour IndexedDB cache (PUBLISHED_SIMS_IDB_KEY) handles local caching (0 reads within 12h).
      // On cache miss/expiry or explicit manual refresh, fetch fresh published simulations from server.
      let snapshot = forceServerRefresh ? await getDocsFromServer(q) : await getDocs(q);
      let serverConfirmed = !snapshot.metadata.fromCache;
      if (snapshot.empty && snapshot.metadata.fromCache) {
        try {
          snapshot = await getDocsFromServer(q);
          serverConfirmed = true;
        } catch {
          // Keep empty result without caching if genuinely offline
        }
      }
      if (!snapshot.metadata.fromCache || serverConfirmed) {
        trackFirestoreRead('simulations', Math.max(1, snapshot.size));
      }
      const cloudItems = snapshot.docs.map((d) =>
        mapSimulationDoc(d.id, d.data() as Record<string, unknown>),
      );
      if (cloudItems.length > 0 || serverConfirmed) {
        writePublishedSimsCache(cloudItems);
      }
      return cloudItems;
    } catch (err) {
      isQuotaExceededError(err);
      const stale = await getCachedEnvelope<MathSimulationMeta[]>(PUBLISHED_SIMS_IDB_KEY, {
        allowStale: true,
      });
      if (stale && Array.isArray(stale.data)) {
        publishedSimsMemCache = { fetchedAtMs: stale.fetchedAtMs, items: stale.data };
        return stale.data;
      }
      throw err;
    }
  })().finally(() => {
    if (inflightPublishedSimsFetch === req) {
      inflightPublishedSimsFetch = null;
    }
  });

  inflightPublishedSimsFetch = req;
  return req;
}

/**
 * Explicit on-demand server refresh for student simulation library (0 automatic reads).
 * Updates L1 + IndexedDB cache and pushes fresh items to all active subscribers immediately.
 */
export async function refreshPublishedSimulations(
  subjectId: SubjectId,
): Promise<MathSimulationMeta[]> {
  const cloudItems = await fetchAllPublishedSimulationsOnce(true);
  return mergeWithBuiltInSamples(cloudItems, subjectId, true);
}

/**
 * Quota-safe IndexedDB-cached loader for published simulations across all subjects (12-hour TTL + deduplication).
 * Merges bundled starter samples seamlessly if Cloud doesn't already override them.
 */
export function subscribePublishedSimulations(
  subjectId: SubjectId,
  onData: (items: MathSimulationMeta[]) => void,
): () => void {
  let cancelled = false;
  const sub = { subjectId, onData };
  publishedSimsListeners.add(sub);

  const cachedSync = readPublishedSimsSync();
  if (cachedSync) {
    onData(mergeWithBuiltInSamples(cachedSync, subjectId, true));
    return () => {
      cancelled = true;
      publishedSimsListeners.delete(sub);
    };
  }

  // Phase 2 (P2-4): 0-read gating when Content Manifest confirms this subject has 0 Cloud simulations
  const manifest = getCachedContentManifest();
  if (shouldSkipSubjectByManifest(manifest?.simSubjects, subjectId)) {
    onData(mergeWithBuiltInSamples([], subjectId, true));
    return () => {
      cancelled = true;
      publishedSimsListeners.delete(sub);
    };
  }

  void fetchAllPublishedSimulationsOnce(false)
    .then((cloudItems) => {
      if (cancelled) return;
      onData(mergeWithBuiltInSamples(cloudItems, subjectId, true));
    })
    .catch((error) => {
      if (cancelled) return;
      isQuotaExceededError(error);
      console.warn('subscribePublishedSimulations fallback:', error);
      // Graceful fallback to built-in starter sample if network/quota temporarily fails
      onData(mergeWithBuiltInSamples([], subjectId, true));
    });

  return () => {
    cancelled = true;
    publishedSimsListeners.delete(sub);
  };
}

async function fetchAllAdminSimulationsOnce(forceRefresh = false): Promise<MathSimulationMeta[]> {
  if (!forceRefresh) {
    if (adminSimsCache && Date.now() - adminSimsCache.fetchedAtMs < SIMS_CACHE_TTL_MS) {
      return adminSimsCache.items;
    }
    const idbEnv = await getCachedEnvelope<MathSimulationMeta[]>(ADMIN_SIMS_IDB_KEY, {
      ttlMs: SIMS_CACHE_TTL_MS,
    });
    if (idbEnv?.data) {
      adminSimsCache = { fetchedAtMs: idbEnv.fetchedAtMs, items: idbEnv.data };
      return idbEnv.data;
    }
    if (inflightAdminSimsFetch) {
      return inflightAdminSimsFetch;
    }
  }

  const q = query(collection(db, 'mathSimulations'), limit(250));
  const req = (async () => {
    try {
      const snapshot = forceRefresh ? await getDocsFromServer(q) : await getDocs(q);
      if (!snapshot.metadata.fromCache) {
        trackFirestoreRead('simulations', Math.max(1, snapshot.size));
      }
      const sorted = sortSimulations(
        snapshot.docs.map((d) => mapSimulationDoc(d.id, d.data() as Record<string, unknown>)),
      );
      writeAdminSimsCache(sorted);
      notifyAdminSimsListeners(sorted);
      return sorted;
    } catch (err) {
      isQuotaExceededError(err);
      const stale = await getCachedEnvelope<MathSimulationMeta[]>(ADMIN_SIMS_IDB_KEY, {
        allowStale: true,
      });
      if (stale?.data) {
        adminSimsCache = { fetchedAtMs: stale.fetchedAtMs, items: stale.data };
        notifyAdminSimsListeners(stale.data);
        return stale.data;
      }
      throw err;
    }
  })().finally(() => {
    if (inflightAdminSimsFetch === req) {
      inflightAdminSimsFetch = null;
    }
  });

  inflightAdminSimsFetch = req;
  return req;
}

export function refreshAllSimulationsForAdmin(): Promise<MathSimulationMeta[]> {
  return fetchAllAdminSimulationsOnce(true);
}

/**
 * Quota-safe IndexedDB-persisted subscription to all cloud simulations (draft + published + archived) for Admin management.
 * Avoids re-reading the full collection on reload, tab switch, or single-item edit.
 */
export function subscribeAllSimulationsForAdmin(
  onData: (items: MathSimulationMeta[]) => void,
  onError?: (err: unknown) => void,
): () => void {
  let cancelled = false;
  adminSimsListeners.add(onData);

  if (adminSimsCache && Date.now() - adminSimsCache.fetchedAtMs < SIMS_CACHE_TTL_MS) {
    onData(adminSimsCache.items);
    return () => {
      cancelled = true;
      adminSimsListeners.delete(onData);
    };
  }

  void fetchAllAdminSimulationsOnce(false)
    .then((items) => {
      if (!cancelled) onData(items);
    })
    .catch((error) => {
      if (cancelled) return;
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, 'mathSimulations');
      }
    });

  return () => {
    cancelled = true;
    adminSimsListeners.delete(onData);
  };
}

/**
 * Fetches the HTML source of a specific simulation on-demand (L1 memory + 24h IndexedDB persistent cache).
 */
export async function fetchSimulationHtmlBody(sim: MathSimulationMeta): Promise<string> {
  const cached = simulationBodyCache.get(sim.id);
  if (cached) return cached;

  const bodyCacheKey = `${SIM_BODY_IDB_PREFIX}${sim.id}`;
  const idbBody = await getCachedEnvelope<string>(bodyCacheKey, {
    ttlMs: SIM_BODY_TTL_MS,
    expectedVersion: sim.updatedAtIso,
  });
  if (idbBody?.data) {
    simulationBodyCache.set(sim.id, idbBody.data);
    return idbBody.data;
  }

  if (sim.isBuiltInSample && sim.staticAssetUrl) {
    const res = await fetch(sim.staticAssetUrl);
    if (!res.ok) {
      throw new Error('Không tải được bài mô phỏng mẫu.');
    }
    const html = await res.text();
    simulationBodyCache.set(sim.id, html);
    return html;
  }

  try {
    // Check Firestore SDK's local IndexedDB cache first (0 server reads) before hitting network
    const { snap, fromLocalCache } = await getDocCacheFirst(
      doc(db, 'mathSimulationBodies', sim.id),
    );
    if (!fromLocalCache) {
      trackFirestoreRead('simulations', 1, `Tải mã mô phỏng ${sim.title}`);
    }
    if (!snap.exists()) {
      throw new Error('Không tìm thấy nội dung HTML của bài mô phỏng này.');
    }
    const data = snap.data() as Record<string, unknown>;
    const html = typeof data.htmlContent === 'string' ? data.htmlContent : '';
    if (!html) {
      throw new Error('Nội dung bài mô phỏng đang trống.');
    }
    simulationBodyCache.set(sim.id, html);
    setCachedEnvelopeSync(bodyCacheKey, html, { versionKey: sim.updatedAtIso });
    return html;
  } catch (error) {
    // Offline / quota-exceeded fallback: serve stale IndexedDB simulation HTML if available
    const staleBody = await getCachedEnvelope<string>(bodyCacheKey, { allowStale: true });
    if (staleBody?.data) {
      simulationBodyCache.set(sim.id, staleBody.data);
      return staleBody.data;
    }
    handleFirestoreError(error, OperationType.GET, `mathSimulationBodies/${sim.id}`);
  }
}

export function clearSimulationBodyCache(simId?: string): void {
  if (simId) {
    simulationBodyCache.delete(simId);
    deleteCachedEntry(`${SIM_BODY_IDB_PREFIX}${simId}`);
  } else {
    simulationBodyCache.clear();
    deleteCachedEntriesByPrefix(SIM_BODY_IDB_PREFIX);
  }
}

/**
 * Atomically creates or updates a simulation metadata doc and its HTML body doc in one batch.
 */
export async function saveSimulationWithBody(input: SaveSimulationInput): Promise<void> {
  const safeId = input.id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  if (!safeId) {
    throw new Error('Mã bài mô phỏng không hợp lệ.');
  }

  const subjectId = (input.subjectId ?? 'toan').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  const title = input.title.trim().slice(0, 200);
  const topicTitle = (input.topicTitle.trim() || 'Khám phá Toán học').slice(0, 160);
  const fileName = (input.fileName.trim() || `${safeId}.html`).slice(0, 240);
  const lessonNumber = Math.max(0, Math.min(500, Math.round(Number(input.lessonNumber) || 0)));
  const xpReward = Math.max(0, Math.min(100, Math.round(Number(input.xpReward) || 0)));
  const starReward = Math.max(0, Math.min(10, Math.round(Number(input.starReward) || 0)));
  const order = Math.max(0, Math.min(5000, Math.round(Number(input.order) || 0)));
  const description = input.description?.trim().slice(0, 400);
  const linkedLessonId = input.linkedLessonId?.trim().slice(0, 128);

  if (!title) {
    throw new Error('Tên bài mô phỏng không được để trống.');
  }

  if (input.htmlContent !== undefined) {
    const byteSize = new TextEncoder().encode(input.htmlContent).length;
    if (byteSize < 1 || byteSize > MAX_SIMULATION_HTML_BYTES) {
      throw new Error(
        `Dung lượng HTML không hợp lệ (tối đa ${Math.round(MAX_SIMULATION_HTML_BYTES / 1024)} KB).`,
      );
    }
  }

  const metaRef = doc(db, 'mathSimulations', safeId);
  const bodyRef = doc(db, 'mathSimulationBodies', safeId);

  try {
    const existingSnap = await getDoc(metaRef);
    trackFirestoreRead('simulations', 1);
    const exists = existingSnap.exists();
    const existingData = exists ? (existingSnap.data() as Record<string, unknown>) : null;

    if (!exists && !input.htmlContent) {
      throw new Error('Thiếu nội dung file HTML khi tạo mới bài mô phỏng.');
    }

    const batch = writeBatch(db);
    const now = serverTimestamp();

    const metaPayload: Record<string, unknown> = {
      id: safeId,
      subjectId,
      title,
      lessonNumber,
      topicTitle,
      semester: input.semester,
      fileName,
      fileSizeBytes: Math.max(1, Math.min(900000, Math.round(Number(input.fileSizeBytes) || 1024))),
      xpReward,
      starReward,
      order,
      status: input.status,
      createdAt: exists && existingData?.createdAt ? existingData.createdAt : now,
      updatedAt: now,
    };

    if (description) {
      metaPayload.description = description;
    }
    if (linkedLessonId) {
      metaPayload.linkedLessonId = linkedLessonId;
    }

    batch.set(metaRef, metaPayload);

    if (input.htmlContent !== undefined) {
      const existingBodySnap = exists ? await getDoc(bodyRef) : null;
      if (exists) trackFirestoreRead('simulations', 1);
      const existingBodyData =
        existingBodySnap && existingBodySnap.exists()
          ? (existingBodySnap.data() as Record<string, unknown>)
          : null;

      batch.set(bodyRef, {
        id: safeId,
        subjectId,
        htmlContent: input.htmlContent,
        status: input.status,
        createdAt:
          existingBodyData?.createdAt
            ? existingBodyData.createdAt
            : now,
        updatedAt: now,
      });
    } else if (exists) {
      // Sync status & subjectId on the body doc so security rules stay aligned
      batch.update(bodyRef, {
        subjectId,
        status: input.status,
        updatedAt: now,
      });
    }

    await batch.commit();
    trackFirestoreWrite('simulations', 2);

    const nowIso = new Date().toISOString();
    upsertSimulationInCaches({
      id: safeId,
      subjectId: subjectId as SubjectId,
      title,
      lessonNumber,
      topicTitle,
      semester: input.semester,
      description,
      fileName,
      fileSizeBytes: Math.max(1, Math.min(900000, Math.round(Number(input.fileSizeBytes) || 1024))),
      xpReward,
      starReward,
      order,
      status: input.status,
      linkedLessonId,
      createdAtIso: exists ? toIso(existingData?.createdAt) ?? nowIso : nowIso,
      updatedAtIso: nowIso,
    });

    if (input.htmlContent !== undefined) {
      simulationBodyCache.set(safeId, input.htmlContent);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `mathSimulations/${safeId}`,
    );
  }
}

/**
 * Quick status toggle (published <-> draft) syncing both metadata and body doc atomically.
 */
export async function updateSimulationStatus(
  simId: string,
  status: SimulationPublishStatus,
): Promise<void> {
  try {
    const batch = writeBatch(db);
    const now = serverTimestamp();
    batch.update(doc(db, 'mathSimulations', simId), { status, updatedAt: now });
    batch.update(doc(db, 'mathSimulationBodies', simId), { status, updatedAt: now });
    await batch.commit();
    trackFirestoreWrite('simulations', 2);
    patchSimulationStatusInCaches(simId, status);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `mathSimulations/${simId}`);
  }
}

/**
 * Atomically deletes both metadata and HTML body doc for a simulation.
 */
export async function deleteSimulationFromCloud(simId: string): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'mathSimulations', simId));
    batch.delete(doc(db, 'mathSimulationBodies', simId));
    await batch.commit();
    trackFirestoreWrite('simulations', 2);
    removeSimulationFromCaches(simId);
    simulationBodyCache.delete(simId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `mathSimulations/${simId}`);
  }
}

/**
 * Imports the bundled starter sample for Toán học or Khoa học into Firestore so Admin can edit/manage it.
 */
export async function importBuiltInStarterToCloud(
  subjectId: 'toan' | 'khoa_hoc' = 'toan',
): Promise<void> {
  const starter = BUILTIN_SIMULATIONS.find((s) => s.subjectId === subjectId);
  if (!starter || !starter.staticAssetUrl) {
    throw new Error('Không tìm thấy bài mô phỏng mẫu cho môn học này.');
  }

  const res = await fetch(starter.staticAssetUrl);
  if (!res.ok) {
    throw new Error(`Không đọc được file mẫu "${starter.title}".`);
  }
  const html = await res.text();
  const parsed = parseSimulationHtmlText(html, starter.fileName, subjectId);
  if (!parsed.ok) {
    throw new Error(parsed.error);
  }
  await saveSimulationWithBody({
    id: starter.id,
    subjectId,
    title: parsed.data.title,
    lessonNumber: parsed.data.lessonNumber || starter.lessonNumber,
    topicTitle: parsed.data.topicTitle,
    semester: starter.semester,
    description: parsed.data.description,
    fileName: parsed.data.fileName,
    fileSizeBytes: parsed.data.fileSizeBytes,
    xpReward: starter.xpReward,
    starReward: starter.starReward,
    order: starter.order,
    status: 'published',
    linkedLessonId: starter.linkedLessonId,
    htmlContent: parsed.data.htmlContent,
  });
}
