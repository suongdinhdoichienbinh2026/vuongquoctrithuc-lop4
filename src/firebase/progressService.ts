import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  getDocsCacheFirst,
  handleFirestoreError,
  isQuotaExceededError,
  OperationType,
} from './config';
import { trackFirestoreRead, trackFirestoreWrite } from './quotaMonitor';
import {
  deleteCachedEntry,
  fetchWithPersistentCache,
  getCachedEnvelope,
  patchCachedValue,
  setCachedEnvelopeSync,
} from './persistentCache';
import { SavedSession, SubjectId } from '../types/curriculum';

const LOCAL_SESSIONS_KEY = 'vqtt_sessions_v1';
const LOCAL_SOUND_KEY = 'vqtt_sound_enabled_v1';
const LOCAL_MOCK_TIMER_KEY = 'vqtt_mock_exam_timers_v1';
const CLOUD_SESSIONS_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (patched write-through on every save/delete)
const SYNC_META_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

interface PersistedProgressSyncMeta {
  knownIds: string[];
  sigs: Record<string, string>;
}

const knownCloudSessionIdsByUid = new Map<string, Set<string>>();
const lastSyncedSessionSigByKey = new Map<string, string>();
const lastSyncedMasterySigByKey = new Map<string, string>();
const hydratedSyncMetaUids = new Set<string>();

function buildSessionSyncSignature(session: SavedSession, wrongIds: string[]): string {
  return [
    session.status,
    session.currentIndex,
    Object.keys(session.answers).length,
    session.score.toFixed(2),
    Math.round(session.accuracyPercent),
    wrongIds.length,
    wrongIds.slice(0, 12).join(','),
  ].join('|');
}

function getCloudSessionsCacheKey(uid: string): string {
  return `vqtt_cloud_sessions_v1_${sanitizeId(uid)}`;
}

function getSyncMetaCacheKey(uid: string): string {
  return `vqtt_progress_sync_meta_v1_${sanitizeId(uid)}`;
}

async function hydrateSyncMetaFromIndexedDb(uid: string): Promise<void> {
  if (hydratedSyncMetaUids.has(uid)) return;
  hydratedSyncMetaUids.add(uid);
  const env = await getCachedEnvelope<PersistedProgressSyncMeta>(getSyncMetaCacheKey(uid), {
    ttlMs: SYNC_META_TTL_MS,
  });
  if (!env?.data) return;
  const known = knownCloudSessionIdsByUid.get(uid) ?? new Set<string>();
  for (const id of env.data.knownIds ?? []) {
    if (typeof id === 'string' && id) known.add(id);
  }
  knownCloudSessionIdsByUid.set(uid, known);
  for (const [k, v] of Object.entries(env.data.sigs ?? {})) {
    if (typeof v === 'string' && !lastSyncedSessionSigByKey.has(k)) {
      lastSyncedSessionSigByKey.set(k, v);
    }
  }
}

function persistSyncMetaToIndexedDb(uid: string): void {
  const known = Array.from(knownCloudSessionIdsByUid.get(uid) ?? []).slice(-120);
  const sigs: Record<string, string> = {};
  const prefix = `${uid}:`;
  let count = 0;
  for (const [k, v] of lastSyncedSessionSigByKey.entries()) {
    if (k.startsWith(prefix)) {
      sigs[k] = v;
      count += 1;
      if (count >= 120) break;
    }
  }
  setCachedEnvelopeSync<PersistedProgressSyncMeta>(getSyncMetaCacheKey(uid), {
    knownIds: known,
    sigs,
  });
}

function markCloudSessionKnown(uid: string, sessionId: string): void {
  let set = knownCloudSessionIdsByUid.get(uid);
  if (!set) {
    set = new Set<string>();
    knownCloudSessionIdsByUid.set(uid, set);
  }
  set.add(sessionId);
}

function isCloudSessionKnown(uid: string, sessionId: string): boolean {
  return knownCloudSessionIdsByUid.get(uid)?.has(sessionId) ?? false;
}

export function invalidateCloudSessionsCache(uid?: string): void {
  if (uid) {
    deleteCachedEntry(getCloudSessionsCacheKey(uid));
    deleteCachedEntry(getSyncMetaCacheKey(uid));
    knownCloudSessionIdsByUid.delete(uid);
    hydratedSyncMetaUids.delete(uid);
    for (const key of Array.from(lastSyncedSessionSigByKey.keys())) {
      if (key.startsWith(`${uid}:`)) lastSyncedSessionSigByKey.delete(key);
    }
    for (const key of Array.from(lastSyncedMasterySigByKey.keys())) {
      if (key.startsWith(`${uid}:`)) lastSyncedMasterySigByKey.delete(key);
    }
  } else {
    const currentUid = auth.currentUser?.uid;
    if (currentUid) {
      deleteCachedEntry(getCloudSessionsCacheKey(currentUid));
      deleteCachedEntry(getSyncMetaCacheKey(currentUid));
      knownCloudSessionIdsByUid.delete(currentUid);
      hydratedSyncMetaUids.delete(currentUid);
    }
  }
}

export type MockExamTimerConfig = Partial<Record<SubjectId, number>>;

export function loadMockExamTimerConfig(): MockExamTimerConfig {
  try {
    const raw = localStorage.getItem(LOCAL_MOCK_TIMER_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const clean: MockExamTimerConfig = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 5 && v <= 180) {
        clean[k as SubjectId] = Math.round(v);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveMockExamTimerConfig(config: MockExamTimerConfig): void {
  try {
    localStorage.setItem(LOCAL_MOCK_TIMER_KEY, JSON.stringify(config));
  } catch {
    // ignore storage quota issues
  }
}

export function getSoundPreference(): boolean {
  try {
    const raw = localStorage.getItem(LOCAL_SOUND_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundPreference(enabled: boolean): void {
  try {
    localStorage.setItem(LOCAL_SOUND_KEY, String(enabled));
  } catch {
    // ignore storage quota issues
  }
}

function getScopedSessionsKey(uid?: string | null): string {
  const cleanUid = typeof uid === 'string' ? uid.trim() : '';
  return cleanUid ? `${LOCAL_SESSIONS_KEY}_${cleanUid}` : LOCAL_SESSIONS_KEY;
}

export function loadLocalSessions(uid?: string | null): SavedSession[] {
  try {
    const raw = localStorage.getItem(getScopedSessionsKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as SavedSession[];
  } catch {
    return [];
  }
}

export function saveLocalSessionsList(
  sessions: SavedSession[],
  uid?: string | null,
): SavedSession[] {
  const bounded = [...sessions]
    .sort((a, b) => new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime())
    .slice(0, 60);
  try {
    localStorage.setItem(getScopedSessionsKey(uid), JSON.stringify(bounded));
  } catch {
    // ignore storage quota errors
  }
  return bounded;
}

export function saveLocalSession(
  session: SavedSession,
  uid?: string | null,
): SavedSession[] {
  const existing = loadLocalSessions(uid);
  const idx = existing.findIndex((s) => s.sessionId === session.sessionId);
  const next = [...existing];
  if (idx >= 0) {
    next[idx] = session;
  } else {
    next.unshift(session);
  }
  return saveLocalSessionsList(next, uid);
}

export function deleteLocalSession(
  sessionId: string,
  uid?: string | null,
): SavedSession[] {
  const next = loadLocalSessions(uid).filter((s) => s.sessionId !== sessionId);
  try {
    localStorage.setItem(getScopedSessionsKey(uid), JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

/**
 * Merges local browser sessions with Cloud Firestore sessions cleanly by sessionId.
 * Keeps richer local session fields when available, while promoting newer or completed
 * Cloud sessions from another device so progress syncs seamlessly across devices.
 */
export function mergeLocalAndCloudSessions(
  localSessions: SavedSession[],
  cloudSessions: SavedSession[],
): SavedSession[] {
  const mergedMap = new Map<string, SavedSession>();
  for (const local of localSessions) {
    mergedMap.set(local.sessionId, local);
  }
  for (const cloud of cloudSessions) {
    const existing = mergedMap.get(cloud.sessionId);
    if (!existing) {
      mergedMap.set(cloud.sessionId, cloud);
      continue;
    }
    const localTime = new Date(existing.updatedAtIso).getTime() || 0;
    const cloudTime = new Date(cloud.updatedAtIso).getTime() || 0;
    const cloudPromotesCompletion =
      existing.status !== 'completed' && cloud.status === 'completed';

    if (cloudPromotesCompletion || cloudTime > localTime) {
      mergedMap.set(cloud.sessionId, {
        ...existing,
        ...cloud,
        // Preserve full local questionIds / optionOrderMap if cloud only had partial keys
        questionIds:
          existing.questionIds.length >= cloud.questionIds.length
            ? existing.questionIds
            : cloud.questionIds,
        answers:
          Object.keys(cloud.answers).length > 0 ? cloud.answers : existing.answers,
        optionOrderMap:
          Object.keys(existing.optionOrderMap).length > 0
            ? existing.optionOrderMap
            : cloud.optionOrderMap,
        checkedMap:
          cloud.status === 'completed'
            ? Object.fromEntries(
                (existing.questionIds.length >= cloud.questionIds.length
                  ? existing.questionIds
                  : cloud.questionIds
                ).map((qid) => [qid, true]),
              )
            : existing.checkedMap,
      });
    }
  }
  return Array.from(mergedMap.values())
    .sort((a, b) => new Date(b.updatedAtIso).getTime() - new Date(a.updatedAtIso).getTime())
    .slice(0, 60);
}

/**
 * Compact Firestore-safe representation of answers map (bounded <= 100 entries)
 */
function buildFirestoreAnswersMap(session: SavedSession): Record<string, string> {
  const result: Record<string, string> = {};
  const entries = Object.entries(session.answers).slice(0, 95);
  const perEntryCap = session.status === 'completed' ? 600 : 1000;
  for (const [qId, ans] of entries) {
    const safeKey = qId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
    result[safeKey] = JSON.stringify(ans).slice(0, perEntryCap);
  }
  return result;
}

function sanitizeId(raw: string, maxLen = 120): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : 'item_1';
}

export async function syncSessionToCloud(
  session: SavedSession,
  isExistingCloudDoc: boolean,
): Promise<boolean> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return false;

  const uid = currentUser.uid;
  await hydrateSyncMetaFromIndexedDb(uid);
  const sessionId = sanitizeId(session.sessionId);
  const path = `users/${uid}/progress/${sessionId}`;
  const docRef = doc(db, 'users', uid, 'progress', sessionId);

  const wrongIds = session.wrongQuestionIds
    .map((id) => sanitizeId(id))
    .slice(0, 100);

  const treatAsExisting = isExistingCloudDoc || isCloudSessionKnown(uid, sessionId);
  const answeredCount = Object.keys(session.answers).length;

  // Quota optimization: never create a Cloud draft doc when student hasn't answered any question yet
  if (session.status === 'in_progress' && answeredCount === 0 && !treatAsExisting) {
    return false;
  }

  // Quota optimization: skip redundant write if this exact snapshot was already synced to Cloud (persisted across reloads!)
  const syncSigKey = `${uid}:${sessionId}`;
  const syncSig = buildSessionSyncSignature(session, wrongIds);
  if (lastSyncedSessionSigByKey.get(syncSigKey) === syncSig) {
    return true;
  }

  const answersMap = buildFirestoreAnswersMap(session);

  const updatePayload = {
    status: session.status,
    currentIndex: Math.min(200, Math.max(0, session.currentIndex)),
    answeredCount: Math.min(200, Math.max(0, answeredCount)),
    score: Math.min(1000, Math.max(0, Number(session.score.toFixed(2)))),
    maxScore: Math.min(1000, Math.max(0, Number(session.maxScore.toFixed(2)))),
    accuracyPercent: Math.min(100, Math.max(0, Math.round(session.accuracyPercent))),
    elapsedSeconds: Math.min(86400, Math.max(0, Math.round(session.elapsedSeconds))),
    wrongQuestionIds: wrongIds,
    answersMap,
    updatedAt: serverTimestamp(),
  };

  const createPayload = {
    sessionId,
    userId: uid,
    mode: session.mode,
    subjectId: sanitizeId(session.subjectId, 64),
    targetId: sanitizeId(session.targetId),
    targetTitle: session.targetTitle.slice(0, 180) || 'Bài luyện tập',
    status: session.status,
    currentIndex: Math.min(200, Math.max(0, session.currentIndex)),
    answeredCount: Math.min(200, Math.max(0, answeredCount)),
    totalQuestions: Math.min(200, Math.max(1, session.questionIds.length)),
    score: Math.min(1000, Math.max(0, Number(session.score.toFixed(2)))),
    maxScore: Math.min(1000, Math.max(0, Number(session.maxScore.toFixed(2)))),
    accuracyPercent: Math.min(100, Math.max(0, Math.round(session.accuracyPercent))),
    elapsedSeconds: Math.min(86400, Math.max(0, Math.round(session.elapsedSeconds))),
    wrongQuestionIds: wrongIds,
    answersMap,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const patchCachedSessionsAfterSync = () => {
    markCloudSessionKnown(uid, sessionId);
    lastSyncedSessionSigByKey.set(syncSigKey, syncSig);
    persistSyncMetaToIndexedDb(uid);
    void patchCachedValue<SavedSession[]>(getCloudSessionsCacheKey(uid), (prev) => {
      const normalized: SavedSession = { ...session, sessionId };
      return [normalized, ...prev.filter((s) => s.sessionId !== sessionId)]
        .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso))
        .slice(0, 60);
    });
  };

  try {
    if (treatAsExisting) {
      try {
        await updateDoc(docRef, updatePayload);
        trackFirestoreWrite('progress', 1);
        patchCachedSessionsAfterSync();
        return true;
      } catch (updateErr) {
        const msg = updateErr instanceof Error ? updateErr.message : String(updateErr);
        const code =
          updateErr && typeof updateErr === 'object' && 'code' in updateErr
            ? String((updateErr as { code?: unknown }).code)
            : '';
        if (code === 'not-found' || /no document to update|not-found/i.test(msg)) {
          await setDoc(docRef, createPayload);
          trackFirestoreWrite('progress', 1);
          patchCachedSessionsAfterSync();
          return true;
        }
        throw updateErr;
      }
    }

    // Quota optimization: fresh local session IDs almost never exist on Cloud yet ->
    // attempt direct create (0 pre-reads!) and fall back to read-then-update ONLY on collision.
    try {
      await setDoc(docRef, createPayload);
      trackFirestoreWrite('progress', 1);
      patchCachedSessionsAfterSync();
      return true;
    } catch (createErr) {
      if (isQuotaExceededError(createErr)) throw createErr;
      const code =
        createErr && typeof createErr === 'object' && 'code' in createErr
          ? String((createErr as { code?: unknown }).code).toLowerCase()
          : '';
      const msg = (createErr instanceof Error ? createErr.message : String(createErr)).toLowerCase();
      if (
        !code.includes('already-exists') &&
        !code.includes('permission-denied') &&
        !msg.includes('already exists') &&
        !msg.includes('missing or insufficient permissions')
      ) {
        throw createErr;
      }
      // Rare cross-device/resumed-draft collision -> read once to respect terminal state
      const existingSnap = await getDoc(docRef);
      trackFirestoreRead('progress', 1);
      if (existingSnap.exists()) {
        const existingStatus = existingSnap.data()?.status;
        if (existingStatus === 'completed') {
          patchCachedSessionsAfterSync();
          return true;
        }
        await updateDoc(docRef, updatePayload);
        trackFirestoreWrite('progress', 1);
        patchCachedSessionsAfterSync();
        return true;
      }
      throw createErr;
    }
  } catch (error) {
    if (isQuotaExceededError(error)) {
      console.warn('Firestore daily quota reached; session saved locally.');
      return false;
    }
    handleFirestoreError(
      error,
      isExistingCloudDoc ? OperationType.UPDATE : OperationType.CREATE,
      path,
    );
  }
}

export async function syncMasteryToCloud(
  subjectId: SubjectId,
  completedIds: string[],
  bestPercent: number,
  totalAttempts: number,
): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return;

  const uid = currentUser.uid;
  const safeSubject = sanitizeId(subjectId, 64);
  const path = `users/${uid}/mastery/${safeSubject}`;
  const docRef = doc(db, 'users', uid, 'mastery', safeSubject);

  const safeCompletedIds = completedIds.map((id) => sanitizeId(id)).slice(0, 200);
  const safeBest = Math.min(100, Math.max(0, Math.round(bestPercent)));
  const safeAttempts = Math.min(100000, Math.max(0, totalAttempts));
  const masterySigKey = `${uid}:${safeSubject}`;
  const masterySig = `${safeCompletedIds.length}|${safeBest}|${safeAttempts}|${safeCompletedIds.slice().sort().join(',')}`;
  if (lastSyncedMasterySigByKey.get(masterySigKey) === masterySig) {
    return;
  }

  try {
    await setDoc(docRef, {
      userId: uid,
      subjectId: safeSubject,
      completedIds: safeCompletedIds,
      bestPercent: safeBest,
      totalAttempts: safeAttempts,
      updatedAt: serverTimestamp(),
    });
    lastSyncedMasterySigByKey.set(masterySigKey, masterySig);
    trackFirestoreWrite('progress', 1);
  } catch (error) {
    if (isQuotaExceededError(error)) {
      console.warn('Firestore daily quota reached; mastery saved locally.');
      return;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function parseFirestoreAnswersMap(
  raw: unknown,
): SavedSession['answers'] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: SavedSession['answers'] = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof val !== 'string') continue;
    try {
      result[key] = JSON.parse(val);
    } catch {
      // Ignore malformed answer entry safely
    }
  }
  return result;
}

export async function fetchCloudSessions(
  forceRefresh = false,
): Promise<SavedSession[]> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return [];

  const uid = currentUser.uid;
  const cacheKey = getCloudSessionsCacheKey(uid);

  try {
    const sessions = await fetchWithPersistentCache<SavedSession[]>(
      cacheKey,
      async () => {
        // Single-field where query (zero composite index required) — sorted client-side by updatedAtIso
        const q = query(
          collection(db, 'users', uid, 'progress'),
          where('userId', '==', uid),
          limit(20),
        );
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDocs(q), fromLocalCache: false }
          : await getDocsCacheFirst(q);
        if (!fromLocalCache) {
          trackFirestoreRead('progress', Math.max(1, snap.size));
        }
        return snap.docs
          .map((d) => {
            const data = d.data();
            const answers = parseFirestoreAnswersMap(data.answersMap);
            const wrongQuestionIds: string[] = Array.isArray(data.wrongQuestionIds)
              ? data.wrongQuestionIds.filter((id: unknown): id is string => typeof id === 'string')
              : [];
            const questionIdSet = new Set<string>([
              ...Object.keys(answers),
              ...wrongQuestionIds,
            ]);
            const questionIds = Array.from(questionIdSet);
            const status: SavedSession['status'] =
              data.status === 'completed' ? 'completed' : 'in_progress';
            const updatedAtIso =
              data.updatedAt && typeof data.updatedAt.toDate === 'function'
                ? data.updatedAt.toDate().toISOString()
                : new Date().toISOString();
            const createdAtIso =
              data.createdAt && typeof data.createdAt.toDate === 'function'
                ? data.createdAt.toDate().toISOString()
                : updatedAtIso;
            const checkedMap: Record<string, boolean> =
              status === 'completed'
                ? Object.fromEntries(questionIds.map((qid) => [qid, true]))
                : {};

            const mode: SavedSession['mode'] =
              data.mode === 'exam' || data.mode === 'topic' || data.mode === 'lesson'
                ? data.mode
                : 'lesson';

            return {
              sessionId: String(data.sessionId || d.id),
              mode,
              subjectId: String(data.subjectId || 'toan') as SubjectId,
              targetId: String(data.targetId || ''),
              targetTitle: String(data.targetTitle || 'Bài luyện tập'),
              questionIds,
              status,
              currentIndex: Number(data.currentIndex || 0),
              answers,
              checkedMap,
              hintLevels: {},
              shuffleOptions: true,
              optionOrderMap: {},
              score: Number(data.score || 0),
              maxScore: Number(data.maxScore || 0),
              accuracyPercent: Number(data.accuracyPercent || 0),
              elapsedSeconds: Number(data.elapsedSeconds || 0),
              wrongQuestionIds,
              createdAtIso,
              updatedAtIso,
            };
          })
          .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
      },
      { ttlMs: CLOUD_SESSIONS_CACHE_TTL_MS, forceRefresh, fallbackToStaleOnError: true },
    );

    for (const s of sessions) {
      markCloudSessionKnown(uid, s.sessionId);
      if (s.status === 'completed') {
        lastSyncedSessionSigByKey.set(
          `${uid}:${s.sessionId}`,
          buildSessionSyncSignature(
            s,
            s.wrongQuestionIds.map((id) => sanitizeId(id)).slice(0, 100),
          ),
        );
      }
    }
    if (sessions.length > 0) {
      persistSyncMetaToIndexedDb(uid);
    }
    return sessions;
  } catch (error) {
    if (isQuotaExceededError(error)) {
      console.warn('Firestore daily quota reached; using local sessions.');
      return [];
    }
    console.warn('Cloud sessions hydration skipped:', error);
    return [];
  }
}

export async function deleteCloudDraftSession(sessionId: string): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return;
  const uid = currentUser.uid;
  const safeId = sanitizeId(sessionId);
  const path = `users/${uid}/progress/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'progress', safeId));
    trackFirestoreWrite('progress', 1);
    knownCloudSessionIdsByUid.get(uid)?.delete(safeId);
    void patchCachedValue<SavedSession[]>(getCloudSessionsCacheKey(uid), (prev) =>
      prev.filter((s) => s.sessionId !== safeId),
    );
  } catch (error) {
    if (isQuotaExceededError(error)) {
      console.warn('Firestore daily quota reached; draft deleted locally.');
      return;
    }
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function publishBankMetaToCloud(
  bankId: string,
  subjectId: SubjectId,
  title: string,
  itemCount: number,
): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.emailVerified) return;
  const safeBankId = sanitizeId(bankId);
  const path = `questionBanks/${safeBankId}`;
  const bankRef = doc(db, 'questionBanks', safeBankId);
  try {
    const existingSnap = await getDoc(bankRef);
    trackFirestoreRead('admin', 1);
    const safeItemCount = Math.min(5000, Math.max(0, Math.round(itemCount)));
    const safeSubjectId = sanitizeId(subjectId, 64);
    const safeTitle = title.slice(0, 180);
    if (existingSnap.exists()) {
      const prevVersion = Number(existingSnap.data()?.version ?? 1);
      await updateDoc(bankRef, {
        subjectId: safeSubjectId,
        title: safeTitle,
        version: Number.isFinite(prevVersion) && prevVersion >= 1 && prevVersion < 1000 ? prevVersion + 1 : 1,
        isPublished: true,
        itemCount: safeItemCount,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(bankRef, {
        bankId: safeBankId,
        ownerId: currentUser.uid,
        subjectId: safeSubjectId,
        title: safeTitle,
        version: 1,
        isPublished: true,
        itemCount: safeItemCount,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    trackFirestoreWrite('admin', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
