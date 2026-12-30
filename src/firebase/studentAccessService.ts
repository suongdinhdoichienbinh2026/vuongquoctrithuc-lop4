import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  getDocCacheFirst,
  getDocsCacheFirst,
  handleFirestoreError,
  isQuotaExceededError,
  OperationType,
} from './config';
import {
  createVisibilityPauseController,
  ENROLLMENT_IDLE_PAUSE_MS,
} from '../utils/firestoreQuotaHelpers';
import { trackFirestoreRead, trackFirestoreWrite } from './quotaMonitor';
import {
  deleteCachedEntry,
  fetchWithPersistentCache,
  getCachedEnvelopeSync,
  setCachedEnvelopeSync,
} from './persistentCache';
import {
  detectDeviceInfo,
  getOrCreateTabSessionId,
  normalizeEmailKey,
} from './deviceId';
import { timestampToIso, writeAdminLogDoc } from './sharedDbService';

export const STUDENT_ACCESS_COLLECTIONS = {
  whitelist: 'studentWhitelist',
  enrollments: 'studentEnrollments',
} as const;

export type StudentEnrollmentStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'suspended';

export interface RegisteredDeviceEntry {
  deviceId: string;
  label: string;
  browser?: string;
  platform?: string;
  addedAtIso: string;
  lastSeenAtIso: string;
}

export interface StudentWhitelistRecord {
  id: string;
  email: string;
  studentName?: string;
  className?: string;
  parentPhone?: string;
  maxDevices: number;
  enforceSingleSession: boolean;
  aiTutorEnabled: boolean;
  expiresAtIso?: string;
  active: boolean;
  note?: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface StudentEnrollmentRecord {
  uid: string;
  email: string;
  studentName: string;
  className: string;
  parentPhone?: string;
  status: StudentEnrollmentStatus;
  maxDevices: number;
  enforceSingleSession: boolean;
  aiTutorEnabled: boolean;
  registeredDevices: RegisteredDeviceEntry[];
  activeSessionId?: string;
  activeDeviceId?: string;
  activeSessionLabel?: string;
  expiresAtIso?: string;
  note?: string;
  approvedBy?: string;
  createdAtIso: string;
  updatedAtIso: string;
}

function parseRegisteredDevices(raw: unknown): RegisteredDeviceEntry[] {
  if (!Array.isArray(raw)) return [];
  const out: RegisteredDeviceEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    if (typeof obj.deviceId !== 'string' || !obj.deviceId) continue;
    out.push({
      deviceId: obj.deviceId.slice(0, 128),
      label: typeof obj.label === 'string' && obj.label ? obj.label.slice(0, 120) : 'Thiết bị web',
      browser: typeof obj.browser === 'string' ? obj.browser.slice(0, 60) : undefined,
      platform: typeof obj.platform === 'string' ? obj.platform.slice(0, 60) : undefined,
      addedAtIso:
        typeof obj.addedAtIso === 'string' && obj.addedAtIso
          ? obj.addedAtIso.slice(0, 40)
          : new Date().toISOString(),
      lastSeenAtIso:
        typeof obj.lastSeenAtIso === 'string' && obj.lastSeenAtIso
          ? obj.lastSeenAtIso.slice(0, 40)
          : new Date().toISOString(),
    });
  }
  return out.slice(0, 5);
}

function serializeDeviceEntry(entry: RegisteredDeviceEntry): Record<string, string> {
  const clean: Record<string, string> = {
    deviceId: entry.deviceId.slice(0, 128),
    label: entry.label.slice(0, 120),
    addedAtIso: entry.addedAtIso.slice(0, 40),
    lastSeenAtIso: entry.lastSeenAtIso.slice(0, 40),
  };
  if (entry.browser) clean.browser = entry.browser.slice(0, 60);
  if (entry.platform) clean.platform = entry.platform.slice(0, 60);
  return clean;
}

function mapEnrollmentDoc(
  id: string,
  d: Record<string, unknown>,
): StudentEnrollmentRecord {
  const statusRaw = String(d.status || 'pending');
  const status: StudentEnrollmentStatus =
    statusRaw === 'approved' ||
    statusRaw === 'rejected' ||
    statusRaw === 'suspended'
      ? statusRaw
      : 'pending';

  return {
    uid: String(d.uid || id),
    email: String(d.email || '').toLowerCase(),
    studentName: String(d.studentName || 'Học sinh'),
    className: String(d.className || ''),
    parentPhone: typeof d.parentPhone === 'string' ? d.parentPhone : undefined,
    status,
    maxDevices:
      typeof d.maxDevices === 'number' && d.maxDevices >= 1 && d.maxDevices <= 5
        ? Math.round(d.maxDevices)
        : 3,
    enforceSingleSession:
      typeof d.enforceSingleSession === 'boolean' ? d.enforceSingleSession : true,
    aiTutorEnabled: d.aiTutorEnabled === true,
    registeredDevices: parseRegisteredDevices(d.registeredDevices),
    activeSessionId:
      typeof d.activeSessionId === 'string' ? d.activeSessionId : undefined,
    activeDeviceId:
      typeof d.activeDeviceId === 'string' ? d.activeDeviceId : undefined,
    activeSessionLabel:
      typeof d.activeSessionLabel === 'string' ? d.activeSessionLabel : undefined,
    expiresAtIso:
      typeof d.expiresAtIso === 'string' ? d.expiresAtIso : undefined,
    note: typeof d.note === 'string' ? d.note : undefined,
    approvedBy: typeof d.approvedBy === 'string' ? d.approvedBy : undefined,
    createdAtIso: timestampToIso(d.createdAt),
    updatedAtIso: timestampToIso(d.updatedAt),
  };
}

function mapWhitelistDoc(
  id: string,
  d: Record<string, unknown>,
): StudentWhitelistRecord {
  return {
    id: String(d.id || id),
    email: String(d.email || '').toLowerCase(),
    studentName: typeof d.studentName === 'string' ? d.studentName : undefined,
    className: typeof d.className === 'string' ? d.className : undefined,
    parentPhone: typeof d.parentPhone === 'string' ? d.parentPhone : undefined,
    maxDevices:
      typeof d.maxDevices === 'number' && d.maxDevices >= 1 && d.maxDevices <= 5
        ? Math.round(d.maxDevices)
        : 3,
    enforceSingleSession:
      typeof d.enforceSingleSession === 'boolean' ? d.enforceSingleSession : true,
    aiTutorEnabled: d.aiTutorEnabled === true,
    expiresAtIso:
      typeof d.expiresAtIso === 'string' ? d.expiresAtIso : undefined,
    active: typeof d.active === 'boolean' ? d.active : true,
    note: typeof d.note === 'string' ? d.note : undefined,
    createdAtIso: timestampToIso(d.createdAt),
    updatedAtIso: timestampToIso(d.updatedAt),
  };
}

/**
 * Checks whether an enrollment's expiry date (YYYY-MM-DD or ISO) has passed.
 * Empty string or undefined means no expiration.
 */
export function isEnrollmentExpired(expiresAtIso?: string): boolean {
  if (!expiresAtIso || !expiresAtIso.trim()) return false;
  const trimmed = expiresAtIso.trim();
  // Treat YYYY-MM-DD as valid through end of that day in Vietnam (+07:00)
  const targetMs = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? Date.parse(`${trimmed}T23:59:59+07:00`)
    : Date.parse(trimmed);
  if (Number.isNaN(targetMs)) return false;
  return Date.now() > targetMs;
}

// ============================================================================
// STUDENT-SIDE OPERATIONS
// ============================================================================

const MY_WHITELIST_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes (forceRefresh on manual retry)

export async function fetchMyWhitelistEntry(
  email: string,
  forceRefresh = false,
): Promise<StudentWhitelistRecord | null> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) return null;
  const emailKey = normalizeEmailKey(cleanEmail);
  const path = `${STUDENT_ACCESS_COLLECTIONS.whitelist}/${emailKey}`;
  const cacheKey = `vqtt_my_whitelist_v1_${emailKey}`;
  try {
    const result = await fetchWithPersistentCache<{
      found: boolean;
      record: StudentWhitelistRecord | null;
    }>(
      cacheKey,
      async () => {
        const ref = doc(db, STUDENT_ACCESS_COLLECTIONS.whitelist, emailKey);
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDoc(ref), fromLocalCache: false }
          : await getDocCacheFirst(ref);
        if (!fromLocalCache) {
          trackFirestoreRead('students', 1, 'Kiểm tra danh sách phê duyệt email');
        }
        if (!snap.exists()) return { found: false, record: null };
        const rec = mapWhitelistDoc(snap.id, snap.data() as Record<string, unknown>);
        if (!rec.active || rec.email !== cleanEmail) return { found: false, record: null };
        return { found: true, record: rec };
      },
      {
        ttlMs: MY_WHITELIST_CACHE_TTL_MS,
        forceRefresh,
        fallbackToStaleOnError: true,
      },
    );
    return result.found ? result.record : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export interface EnrollmentSnapshotMeta {
  hasPendingWrites: boolean;
  fromCache: boolean;
}

/**
 * Visibility-aware single-document enrollment listener (Phase 2 — P1-4):
 * - Keeps real-time single-session enforcement instant while the tab is visible.
 * - Automatically detaches the Firestore WebChannel listener if the tab stays hidden > 2 minutes,
 *   then re-attaches immediately when the learner returns to the tab.
 * - Accurately tracks billable server snapshots (`!fromCache && !hasPendingWrites`) in quotaMonitor.
 */
export function subscribeMyEnrollment(
  uid: string,
  onUpdate: (
    record: StudentEnrollmentRecord | null,
    meta: EnrollmentSnapshotMeta,
  ) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${uid}`;
  const enrollmentRef = doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, uid);

  const attachSnapshot = (): Unsubscribe =>
    onSnapshot(
      enrollmentRef,
      { includeMetadataChanges: true },
      (snap) => {
        const meta: EnrollmentSnapshotMeta = {
          hasPendingWrites: snap.metadata.hasPendingWrites,
          fromCache: snap.metadata.fromCache,
        };
        if (!meta.fromCache && !meta.hasPendingWrites) {
          trackFirestoreRead('students', 1, 'Đồng bộ trạng thái phiên đăng nhập');
        }
        if (!snap.exists()) {
          onUpdate(null, meta);
          return;
        }
        onUpdate(
          mapEnrollmentDoc(snap.id, snap.data() as Record<string, unknown>),
          meta,
        );
      },
      (error) => {
        if (onError) onError(error);
        try {
          handleFirestoreError(error, OperationType.GET, path);
        } catch {
          // Logged by handleFirestoreError
        }
      },
    );

  const hasDocument = typeof document !== 'undefined' && typeof document.addEventListener === 'function';
  const controller = createVisibilityPauseController({
    attach: attachSnapshot,
    idleDelayMs: ENROLLMENT_IDLE_PAUSE_MS,
    initiallyHidden: hasDocument && document.visibilityState === 'hidden',
  });

  // If the tab was opened in background, still attach initially if needed or wait until visible;
  // ensure initial hidden tabs still get their enrollment state when opened via link in background.
  if (hasDocument && document.visibilityState === 'hidden') {
    controller.onVisibilityChange(false);
    controller.onVisibilityChange(true);
  }

  const handleVisibility = () => {
    if (!hasDocument) return;
    controller.onVisibilityChange(document.visibilityState === 'hidden');
  };

  if (hasDocument) {
    document.addEventListener('visibilitychange', handleVisibility);
  }

  return () => {
    if (hasDocument) {
      document.removeEventListener('visibilitychange', handleVisibility);
    }
    controller.dispose();
  };
}

/**
 * Auto-creates an approved enrollment immediately if the student's verified Gmail
 * is on the teacher's active whitelist.
 */
export async function createWhitelistedEnrollment(params: {
  uid: string;
  email: string;
  fallbackDisplayName: string;
  whitelist: StudentWhitelistRecord;
  deviceId?: string;
  tabSessionId?: string;
}): Promise<void> {
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${params.uid}`;
  const detected = detectDeviceInfo();
  const effectiveDeviceId = params.deviceId || detected.deviceId;
  const tabSessionId = params.tabSessionId || getOrCreateTabSessionId();
  const nowIso = new Date().toISOString();

  const studentName = (
    params.whitelist.studentName?.trim() ||
    params.fallbackDisplayName.trim() ||
    'Học sinh lớp 4'
  ).slice(0, 100);
  const className = (params.whitelist.className?.trim() || '').slice(0, 40);

  const payload: Record<string, unknown> = {
    uid: params.uid,
    email: params.email.trim().toLowerCase().slice(0, 160),
    studentName,
    className,
    status: 'approved',
    maxDevices: params.whitelist.maxDevices,
    enforceSingleSession: params.whitelist.enforceSingleSession,
    aiTutorEnabled: Boolean(params.whitelist.aiTutorEnabled),
    registeredDevices: [
      serializeDeviceEntry({
        deviceId: effectiveDeviceId,
        label: detected.label,
        browser: detected.browser,
        platform: detected.platform,
        addedAtIso: nowIso,
        lastSeenAtIso: nowIso,
      }),
    ],
    activeSessionId: tabSessionId,
    activeDeviceId: effectiveDeviceId,
    activeSessionLabel: detected.label,
    approvedBy: 'whitelist',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (params.whitelist.parentPhone?.trim()) {
    payload.parentPhone = params.whitelist.parentPhone.trim().slice(0, 30);
  }
  if (params.whitelist.expiresAtIso !== undefined) {
    payload.expiresAtIso = params.whitelist.expiresAtIso.slice(0, 40);
  }

  try {
    await setDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, params.uid), payload);
    trackFirestoreWrite('students', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Submits or updates a student's self-registration (pending teacher approval).
 * If their Gmail is already on the whitelist, auto-approves immediately.
 */
export async function submitStudentRegistration(params: {
  uid: string;
  email: string;
  studentName: string;
  className: string;
  parentPhone?: string;
  existingEnrollment: StudentEnrollmentRecord | null;
}): Promise<void> {
  const cleanName = params.studentName.trim().slice(0, 100);
  const cleanClass = params.className.trim().slice(0, 40);
  const cleanPhone = (params.parentPhone || '').trim().slice(0, 30);
  const cleanEmail = params.email.trim().toLowerCase().slice(0, 160);
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${params.uid}`;

  if (!cleanName) {
    throw new Error('Vui lòng nhập họ và tên học sinh.');
  }

  // Check whitelist first in case teacher pre-approved this Gmail
  const whitelist = await fetchMyWhitelistEntry(cleanEmail);

  if (!params.existingEnrollment) {
    if (whitelist) {
      await createWhitelistedEnrollment({
        uid: params.uid,
        email: cleanEmail,
        fallbackDisplayName: cleanName,
        whitelist: {
          ...whitelist,
          studentName: cleanName,
          className: cleanClass || whitelist.className,
          parentPhone: cleanPhone || whitelist.parentPhone,
        },
      });
      return;
    }

    const payload: Record<string, unknown> = {
      uid: params.uid,
      email: cleanEmail,
      studentName: cleanName,
      className: cleanClass,
      status: 'pending',
      maxDevices: 3,
      enforceSingleSession: true,
      aiTutorEnabled: false,
      registeredDevices: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (cleanPhone) {
      payload.parentPhone = cleanPhone;
    }
    try {
      await setDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, params.uid), payload);
      trackFirestoreWrite('students', 1);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
    return;
  }

  // Update existing pending / rejected registration info
  const updatePayload: Record<string, unknown> = {
    studentName: cleanName,
    className: cleanClass,
    parentPhone: cleanPhone,
    status: 'pending',
    updatedAt: serverTimestamp(),
  };
  try {
    await updateDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, params.uid), updatePayload);
    trackFirestoreWrite('students', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

/**
 * Transitions a pending/rejected student to approved if the teacher later added
 * their Gmail to the whitelist.
 */
export async function activateEnrollmentFromWhitelist(
  uid: string,
  whitelist: StudentWhitelistRecord,
): Promise<void> {
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${uid}`;
  const patch: Record<string, unknown> = {
    status: 'approved',
    approvedBy: 'whitelist',
    maxDevices: whitelist.maxDevices,
    enforceSingleSession: whitelist.enforceSingleSession,
    aiTutorEnabled: Boolean(whitelist.aiTutorEnabled),
    updatedAt: serverTimestamp(),
  };
  if (whitelist.expiresAtIso !== undefined) {
    patch.expiresAtIso = whitelist.expiresAtIso.slice(0, 40);
  }
  try {
    await updateDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, uid), patch);
    trackFirestoreWrite('students', 1);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export type BindDeviceResult =
  | { ok: true; record: StudentEnrollmentRecord; skippedWrite?: boolean }
  | {
      ok: false;
      reason: 'device_limit_reached' | 'not_approved' | 'expired';
      record: StudentEnrollmentRecord | null;
    };

/**
 * Atomically binds the current device to an approved student's enrollment (up to maxDevices)
 * and claims the single active device session via a Firestore transaction.
 *
 * Why a transaction?
 * - Always reads the authoritative server `registeredDevices` list (never stale React/cache state),
 *   so Machine 1 and Machine 2 can never overwrite each other's slot or trip `preservesBoundDevices`.
 * - Produces zero speculative local-cache writes before server commit, eliminating optimistic-rollback flicker.
 * - Atomically blocks Machine 3 when server `registeredDevices.length >= maxDevices`.
 */
export async function bindDeviceAndClaimSession(
  enrollmentOrUid: StudentEnrollmentRecord | string,
  explicitDeviceId?: string,
  explicitTabSessionId?: string,
): Promise<BindDeviceResult> {
  const uid = typeof enrollmentOrUid === 'string' ? enrollmentOrUid : enrollmentOrUid.uid;
  const detected = detectDeviceInfo();
  const effectiveDeviceId = explicitDeviceId || detected.deviceId;
  const tabSessionId = explicitTabSessionId || getOrCreateTabSessionId();
  const nowIso = new Date().toISOString();
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${uid}`;
  const enrollmentRef = doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, uid);

  try {
    let didWrite = false;
    const result = await runTransaction<BindDeviceResult>(db, async (tx) => {
      const snap = await tx.get(enrollmentRef);
      if (!snap.exists()) {
        return { ok: false, reason: 'not_approved', record: null };
      }

      const live = mapEnrollmentDoc(snap.id, snap.data() as Record<string, unknown>);
      if (live.status !== 'approved') {
        return { ok: false, reason: 'not_approved', record: live };
      }
      if (isEnrollmentExpired(live.expiresAtIso)) {
        return { ok: false, reason: 'expired', record: live };
      }

      const existingIndex = live.registeredDevices.findIndex(
        (d) => d.deviceId === effectiveDeviceId,
      );

      // Fast path: device is already bound AND already owns the active device lock (or single-session is off)
      if (
        existingIndex >= 0 &&
        (!live.enforceSingleSession || live.activeDeviceId === effectiveDeviceId)
      ) {
        return { ok: true, record: live, skippedWrite: true };
      }

      let nextDevices: RegisteredDeviceEntry[];
      if (existingIndex >= 0) {
        // Preserve every existing device slot index & deviceId verbatim for Firestore rules `preservesBoundDevices`
        nextDevices = live.registeredDevices.map((d, idx) =>
          idx === existingIndex
            ? {
                ...d,
                label: detected.label,
                browser: detected.browser,
                platform: detected.platform,
                lastSeenAtIso: nowIso,
              }
            : d,
        );
      } else {
        if (live.registeredDevices.length >= live.maxDevices) {
          return { ok: false, reason: 'device_limit_reached', record: live };
        }
        nextDevices = [
          ...live.registeredDevices,
          {
            deviceId: effectiveDeviceId,
            label: detected.label,
            browser: detected.browser,
            platform: detected.platform,
            addedAtIso: nowIso,
            lastSeenAtIso: nowIso,
          },
        ];
      }

      tx.update(enrollmentRef, {
        registeredDevices: nextDevices.map(serializeDeviceEntry),
        activeSessionId: tabSessionId,
        activeDeviceId: effectiveDeviceId,
        activeSessionLabel: detected.label,
        updatedAt: serverTimestamp(),
      });
      didWrite = true;

      return {
        ok: true,
        record: {
          ...live,
          registeredDevices: nextDevices,
          activeSessionId: tabSessionId,
          activeDeviceId: effectiveDeviceId,
          activeSessionLabel: detected.label,
          updatedAtIso: nowIso,
        },
      };
    });

    trackFirestoreRead('students', 1);
    if (didWrite) {
      trackFirestoreWrite('students', 1);
    }
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ============================================================================
// OWNER / ADMIN MANAGEMENT OPERATIONS
// ============================================================================

const STUDENT_COUNT_TTL_MS = 60 * 60 * 1000; // 60 minutes (invalidated on approve/delete)
const ADMIN_STUDENTS_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours (write-through patched on every Admin action)
const ADMIN_ENROLLMENTS_IDB_KEY = 'vqtt_idb_admin_student_enrollments_v1';
const ADMIN_WHITELIST_IDB_KEY = 'vqtt_idb_admin_student_whitelist_v1';

const adminEnrollmentListeners = new Set<(rows: StudentEnrollmentRecord[]) => void>();
const adminWhitelistListeners = new Set<(rows: StudentWhitelistRecord[]) => void>();

function notifyAdminEnrollmentListeners(rows: StudentEnrollmentRecord[]): void {
  for (const fn of adminEnrollmentListeners) {
    try {
      fn(rows);
    } catch {
      // Ignore subscriber error
    }
  }
}

function notifyAdminWhitelistListeners(rows: StudentWhitelistRecord[]): void {
  for (const fn of adminWhitelistListeners) {
    try {
      fn(rows);
    } catch {
      // Ignore subscriber error
    }
  }
}

function patchAdminEnrollmentsCache(
  updater: (prev: StudentEnrollmentRecord[]) => StudentEnrollmentRecord[],
): void {
  const existing = getCachedEnvelopeSync<StudentEnrollmentRecord[]>(ADMIN_ENROLLMENTS_IDB_KEY, {
    allowStale: true,
  });
  if (!existing?.data) return;
  const next = updater(existing.data).sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
  setCachedEnvelopeSync(ADMIN_ENROLLMENTS_IDB_KEY, next);
  notifyAdminEnrollmentListeners(next);
}

function patchAdminWhitelistCache(
  updater: (prev: StudentWhitelistRecord[]) => StudentWhitelistRecord[],
): void {
  const existing = getCachedEnvelopeSync<StudentWhitelistRecord[]>(ADMIN_WHITELIST_IDB_KEY, {
    allowStale: true,
  });
  if (!existing?.data) return;
  const next = updater(existing.data).sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
  setCachedEnvelopeSync(ADMIN_WHITELIST_IDB_KEY, next);
  notifyAdminWhitelistListeners(next);
}

export function invalidateStudentCountCaches(): void {
  deleteCachedEntry('vqtt_pending_student_count_v1');
  deleteCachedEntry('vqtt_approved_student_count_v1');
  deleteCachedEntry(ADMIN_ENROLLMENTS_IDB_KEY);
  deleteCachedEntry(ADMIN_WHITELIST_IDB_KEY);
}

/**
 * Quota-efficient 1-read pending student count for the Admin sidebar badge (cached 10 min).
 */
export async function fetchPendingStudentCount(forceRefresh = false): Promise<number> {
  try {
    return await fetchWithPersistentCache<number>(
      'vqtt_pending_student_count_v1',
      async () => {
        const q = query(
          collection(db, STUDENT_ACCESS_COLLECTIONS.enrollments),
          where('status', '==', 'pending'),
        );
        const snap = await getCountFromServer(q);
        trackFirestoreRead('students', 1);
        return snap.data().count;
      },
      { ttlMs: STUDENT_COUNT_TTL_MS, forceRefresh },
    );
  } catch (err) {
    isQuotaExceededError(err);
    return 0;
  }
}

/**
 * Quota-efficient 1-read approved student count for the Quota Monitor classroom estimator (cached 10 min).
 */
export async function fetchApprovedStudentCount(forceRefresh = false): Promise<number | null> {
  try {
    return await fetchWithPersistentCache<number>(
      'vqtt_approved_student_count_v1',
      async () => {
        const q = query(
          collection(db, STUDENT_ACCESS_COLLECTIONS.enrollments),
          where('status', '==', 'approved'),
        );
        const snap = await getCountFromServer(q);
        trackFirestoreRead('students', 1);
        return snap.data().count;
      },
      { ttlMs: STUDENT_COUNT_TTL_MS, forceRefresh },
    );
  } catch (err) {
    isQuotaExceededError(err);
    return null;
  }
}

/**
 * Quota-safe IndexedDB-cached loader for Admin student enrollments (10-min TTL + write-through patching).
 * Replaces live 500-doc `onSnapshot` listener to prevent real-time fan-out reads whenever students log in.
 */
export function subscribeAllStudentEnrollments(
  onUpdate: (records: StudentEnrollmentRecord[]) => void,
  onError?: (error: Error) => void,
  options?: { forceRefresh?: boolean },
): Unsubscribe {
  let cancelled = false;
  adminEnrollmentListeners.add(onUpdate);

  void fetchWithPersistentCache<StudentEnrollmentRecord[]>(
    ADMIN_ENROLLMENTS_IDB_KEY,
    async () => {
      const q = query(
        collection(db, STUDENT_ACCESS_COLLECTIONS.enrollments),
        limit(500),
      );
      const { snap, fromLocalCache } = options?.forceRefresh
        ? { snap: await getDocs(q), fromLocalCache: false }
        : await getDocsCacheFirst(q);
      if (!fromLocalCache) {
        trackFirestoreRead('students', Math.max(1, snap.size), 'Danh sách hồ sơ học sinh');
      }
      return snap.docs
        .map((d) => mapEnrollmentDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
    },
    { ttlMs: ADMIN_STUDENTS_CACHE_TTL_MS, forceRefresh: Boolean(options?.forceRefresh) },
  )
    .then((list) => {
      if (!cancelled) onUpdate(list);
    })
    .catch((error) => {
      if (!cancelled && onError) {
        onError(error instanceof Error ? error : new Error(String(error)));
      }
      try {
        handleFirestoreError(error, OperationType.LIST, STUDENT_ACCESS_COLLECTIONS.enrollments);
      } catch {
        // Logged
      }
    });

  return () => {
    cancelled = true;
    adminEnrollmentListeners.delete(onUpdate);
  };
}

/**
 * Quota-safe IndexedDB-cached loader for Admin student whitelist (10-min TTL + write-through patching).
 * Replaces live 500-doc `onSnapshot` listener so browsing the Students tab costs 0 extra reads.
 */
export function subscribeAllStudentWhitelist(
  onUpdate: (records: StudentWhitelistRecord[]) => void,
  onError?: (error: Error) => void,
  options?: { forceRefresh?: boolean },
): Unsubscribe {
  let cancelled = false;
  adminWhitelistListeners.add(onUpdate);

  void fetchWithPersistentCache<StudentWhitelistRecord[]>(
    ADMIN_WHITELIST_IDB_KEY,
    async () => {
      const q = query(
        collection(db, STUDENT_ACCESS_COLLECTIONS.whitelist),
        limit(500),
      );
      const { snap, fromLocalCache } = options?.forceRefresh
        ? { snap: await getDocs(q), fromLocalCache: false }
        : await getDocsCacheFirst(q);
      if (!fromLocalCache) {
        trackFirestoreRead('students', Math.max(1, snap.size), 'Danh sách Gmail duyệt sẵn');
      }
      return snap.docs
        .map((d) => mapWhitelistDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
    },
    { ttlMs: ADMIN_STUDENTS_CACHE_TTL_MS, forceRefresh: Boolean(options?.forceRefresh) },
  )
    .then((list) => {
      if (!cancelled) onUpdate(list);
    })
    .catch((error) => {
      if (!cancelled && onError) {
        onError(error instanceof Error ? error : new Error(String(error)));
      }
      try {
        handleFirestoreError(error, OperationType.LIST, STUDENT_ACCESS_COLLECTIONS.whitelist);
      } catch {
        // Logged
      }
    });

  return () => {
    cancelled = true;
    adminWhitelistListeners.delete(onUpdate);
  };
}

export async function adminUpdateStudentEnrollment(
  uid: string,
  patch: Partial<{
    studentName: string;
    className: string;
    parentPhone: string;
    status: StudentEnrollmentStatus;
    maxDevices: number;
    enforceSingleSession: boolean;
    aiTutorEnabled: boolean;
    registeredDevices: RegisteredDeviceEntry[];
    activeSessionId: string;
    activeDeviceId: string;
    activeSessionLabel: string;
    expiresAtIso: string;
    note: string;
    approvedBy: string;
  }>,
  auditDetail?: string,
): Promise<void> {
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${uid}`;
  const cleanPatch: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.studentName !== undefined) {
    cleanPatch.studentName = patch.studentName.trim().slice(0, 100) || 'Học sinh';
  }
  if (patch.className !== undefined) {
    cleanPatch.className = patch.className.trim().slice(0, 40);
  }
  if (patch.parentPhone !== undefined) {
    cleanPatch.parentPhone = patch.parentPhone.trim().slice(0, 30);
  }
  if (patch.status !== undefined) {
    cleanPatch.status = patch.status;
    if (patch.status === 'approved' && patch.approvedBy === undefined) {
      cleanPatch.approvedBy = (auth.currentUser?.email || 'owner').slice(0, 160);
    }
  }
  if (patch.maxDevices !== undefined) {
    cleanPatch.maxDevices = Math.max(1, Math.min(5, Math.round(patch.maxDevices)));
  }
  if (patch.enforceSingleSession !== undefined) {
    cleanPatch.enforceSingleSession = Boolean(patch.enforceSingleSession);
  }
  if (patch.aiTutorEnabled !== undefined) {
    cleanPatch.aiTutorEnabled = Boolean(patch.aiTutorEnabled);
  }
  if (patch.registeredDevices !== undefined) {
    cleanPatch.registeredDevices = patch.registeredDevices
      .slice(0, 5)
      .map(serializeDeviceEntry);
  }
  if (patch.activeSessionId !== undefined) {
    cleanPatch.activeSessionId = patch.activeSessionId.slice(0, 128);
  }
  if (patch.activeDeviceId !== undefined) {
    cleanPatch.activeDeviceId = patch.activeDeviceId.slice(0, 128);
  }
  if (patch.activeSessionLabel !== undefined) {
    cleanPatch.activeSessionLabel = patch.activeSessionLabel.slice(0, 120);
  }
  if (patch.expiresAtIso !== undefined) {
    cleanPatch.expiresAtIso = patch.expiresAtIso.trim().slice(0, 40);
  }
  if (patch.note !== undefined) {
    cleanPatch.note = patch.note.trim().slice(0, 400);
  }
  if (patch.approvedBy !== undefined) {
    cleanPatch.approvedBy = patch.approvedBy.trim().slice(0, 160);
  }

  try {
    await updateDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, uid), cleanPatch);
    trackFirestoreWrite('students', 1);
    const nowIso = new Date().toISOString();
    patchAdminEnrollmentsCache((prev) =>
      prev.map((row) =>
        row.uid !== uid
          ? row
          : {
              ...row,
              ...(patch.studentName !== undefined ? { studentName: String(cleanPatch.studentName) } : {}),
              ...(patch.className !== undefined ? { className: String(cleanPatch.className) } : {}),
              ...(patch.parentPhone !== undefined ? { parentPhone: String(cleanPatch.parentPhone) } : {}),
              ...(patch.status !== undefined ? { status: patch.status } : {}),
              ...(cleanPatch.approvedBy !== undefined ? { approvedBy: String(cleanPatch.approvedBy) } : {}),
              ...(patch.maxDevices !== undefined ? { maxDevices: Number(cleanPatch.maxDevices) } : {}),
              ...(patch.enforceSingleSession !== undefined
                ? { enforceSingleSession: Boolean(cleanPatch.enforceSingleSession) }
                : {}),
              ...(patch.aiTutorEnabled !== undefined
                ? { aiTutorEnabled: Boolean(cleanPatch.aiTutorEnabled) }
                : {}),
              ...(patch.registeredDevices !== undefined
                ? { registeredDevices: patch.registeredDevices.slice(0, 5) }
                : {}),
              ...(patch.activeSessionId !== undefined
                ? { activeSessionId: String(cleanPatch.activeSessionId) }
                : {}),
              ...(patch.activeDeviceId !== undefined
                ? { activeDeviceId: String(cleanPatch.activeDeviceId) }
                : {}),
              ...(patch.activeSessionLabel !== undefined
                ? { activeSessionLabel: String(cleanPatch.activeSessionLabel) }
                : {}),
              ...(patch.expiresAtIso !== undefined ? { expiresAtIso: String(cleanPatch.expiresAtIso) } : {}),
              ...(patch.note !== undefined ? { note: String(cleanPatch.note) } : {}),
              updatedAtIso: nowIso,
            },
      ),
    );
    if (patch.status !== undefined) {
      deleteCachedEntry('vqtt_pending_student_count_v1');
      deleteCachedEntry('vqtt_approved_student_count_v1');
    }
    if (auditDetail) {
      void writeAdminLogDoc({
        section: 'Quản lý Học sinh',
        action: 'Cập nhật học sinh',
        targetCollection: STUDENT_ACCESS_COLLECTIONS.enrollments,
        targetId: uid,
        detail: auditDetail,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminResetStudentDevices(
  student: StudentEnrollmentRecord,
): Promise<void> {
  await adminUpdateStudentEnrollment(
    student.uid,
    {
      registeredDevices: [],
      activeSessionId: '',
      activeDeviceId: '',
      activeSessionLabel: '',
    },
    `Đặt lại toàn bộ thiết bị cho ${student.studentName} (${student.email})`,
  );
}

export async function adminRemoveSingleDevice(
  student: StudentEnrollmentRecord,
  deviceIdToRemove: string,
): Promise<void> {
  const nextDevices = student.registeredDevices.filter(
    (d) => d.deviceId !== deviceIdToRemove,
  );
  const clearingActive = student.activeDeviceId === deviceIdToRemove;
  await adminUpdateStudentEnrollment(
    student.uid,
    {
      registeredDevices: nextDevices,
      ...(clearingActive
        ? { activeSessionId: '', activeDeviceId: '', activeSessionLabel: '' }
        : {}),
    },
    `Xóa thiết bị ${deviceIdToRemove} của ${student.studentName} (${student.email})`,
  );
}

export async function adminDeleteStudentEnrollment(
  student: StudentEnrollmentRecord,
): Promise<void> {
  const path = `${STUDENT_ACCESS_COLLECTIONS.enrollments}/${student.uid}`;
  try {
    await deleteDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.enrollments, student.uid));
    trackFirestoreWrite('students', 1);
    patchAdminEnrollmentsCache((prev) => prev.filter((r) => r.uid !== student.uid));
    deleteCachedEntry('vqtt_pending_student_count_v1');
    deleteCachedEntry('vqtt_approved_student_count_v1');
    void writeAdminLogDoc({
      section: 'Quản lý Học sinh',
      action: 'Xóa hồ sơ học sinh',
      targetCollection: STUDENT_ACCESS_COLLECTIONS.enrollments,
      targetId: student.uid,
      detail: `Đã xóa hồ sơ ${student.studentName} (${student.email})`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface WhitelistUpsertInput {
  email: string;
  studentName?: string;
  className?: string;
  parentPhone?: string;
  maxDevices?: number;
  enforceSingleSession?: boolean;
  aiTutorEnabled?: boolean;
  expiresAtIso?: string;
  active?: boolean;
  note?: string;
}

export async function adminUpsertWhitelistEntry(
  input: WhitelistUpsertInput,
): Promise<string> {
  const cleanEmail = input.email.trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error(`Địa chỉ email không hợp lệ: ${input.email}`);
  }
  const emailKey = normalizeEmailKey(cleanEmail);
  const refDoc = doc(db, STUDENT_ACCESS_COLLECTIONS.whitelist, emailKey);
  const path = `${STUDENT_ACCESS_COLLECTIONS.whitelist}/${emailKey}`;

  try {
    const warmWhitelist = getCachedEnvelopeSync<StudentWhitelistRecord[]>(ADMIN_WHITELIST_IDB_KEY, {
      allowStale: true,
    })?.data;
    const warmHit = warmWhitelist?.find((w) => w.id === emailKey) ?? null;

    let existed = Boolean(warmHit);
    let existingCreatedAtIso: string | null = warmHit?.createdAtIso ?? null;
    let existingAiTutor = warmHit?.aiTutorEnabled === true;

    if (!warmHit) {
      const existingSnap = await getDoc(refDoc);
      trackFirestoreRead('students', 1);
      if (existingSnap.exists()) {
        existed = true;
        existingCreatedAtIso = timestampToIso(existingSnap.data().createdAt);
        existingAiTutor = existingSnap.data().aiTutorEnabled === true;
      }
    }

    const maxDevices = Math.max(1, Math.min(5, Math.round(input.maxDevices ?? 3)));
    const enforceSingleSession = input.enforceSingleSession ?? true;
    const active = input.active ?? true;
    const resolvedAiTutorEnabled =
      input.aiTutorEnabled !== undefined ? Boolean(input.aiTutorEnabled) : existingAiTutor;

    const updatePayload = {
      studentName: (input.studentName ?? '').trim().slice(0, 100),
      className: (input.className ?? '').trim().slice(0, 40),
      parentPhone: (input.parentPhone ?? '').trim().slice(0, 30),
      maxDevices,
      enforceSingleSession,
      aiTutorEnabled: resolvedAiTutorEnabled,
      expiresAtIso: (input.expiresAtIso ?? '').trim().slice(0, 40),
      active,
      note: (input.note ?? '').trim().slice(0, 400),
      updatedAt: serverTimestamp(),
    };
    const createPayload: Record<string, unknown> = {
      id: emailKey,
      email: cleanEmail.slice(0, 160),
      ...updatePayload,
      createdAt: serverTimestamp(),
    };

    if (existed) {
      try {
        await updateDoc(refDoc, updatePayload);
      } catch (updateErr) {
        const code = (updateErr as { code?: string })?.code ?? '';
        const msg = updateErr instanceof Error ? updateErr.message : String(updateErr);
        if (code === 'not-found' || msg.includes('No document to update')) {
          existed = false;
          await setDoc(refDoc, createPayload);
        } else {
          throw updateErr;
        }
      }
    } else {
      await setDoc(refDoc, createPayload);
    }

    trackFirestoreWrite('students', 1);
    const nowIso = new Date().toISOString();
    const cachedRecord: StudentWhitelistRecord = {
      id: emailKey,
      email: cleanEmail.slice(0, 160),
      studentName: (input.studentName ?? '').trim().slice(0, 100),
      className: (input.className ?? '').trim().slice(0, 40),
      parentPhone: (input.parentPhone ?? '').trim().slice(0, 30),
      maxDevices,
      enforceSingleSession,
      aiTutorEnabled: resolvedAiTutorEnabled,
      expiresAtIso: (input.expiresAtIso ?? '').trim().slice(0, 40),
      active,
      note: (input.note ?? '').trim().slice(0, 400),
      createdAtIso: existed && existingCreatedAtIso ? existingCreatedAtIso : nowIso,
      updatedAtIso: nowIso,
    };
    patchAdminWhitelistCache((prev) => [
      cachedRecord,
      ...prev.filter((w) => w.id !== emailKey),
    ]);

    void writeAdminLogDoc({
      section: 'Danh sách Gmail',
      action: existed ? 'Cập nhật Gmail duyệt sẵn' : 'Thêm Gmail duyệt sẵn',
      targetCollection: STUDENT_ACCESS_COLLECTIONS.whitelist,
      targetId: emailKey,
      detail: `${cleanEmail} (${maxDevices} máy)`,
    });

    return emailKey;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminBulkUpsertWhitelist(
  entries: WhitelistUpsertInput[],
): Promise<{ added: number; updated: number; skipped: number }> {
  let added = 0;
  let updated = 0;
  let skipped = 0;

  const validEntries: { key: string; email: string; item: WhitelistUpsertInput }[] = [];
  const seenKeys = new Set<string>();
  for (const item of entries) {
    const cleanEmail = item.email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      skipped += 1;
      continue;
    }
    const key = normalizeEmailKey(cleanEmail);
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    validEntries.push({ key, email: cleanEmail, item });
  }

  // Reuse cached whitelist map in memory when available to avoid N pre-read getDoc() calls
  const warmWhitelist = getCachedEnvelopeSync<StudentWhitelistRecord[]>(ADMIN_WHITELIST_IDB_KEY, {
    allowStale: true,
  })?.data;
  const cachedWlById = warmWhitelist ? new Map(warmWhitelist.map((w) => [w.id, w])) : null;
  const upsertedRecords: StudentWhitelistRecord[] = [];
  const nowIso = new Date().toISOString();

  // Commit in chunks of 40 (well under Firestore 500-op batch limit)
  for (let i = 0; i < validEntries.length; i += 40) {
    const chunk = validEntries.slice(i, i + 40);
    const batch = writeBatch(db);
    for (const { key, email, item } of chunk) {
      const refDoc = doc(db, STUDENT_ACCESS_COLLECTIONS.whitelist, key);
      let existingData: Record<string, unknown> | null = null;
      if (cachedWlById) {
        const hit = cachedWlById.get(key);
        if (hit) {
          existingData = hit as unknown as Record<string, unknown>;
        }
      } else {
        const existingSnap = await getDoc(refDoc);
        trackFirestoreRead('students', 1);
        if (existingSnap.exists()) {
          existingData = existingSnap.data() as Record<string, unknown>;
        }
      }

      const maxDevices = Math.max(1, Math.min(5, Math.round(item.maxDevices ?? 3)));
      const enforceSingleSession = item.enforceSingleSession ?? true;
      const active = item.active ?? true;

      if (existingData) {
        const resolvedAi =
          item.aiTutorEnabled !== undefined
            ? Boolean(item.aiTutorEnabled)
            : existingData.aiTutorEnabled === true;
        const nextStudentName = (item.studentName ?? String(existingData.studentName ?? '')).trim().slice(0, 100);
        const nextClassName = (item.className ?? String(existingData.className ?? '')).trim().slice(0, 40);
        const nextParentPhone = (item.parentPhone ?? String(existingData.parentPhone ?? '')).trim().slice(0, 30);
        const nextExpires = (item.expiresAtIso ?? String(existingData.expiresAtIso ?? '')).trim().slice(0, 40);
        const nextNote = (item.note ?? String(existingData.note ?? '')).trim().slice(0, 400);

        batch.update(refDoc, {
          studentName: nextStudentName,
          className: nextClassName,
          parentPhone: nextParentPhone,
          maxDevices,
          enforceSingleSession,
          aiTutorEnabled: resolvedAi,
          expiresAtIso: nextExpires,
          active,
          note: nextNote,
          updatedAt: serverTimestamp(),
        });
        upsertedRecords.push({
          id: key,
          email: email.slice(0, 160),
          studentName: nextStudentName,
          className: nextClassName,
          parentPhone: nextParentPhone,
          maxDevices,
          enforceSingleSession,
          aiTutorEnabled: resolvedAi,
          expiresAtIso: nextExpires,
          active,
          note: nextNote,
          createdAtIso: typeof existingData.createdAtIso === 'string' ? existingData.createdAtIso : nowIso,
          updatedAtIso: nowIso,
        });
        updated += 1;
      } else {
        const nextStudentName = (item.studentName ?? '').trim().slice(0, 100);
        const nextClassName = (item.className ?? '').trim().slice(0, 40);
        const nextParentPhone = (item.parentPhone ?? '').trim().slice(0, 30);
        const nextExpires = (item.expiresAtIso ?? '').trim().slice(0, 40);
        const nextNote = (item.note ?? '').trim().slice(0, 400);
        const resolvedAi = Boolean(item.aiTutorEnabled ?? false);

        batch.set(refDoc, {
          id: key,
          email: email.slice(0, 160),
          studentName: nextStudentName,
          className: nextClassName,
          parentPhone: nextParentPhone,
          maxDevices,
          enforceSingleSession,
          aiTutorEnabled: resolvedAi,
          expiresAtIso: nextExpires,
          active,
          note: nextNote,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        upsertedRecords.push({
          id: key,
          email: email.slice(0, 160),
          studentName: nextStudentName,
          className: nextClassName,
          parentPhone: nextParentPhone,
          maxDevices,
          enforceSingleSession,
          aiTutorEnabled: resolvedAi,
          expiresAtIso: nextExpires,
          active,
          note: nextNote,
          createdAtIso: nowIso,
          updatedAtIso: nowIso,
        });
        added += 1;
      }
    }
    try {
      await batch.commit();
      trackFirestoreWrite('students', chunk.length);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, STUDENT_ACCESS_COLLECTIONS.whitelist);
    }
  }

  if (upsertedRecords.length > 0) {
    const upsertedMap = new Map(upsertedRecords.map((r) => [r.id, r]));
    patchAdminWhitelistCache((prev) => [
      ...upsertedRecords,
      ...prev.filter((w) => !upsertedMap.has(w.id)),
    ]);
  }

  if (added > 0 || updated > 0) {
    void writeAdminLogDoc({
      section: 'Danh sách Gmail',
      action: 'Nhập hàng loạt Gmail duyệt sẵn',
      targetCollection: STUDENT_ACCESS_COLLECTIONS.whitelist,
      detail: `Thêm mới ${added}, cập nhật ${updated}, bỏ qua ${skipped}`,
    });
  }

  return { added, updated, skipped };
}

export async function adminToggleWhitelistActive(
  entry: StudentWhitelistRecord,
  active: boolean,
): Promise<void> {
  const path = `${STUDENT_ACCESS_COLLECTIONS.whitelist}/${entry.id}`;
  try {
    await updateDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.whitelist, entry.id), {
      active,
      updatedAt: serverTimestamp(),
    });
    trackFirestoreWrite('students', 1);
    const nowIso = new Date().toISOString();
    patchAdminWhitelistCache((prev) =>
      prev.map((w) => (w.id === entry.id ? { ...w, active, updatedAtIso: nowIso } : w)),
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteWhitelistEntry(
  entry: StudentWhitelistRecord,
): Promise<void> {
  const path = `${STUDENT_ACCESS_COLLECTIONS.whitelist}/${entry.id}`;
  try {
    await deleteDoc(doc(db, STUDENT_ACCESS_COLLECTIONS.whitelist, entry.id));
    trackFirestoreWrite('students', 1);
    patchAdminWhitelistCache((prev) => prev.filter((w) => w.id !== entry.id));
    void writeAdminLogDoc({
      section: 'Danh sách Gmail',
      action: 'Xóa Gmail khỏi danh sách duyệt sẵn',
      targetCollection: STUDENT_ACCESS_COLLECTIONS.whitelist,
      targetId: entry.id,
      detail: `Đã xóa ${entry.email}`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Revokes AI Tutor permission for all students currently having aiTutorEnabled === true
 * across both studentEnrollments and studentWhitelist in safe 40-op Firestore batches.
 */
export async function adminBulkDisableAllStudentAi(
  enrollments: StudentEnrollmentRecord[],
  whitelist: StudentWhitelistRecord[],
): Promise<number> {
  const targets: Array<{ collectionName: string; id: string }> = [];
  const uniqueStudentKeys = new Set<string>();
  for (const e of enrollments) {
    if (e.aiTutorEnabled) {
      targets.push({ collectionName: STUDENT_ACCESS_COLLECTIONS.enrollments, id: e.uid });
      uniqueStudentKeys.add((e.email || e.uid).trim().toLowerCase());
    }
  }
  for (const w of whitelist) {
    if (w.aiTutorEnabled) {
      targets.push({ collectionName: STUDENT_ACCESS_COLLECTIONS.whitelist, id: w.id });
      uniqueStudentKeys.add((w.email || w.id).trim().toLowerCase());
    }
  }
  if (targets.length === 0) return 0;

  for (let i = 0; i < targets.length; i += 40) {
    const chunk = targets.slice(i, i + 40);
    const batch = writeBatch(db);
    for (const t of chunk) {
      batch.update(doc(db, t.collectionName, t.id), {
        aiTutorEnabled: false,
        updatedAt: serverTimestamp(),
      });
    }
    try {
      await batch.commit();
      trackFirestoreWrite('students', chunk.length);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, STUDENT_ACCESS_COLLECTIONS.enrollments);
    }
  }

  const nowIso = new Date().toISOString();
  patchAdminEnrollmentsCache((prev) =>
    prev.map((e) => (e.aiTutorEnabled ? { ...e, aiTutorEnabled: false, updatedAtIso: nowIso } : e)),
  );
  patchAdminWhitelistCache((prev) =>
    prev.map((w) => (w.aiTutorEnabled ? { ...w, aiTutorEnabled: false, updatedAtIso: nowIso } : w)),
  );

  const uniqueCount = uniqueStudentKeys.size;
  void writeAdminLogDoc({
    section: 'Quản lý Học sinh',
    action: 'Tắt quyền Gia sư AI hàng loạt',
    targetCollection: STUDENT_ACCESS_COLLECTIONS.enrollments,
    detail: `Đã thu hồi quyền dùng Gia sư AI của ${uniqueCount} học sinh (${targets.length} bản ghi đồng bộ).`,
  });

  return uniqueCount;
}

/**
 * Upgrades all students currently below `targetMaxDevices` (default 3) up to `targetMaxDevices`
 * across both studentEnrollments and studentWhitelist in safe 40-op Firestore batches.
 * Returns the deduplicated count of unique students updated.
 */
export async function adminBulkUpgradeMaxDevices(
  enrollments: StudentEnrollmentRecord[],
  whitelist: StudentWhitelistRecord[],
  targetMaxDevices = 3,
): Promise<number> {
  const safeMax = Math.max(1, Math.min(5, Math.round(targetMaxDevices)));
  const targets: Array<{ collectionName: string; id: string }> = [];
  const uniqueStudentKeys = new Set<string>();
  for (const e of enrollments) {
    if (e.maxDevices < safeMax) {
      targets.push({ collectionName: STUDENT_ACCESS_COLLECTIONS.enrollments, id: e.uid });
      uniqueStudentKeys.add((e.email || e.uid).trim().toLowerCase());
    }
  }
  for (const w of whitelist) {
    if (w.maxDevices < safeMax) {
      targets.push({ collectionName: STUDENT_ACCESS_COLLECTIONS.whitelist, id: w.id });
      uniqueStudentKeys.add((w.email || w.id).trim().toLowerCase());
    }
  }
  if (targets.length === 0) return 0;

  for (let i = 0; i < targets.length; i += 40) {
    const chunk = targets.slice(i, i + 40);
    const batch = writeBatch(db);
    for (const t of chunk) {
      batch.update(doc(db, t.collectionName, t.id), {
        maxDevices: safeMax,
        updatedAt: serverTimestamp(),
      });
    }
    try {
      await batch.commit();
      trackFirestoreWrite('students', chunk.length);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, STUDENT_ACCESS_COLLECTIONS.enrollments);
    }
  }

  const nowIso = new Date().toISOString();
  patchAdminEnrollmentsCache((prev) =>
    prev.map((e) => (e.maxDevices < safeMax ? { ...e, maxDevices: safeMax, updatedAtIso: nowIso } : e)),
  );
  patchAdminWhitelistCache((prev) =>
    prev.map((w) => (w.maxDevices < safeMax ? { ...w, maxDevices: safeMax, updatedAtIso: nowIso } : w)),
  );

  const uniqueCount = uniqueStudentKeys.size;
  void writeAdminLogDoc({
    section: 'Quản lý Học sinh',
    action: `Nâng giới hạn thiết bị hàng loạt lên ${safeMax} máy`,
    targetCollection: STUDENT_ACCESS_COLLECTIONS.enrollments,
    detail: `Đã nâng giới hạn thiết bị lên ${safeMax} máy cho ${uniqueCount} học sinh (${targets.length} bản ghi đồng bộ).`,
  });

  return uniqueCount;
}
