import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from 'react';
import {
  GoogleAuthProvider,
  User,
  browserPopupRedirectResolver,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  getDocCacheFirst,
  googleProvider,
  ownerGmailProvider,
  OWNER_EMAIL,
  OperationType,
  handleFirestoreError,
  isQuotaExceededError,
  testConnection,
  ConnectionState,
} from './config';
import {
  clearSensitiveSessionCaches,
  getCachedEnvelope,
  setCachedEnvelopeSync,
} from './persistentCache';
import { trackFirestoreRead, trackFirestoreWrite } from './quotaMonitor';
import { getOrCreateDeviceId, getOrCreateTabSessionId } from './deviceId';
import {
  isSensitiveIdbCacheKey,
  isSensitiveLocalStorageKey,
} from '../utils/firestoreQuotaHelpers';
import { invalidateAdminSimulationsCache } from './simulationService';
import { invalidateAdminLearningResourcesCache } from './learningResourceService';
import { clearAdminStudentProgressMemoryCache } from './studentProgressAdminService';
import {
  activateEnrollmentFromWhitelist,
  bindDeviceAndClaimSession,
  createWhitelistedEnrollment,
  fetchMyWhitelistEntry,
  isEnrollmentExpired,
  StudentEnrollmentRecord,
  submitStudentRegistration,
  subscribeMyEnrollment,
} from './studentAccessService';

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  photoUrl?: string;
  role: 'student' | 'owner';
  gradeLevel: number;
  totalXp: number;
  completedSessions: number;
  perfectSessions: number;
}

export type StudentAccessStatus =
  | 'loading'
  | 'signed_out'
  | 'owner'
  | 'needs_registration'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'suspended'
  | 'expired'
  | 'device_limit_reached'
  | 'session_kicked';

interface AuthContextValue {
  user: User | null;
  profile: UserProfileRecord | null;
  enrollment: StudentEnrollmentRecord | null;
  accessStatus: StudentAccessStatus;
  /** True only for verified Owner or approved student on a bound device with active session */
  isRegisteredMember: boolean;
  /** True when an unauthenticated or not-yet-approved visitor is exploring in Guest Mode */
  isGuestMode: boolean;
  /** True when a visitor explicitly clicked Sign In / Sign Out to stay on the login gate instead of auto-entering Guest Mode */
  guestOptedOutToLogin: boolean;
  /** True for registered members OR visitors actively exploring in Guest Mode */
  canAccessApp: boolean;
  enterGuestMode: () => void;
  exitGuestMode: () => void;
  currentDeviceId: string;
  currentTabSessionId: string;
  authReady: boolean;
  isOwner: boolean;
  isSigningIn: boolean;
  connectionState: ConnectionState;
  authError: string | null;
  authErrorCode: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signInWithGoogleAsOwner: () => Promise<void>;
  signInWithGoogleRedirect: () => Promise<void>;
  hasGmailSendToken: boolean;
  getGmailAccessToken: () => string | null;
  clearGmailAccessToken: () => void;
  connectGmailForSending: () => Promise<string | null>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  submitRegistration: (data: {
    studentName: string;
    className: string;
    parentPhone?: string;
  }) => Promise<void>;
  reclaimActiveSession: () => Promise<void>;
  retryDeviceBinding: () => Promise<void>;
  updateLearnerStats: (deltaXp: number, isPerfect: boolean) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatFirebaseAuthError(
  error: unknown,
): { code: string; message: string } | null {
  const errObj = error as { code?: string; message?: string } | null;
  const code = errObj?.code ?? '';
  const rawMsg = errObj?.message ?? '';

  if (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request' ||
    rawMsg.includes('popup-closed-by-user') ||
    rawMsg.includes('cancelled-popup-request')
  ) {
    return null;
  }

  const host = typeof window !== 'undefined' ? window.location.hostname : '';

  switch (code) {
    case 'auth/popup-blocked':
      return {
        code,
        message:
          'Trình duyệt đang chặn cửa sổ bật lên khi đăng nhập Google. Vui lòng cho phép cửa sổ bật lên hoặc bấm "Đăng nhập chuyển hướng".',
      };
    case 'auth/unauthorized-domain':
      return {
        code,
        message: `Tên miền "${host}" chưa nằm trong danh sách tên miền được phép của Firebase Authentication (auth/unauthorized-domain). Giáo viên hãy thêm tên miền này trong Firebase Console → Authentication → Settings → Authorized domains.`,
      };
    case 'auth/operation-not-allowed':
      return {
        code,
        message:
          'Phương thức đăng nhập bằng Google chưa được kích hoạt trong Firebase Console (auth/operation-not-allowed).',
      };
    case 'auth/network-request-failed':
      return {
        code,
        message:
          'Lỗi kết nối mạng khi đăng nhập Google. Vui lòng kiểm tra kết nối Internet và thử lại.',
      };
    case 'auth/web-storage-unsupported':
      return {
        code,
        message:
          'Trình duyệt đang chặn cookie hoặc bộ nhớ phiên. Hãy mở trang web trực tiếp trên trình duyệt Chrome/Safari để đăng nhập Google.',
      };
    default:
      return {
        code: code || 'auth/unknown',
        message: `Không thể hoàn tất đăng nhập Google (${code || 'lỗi trình duyệt/cửa sổ bật lên'}). Bạn có thể thử nút "Đăng nhập chuyển hướng".`,
      };
  }
}

function isAuthorizedOwnerAccount(firebaseUser: User | null): boolean {
  return Boolean(
    firebaseUser &&
      firebaseUser.emailVerified &&
      firebaseUser.email?.toLowerCase() === OWNER_EMAIL.toLowerCase(),
  );
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [enrollment, setEnrollment] = useState<StudentEnrollmentRecord | null>(null);
  const [accessStatus, setAccessStatus] = useState<StudentAccessStatus>('loading');
  const [authReady, setAuthReady] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [connectionState, setConnectionState] = useState<ConnectionState>('checking');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [hasGmailSendToken, setHasGmailSendToken] = useState<boolean>(false);
  const [isGuestMode, setIsGuestMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem('vqtt_guest_mode_active_v1') === '1';
    } catch {
      return false;
    }
  });
  const [guestOptedOutToLogin, setGuestOptedOutToLogin] = useState<boolean>(false);

  // Strictly in-memory Gmail OAuth access token (never stored in localStorage/sessionStorage)
  const cachedGmailTokenRef = useRef<string | null>(null);

  const [currentDeviceId] = useState<string>(() => getOrCreateDeviceId());
  const [currentTabSessionId] = useState<string>(() => getOrCreateTabSessionId());

  // Guards to avoid duplicate writes, optimistic rollback flicker loops, auth-refresh resets, and stale cache kicks
  const activeAuthUidRef = useRef<string | null>(null);
  const hasClaimedSessionRef = useRef<boolean>(false);
  const bindingInFlightRef = useRef<boolean>(false);
  const bindingFailedRef = useRef<boolean>(false);
  const claimGraceUntilMsRef = useRef<number>(0);
  const previousActiveDeviceIdRef = useRef<string | undefined>(undefined);
  const checkedWhitelistUidRef = useRef<string | null>(null);
  const ensuredProfileUidRef = useRef<string | null>(null);
  const latestUserRef = useRef<User | null>(null);
  latestUserRef.current = user;

  useEffect(() => {
    void testConnection().then(setConnectionState);
  }, []);

  // Complete any pending Google Redirect sign-in on mount
  useEffect(() => {
    let active = true;
    getRedirectResult(auth, browserPopupRedirectResolver)
      .then((cred) => {
        if (!active || !cred) return;
        if (isAuthorizedOwnerAccount(cred.user)) {
          const oauthCred = GoogleAuthProvider.credentialFromResult(cred);
          if (oauthCred?.accessToken) {
            cachedGmailTokenRef.current = oauthCred.accessToken;
            setHasGmailSendToken(true);
          }
        }
      })
      .catch((error) => {
        if (!active) return;
        const formatted = formatFirebaseAuthError(error);
        if (formatted) {
          console.error('Google Redirect Sign-In error:', formatted.code, error);
          setAuthErrorCode(formatted.code);
          setAuthError(formatted.message);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const ensureUserProfile = useCallback(
    async (
      firebaseUser: User,
      role: 'owner' | 'student',
      preferredName?: string,
      forceRefresh = false,
    ): Promise<UserProfileRecord | null> => {
      const uid = firebaseUser.uid;
      const cacheKey = `vqtt_user_profile_cache_v2_${uid}`;
      const legacyLsKey = `vqtt_user_profile_cache_v1_${uid}`;
      const PROFILE_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (patched write-through on stats update)

      const readCachedProfileAsync = async (
        allowStale = false,
      ): Promise<{ data: UserProfileRecord; cloudConfirmed?: boolean } | null> => {
        const idbEnv = await getCachedEnvelope<{
          data: UserProfileRecord;
          cloudConfirmed?: boolean;
        }>(cacheKey, allowStale ? { allowStale: true } : { ttlMs: PROFILE_CACHE_TTL_MS });
        if (idbEnv?.data?.data?.uid === uid) {
          return idbEnv.data;
        }
        if (typeof window !== 'undefined') {
          try {
            const raw = window.localStorage.getItem(legacyLsKey);
            if (raw) {
              const parsed = JSON.parse(raw) as {
                fetchedAtMs: number;
                cloudConfirmed?: boolean;
                data: UserProfileRecord;
              };
              if (
                parsed?.data?.uid === uid &&
                (allowStale || Date.now() - parsed.fetchedAtMs < PROFILE_CACHE_TTL_MS)
              ) {
                setCachedEnvelopeSync(cacheKey, {
                  data: parsed.data,
                  cloudConfirmed: parsed.cloudConfirmed,
                });
                return { data: parsed.data, cloudConfirmed: parsed.cloudConfirmed };
              }
            }
          } catch {
            // Ignore storage errors
          }
        }
        return null;
      };

      const writeCachedProfile = (rec: UserProfileRecord, cloudConfirmed = true) => {
        setCachedEnvelopeSync(cacheKey, { data: rec, cloudConfirmed });
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(
              legacyLsKey,
              JSON.stringify({ fetchedAtMs: Date.now(), cloudConfirmed, data: rec }),
            );
          } catch {
            // Ignore storage errors
          }
        }
      };

      if (!forceRefresh) {
        const cached = await readCachedProfileAsync(false);
        if (cached?.data?.uid === uid && cached.cloudConfirmed === true) {
          setProfile(cached.data);
          return cached.data;
        }
      }

      const fallbackDisplayName = (
        preferredName ||
        firebaseUser.displayName ||
        (role === 'owner' ? 'Chủ sở hữu' : 'Học sinh lớp 4')
      ).slice(0, 100);

      const userRef = doc(db, 'users', uid);
      try {
        const { snap, fromLocalCache } = forceRefresh
          ? { snap: await getDoc(userRef), fromLocalCache: false }
          : await getDocCacheFirst(userRef);
        if (!fromLocalCache) {
          trackFirestoreRead('profile', 1, 'Tải hồ sơ người dùng');
        }
        if (snap.exists()) {
          const data = snap.data();
          const loaded: UserProfileRecord = {
            uid,
            displayName: String(
              data.displayName || preferredName || firebaseUser.displayName || 'Học sinh',
            ),
            photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : undefined,
            role: data.role === 'owner' ? 'owner' : 'student',
            gradeLevel: typeof data.gradeLevel === 'number' ? data.gradeLevel : 4,
            totalXp: typeof data.totalXp === 'number' ? data.totalXp : 0,
            completedSessions:
              typeof data.completedSessions === 'number' ? data.completedSessions : 0,
            perfectSessions:
              typeof data.perfectSessions === 'number' ? data.perfectSessions : 0,
          };
          writeCachedProfile(loaded);
          setProfile(loaded);
          return loaded;
        } else {
          const payload: Record<string, unknown> = {
            uid,
            displayName: fallbackDisplayName,
            role,
            gradeLevel: 4,
            totalXp: 0,
            completedSessions: 0,
            perfectSessions: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (firebaseUser.photoURL && firebaseUser.photoURL.length <= 500) {
            payload.photoUrl = firebaseUser.photoURL;
          }
          await setDoc(userRef, payload);
          trackFirestoreWrite('profile', 1, 'Khởi tạo hồ sơ người dùng');
          const created: UserProfileRecord = {
            uid,
            displayName: fallbackDisplayName,
            photoUrl: typeof payload.photoUrl === 'string' ? payload.photoUrl : undefined,
            role,
            gradeLevel: 4,
            totalXp: 0,
            completedSessions: 0,
            perfectSessions: 0,
          };
          writeCachedProfile(created, true);
          setProfile(created);
          return created;
        }
      } catch (error) {
        const staleCached = await readCachedProfileAsync(true);
        if (isQuotaExceededError(error) || staleCached?.data) {
          const fallbackProfile: UserProfileRecord = staleCached?.data ?? {
            uid,
            displayName: fallbackDisplayName,
            photoUrl:
              firebaseUser.photoURL && firebaseUser.photoURL.length <= 500
                ? firebaseUser.photoURL
                : undefined,
            role,
            gradeLevel: 4,
            totalXp: 0,
            completedSessions: 0,
            perfectSessions: 0,
          };
          writeCachedProfile(fallbackProfile, Boolean(staleCached?.cloudConfirmed));
          setProfile(fallbackProfile);
          console.warn(
            'Firestore unavailable or quota reached; using cached/fallback user profile.',
          );
          return fallbackProfile;
        }
        handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
      }
    },
    [],
  );

  // 1. Firebase Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!nextUser) {
        activeAuthUidRef.current = null;
        hasClaimedSessionRef.current = false;
        bindingInFlightRef.current = false;
        bindingFailedRef.current = false;
        claimGraceUntilMsRef.current = 0;
        previousActiveDeviceIdRef.current = undefined;
        checkedWhitelistUidRef.current = null;
        ensuredProfileUidRef.current = null;
        cachedGmailTokenRef.current = null;
        setHasGmailSendToken(false);
        setUser(null);
        setProfile(null);
        setEnrollment(null);
        setIsOwner(false);
        setAccessStatus('signed_out');
        setAuthReady(true);
        return;
      }

      if (!nextUser.emailVerified || !nextUser.email) {
        activeAuthUidRef.current = null;
        hasClaimedSessionRef.current = false;
        bindingInFlightRef.current = false;
        bindingFailedRef.current = false;
        claimGraceUntilMsRef.current = 0;
        previousActiveDeviceIdRef.current = undefined;
        cachedGmailTokenRef.current = null;
        setHasGmailSendToken(false);
        setUser(nextUser);
        setProfile(null);
        setEnrollment(null);
        setIsOwner(false);
        setAccessStatus('signed_out');
        setAuthErrorCode('auth/email-not-verified');
        setAuthError(
          'Tài khoản Google chưa xác minh email. Vui lòng dùng tài khoản Google đã xác minh để đăng nhập.',
        );
        setAuthReady(true);
        return;
      }

      const isSameVerifiedUser = activeAuthUidRef.current === nextUser.uid;
      activeAuthUidRef.current = nextUser.uid;
      setUser(nextUser);

      // Avoid resetting active student/owner session if Firebase Auth re-emits the same verified UID
      if (isSameVerifiedUser) {
        setAuthReady(true);
        return;
      }

      hasClaimedSessionRef.current = false;
      bindingInFlightRef.current = false;
      bindingFailedRef.current = false;
      claimGraceUntilMsRef.current = 0;
      previousActiveDeviceIdRef.current = undefined;
      checkedWhitelistUidRef.current = null;
      ensuredProfileUidRef.current = null;
      setAuthError(null);
      setAuthErrorCode(null);

      if (isAuthorizedOwnerAccount(nextUser)) {
        setIsOwner(true);
        setEnrollment(null);
        setAccessStatus('owner');
        setAuthReady(true);
        try {
          await ensureUserProfile(nextUser, 'owner');
          ensuredProfileUidRef.current = nextUser.uid;
        } catch (err) {
          console.error('Failed syncing owner profile:', err);
        }
        return;
      }

      // Verified student account — never hold Gmail send token; enrollment listener takes over
      cachedGmailTokenRef.current = null;
      setHasGmailSendToken(false);
      setIsOwner(false);
      setAccessStatus('loading');
      setAuthReady(true);
    });
    return unsubscribe;
  }, [ensureUserProfile]);

  const userUid = user?.uid ?? null;
  const userEmail = (user?.email || '').trim().toLowerCase();
  const userEmailVerified = Boolean(user?.emailVerified);

  // 2. Live enrollment + whitelist + 2-device lock + single-session lock for students
  useEffect(() => {
    if (!authReady || !userUid || !userEmailVerified || isOwner) return;

    let cancelled = false;
    let cacheFallbackTimer: ReturnType<typeof setTimeout> | null = null;
    const uid = userUid;
    const email = userEmail;

    const clearCacheFallbackTimer = () => {
      if (cacheFallbackTimer !== null) {
        clearTimeout(cacheFallbackTimer);
        cacheFallbackTimer = null;
      }
    };

    const formatBindingFailureMessage = (
      err: unknown,
      rec?: StudentEnrollmentRecord | null,
    ): string => {
      if (isQuotaExceededError(err)) {
        return 'Hệ thống tạm đạt hạn mức miễn phí trong ngày của Firestore nên chưa thể lưu thêm thiết bị mới. Vui lòng thử lại sau hoặc báo Admin Đội chiến binh kiểm tra mục Hạn mức.';
      }
      const msg = err instanceof Error ? err.message : String(err);
      const lower = msg.toLowerCase();
      if (lower.includes('permission') || lower.includes('insufficient')) {
        const diag = rec
          ? ` [Trạng thái: ${rec.status}, thiết bị: ${rec.registeredDevices.length}/${rec.maxDevices}]`
          : '';
        return `Không đủ quyền cập nhật thiết bị cho tài khoản này (Permission denied)${diag}. Vui lòng bấm "Thử lại" hoặc báo Admin Đội chiến binh đặt lại thiết bị.`;
      }
      return 'Không thể kết nối máy chủ để đăng ký thiết bị học tập. Vui lòng kiểm tra mạng và bấm "Thử lại".';
    };

    const ensureProfileOnce = (studentName?: string) => {
      const currentUser = latestUserRef.current;
      if (currentUser && ensuredProfileUidRef.current !== uid) {
        ensuredProfileUidRef.current = uid;
        void ensureUserProfile(currentUser, 'student', studentName).catch((err) => {
          console.error('Failed syncing student profile:', err);
        });
      }
    };

    const runTransactionalBind = (rec: StudentEnrollmentRecord, allowQuotaFallback: boolean) => {
      if (bindingInFlightRef.current || bindingFailedRef.current) {
        setAccessStatus('loading');
        return;
      }
      previousActiveDeviceIdRef.current = rec.activeDeviceId;
      bindingInFlightRef.current = true;
      setAuthError(null);
      setAccessStatus('loading');

      void bindDeviceAndClaimSession(uid, currentDeviceId, currentTabSessionId)
        .then((res) => {
          if (cancelled) return;
          if (res.record) {
            setEnrollment(res.record);
          }
          if (res.ok) {
            bindingFailedRef.current = false;
            hasClaimedSessionRef.current = true;
            claimGraceUntilMsRef.current = res.skippedWrite ? 0 : Date.now() + 5000;
            setAccessStatus('approved');
            ensureProfileOnce(res.record.studentName);
          } else if (res.reason === 'device_limit_reached') {
            bindingFailedRef.current = false;
            hasClaimedSessionRef.current = false;
            setAccessStatus('device_limit_reached');
          } else if (res.reason === 'expired') {
            hasClaimedSessionRef.current = false;
            setAccessStatus('expired');
          } else {
            hasClaimedSessionRef.current = false;
            const st = res.record?.status;
            setAccessStatus(
              st === 'suspended'
                ? 'suspended'
                : st === 'rejected'
                  ? 'rejected'
                  : st === 'pending'
                    ? 'pending'
                    : 'needs_registration',
            );
          }
        })
        .catch((err) => {
          console.error('Failed binding device slot / claiming session:', err);
          if (!cancelled) {
            if (allowQuotaFallback && isQuotaExceededError(err)) {
              bindingFailedRef.current = false;
              hasClaimedSessionRef.current = true;
              claimGraceUntilMsRef.current = Date.now() + 5000;
              setAccessStatus('approved');
              ensureProfileOnce(rec.studentName);
            } else {
              bindingFailedRef.current = true;
              setAuthError(formatBindingFailureMessage(err, rec));
              setAccessStatus('loading');
            }
          }
        })
        .finally(() => {
          bindingInFlightRef.current = false;
        });
    };

    const unsub = subscribeMyEnrollment(
      uid,
      (rec, meta) => {
        if (cancelled) return;

        // Never transition access state based on unconfirmed optimistic local writes.
        if (meta.hasPendingWrites) {
          return;
        }

        if (!meta.fromCache) {
          clearCacheFallbackTimer();
        }

        const nowMs = Date.now();
        const inClaimGraceWindow =
          hasClaimedSessionRef.current && nowMs < claimGraceUntilMsRef.current;

        // Once the server snapshot confirms our device owns activeDeviceId, clear grace window immediately.
        const serverConfirmedThisDevice = Boolean(
          rec &&
            !meta.fromCache &&
            rec.status === 'approved' &&
            rec.registeredDevices.some((d) => d.deviceId === currentDeviceId) &&
            (!rec.enforceSingleSession || rec.activeDeviceId === currentDeviceId),
        );
        if (serverConfirmedThisDevice) {
          claimGraceUntilMsRef.current = 0;
        }

        // Ignore stale pre-commit or cached snapshots right after our transaction committed
        // so Machine 2 NEVER flickers approved -> session_kicked / loading while onSnapshot catches up.
        if (inClaimGraceWindow && !serverConfirmedThisDevice) {
          const isStalePreCommitEcho =
            meta.fromCache ||
            !rec ||
            rec.activeDeviceId === previousActiveDeviceIdRef.current ||
            !rec.registeredDevices.some((d) => d.deviceId === currentDeviceId);
          if (isStalePreCommitEcho) {
            return;
          }
        }

        setEnrollment(rec);

        // If a write/transaction is in flight and server has not confirmed our device yet, wait cleanly.
        if (bindingInFlightRef.current && !serverConfirmedThisDevice) {
          return;
        }

        // Case A: No enrollment doc yet -> wait for server confirmation before checking whitelist
        if (!rec) {
          if (meta.fromCache && typeof navigator !== 'undefined' && navigator.onLine) {
            setAccessStatus('loading');
            return;
          }
          hasClaimedSessionRef.current = false;
          if (checkedWhitelistUidRef.current !== uid) {
            checkedWhitelistUidRef.current = uid;
            setAccessStatus('loading');
            void fetchMyWhitelistEntry(email)
              .then(async (wl) => {
                if (cancelled) return;
                if (wl) {
                  bindingInFlightRef.current = true;
                  try {
                    await createWhitelistedEnrollment({
                      uid,
                      email,
                      fallbackDisplayName:
                        latestUserRef.current?.displayName || 'Học sinh lớp 4',
                      whitelist: wl,
                      deviceId: currentDeviceId,
                      tabSessionId: currentTabSessionId,
                    });
                    if (!cancelled) {
                      hasClaimedSessionRef.current = true;
                      bindingFailedRef.current = false;
                      claimGraceUntilMsRef.current = Date.now() + 5000;
                      setAccessStatus('approved');
                      ensureProfileOnce(wl.studentName);
                    }
                  } finally {
                    bindingInFlightRef.current = false;
                  }
                } else {
                  setAccessStatus('needs_registration');
                }
              })
              .catch((err) => {
                if (cancelled) return;
                console.error('Whitelist check failed:', err);
                setAccessStatus('needs_registration');
              });
          } else {
            setAccessStatus('needs_registration');
          }
          return;
        }

        // Case B: Pending or rejected -> check whitelist once in case teacher added Gmail afterwards
        if (rec.status === 'pending' || rec.status === 'rejected') {
          hasClaimedSessionRef.current = false;
          bindingFailedRef.current = false;
          claimGraceUntilMsRef.current = 0;
          if (checkedWhitelistUidRef.current !== `${uid}_${rec.status}`) {
            checkedWhitelistUidRef.current = `${uid}_${rec.status}`;
            void fetchMyWhitelistEntry(email)
              .then(async (wl) => {
                if (cancelled) return;
                if (wl) {
                  await activateEnrollmentFromWhitelist(uid, wl);
                } else {
                  setAccessStatus(rec.status === 'rejected' ? 'rejected' : 'pending');
                }
              })
              .catch(() => {
                if (!cancelled) {
                  setAccessStatus(rec.status === 'rejected' ? 'rejected' : 'pending');
                }
              });
          } else {
            setAccessStatus(rec.status === 'rejected' ? 'rejected' : 'pending');
          }
          return;
        }

        // Case C: Suspended by teacher
        if (rec.status === 'suspended') {
          hasClaimedSessionRef.current = false;
          bindingFailedRef.current = false;
          claimGraceUntilMsRef.current = 0;
          setAccessStatus('suspended');
          return;
        }

        // Case D: Approved -> verify expiry, device slot limit (1-2), and live single session
        if (isEnrollmentExpired(rec.expiresAtIso)) {
          hasClaimedSessionRef.current = false;
          bindingFailedRef.current = false;
          claimGraceUntilMsRef.current = 0;
          setAccessStatus('expired');
          return;
        }

        const isCurrentDeviceBound = rec.registeredDevices.some(
          (d) => d.deviceId === currentDeviceId,
        );

        // On initial entry while online, wait briefly for server snapshot before binding/claiming;
        // if WebChannel cache takes >1.8s, fall through to our server-authoritative transaction!
        if (
          !hasClaimedSessionRef.current &&
          meta.fromCache &&
          typeof navigator !== 'undefined' &&
          navigator.onLine
        ) {
          setAccessStatus('loading');
          if (cacheFallbackTimer === null && !bindingInFlightRef.current && !bindingFailedRef.current) {
            cacheFallbackTimer = setTimeout(() => {
              cacheFallbackTimer = null;
              if (cancelled || hasClaimedSessionRef.current || bindingInFlightRef.current) {
                return;
              }
              runTransactionalBind(rec, isCurrentDeviceBound);
            }, 1800);
          }
          return;
        }

        // Device not registered yet
        if (!isCurrentDeviceBound) {
          hasClaimedSessionRef.current = false;
          if (rec.registeredDevices.length >= rec.maxDevices) {
            bindingFailedRef.current = false;
            setAccessStatus('device_limit_reached');
            return;
          }
          runTransactionalBind(rec, false);
          return;
        }

        // Device IS bound -> claim single session on initial entry (skip write if this same device already owns activeDeviceId)
        if (!hasClaimedSessionRef.current) {
          const alreadyActiveOnThisDevice = rec.activeDeviceId
            ? rec.activeDeviceId === currentDeviceId
            : rec.activeSessionId === currentTabSessionId;
          if (alreadyActiveOnThisDevice || !rec.enforceSingleSession) {
            bindingFailedRef.current = false;
            hasClaimedSessionRef.current = true;
            setAccessStatus('approved');
          } else {
            runTransactionalBind(rec, true);
            return;
          }
        }

        // Already claimed session earlier on this device -> kick ONLY on a server-confirmed takeover by ANOTHER device
        const kickedByOtherDevice = rec.activeDeviceId
          ? rec.activeDeviceId !== currentDeviceId
          : Boolean(rec.activeSessionId && rec.activeSessionId !== currentTabSessionId);
        if (!meta.fromCache && rec.enforceSingleSession && kickedByOtherDevice) {
          setAccessStatus('session_kicked');
          return;
        }

        setAccessStatus('approved');
        ensureProfileOnce(rec.studentName);
      },
      (err) => {
        if (cancelled) return;
        console.error('Enrollment listener error:', err);
        setAuthError(
          'Không thể kiểm tra trạng thái đăng ký học sinh. Vui lòng kiểm tra kết nối mạng.',
        );
      },
    );

    return () => {
      cancelled = true;
      clearCacheFallbackTimer();
      unsub();
    };
  }, [
    authReady,
    currentDeviceId,
    currentTabSessionId,
    ensureUserProfile,
    isOwner,
    userEmail,
    userEmailVerified,
    userUid,
  ]);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
    setAuthErrorCode(null);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    setAuthError(null);
    setAuthErrorCode(null);
    try {
      await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
    } catch (error) {
      const formatted = formatFirebaseAuthError(error);
      if (formatted) {
        console.error('Google Popup Sign-In error:', formatted.code, error);
        setAuthErrorCode(formatted.code);
        setAuthError(formatted.message);
      }
    } finally {
      setIsSigningIn(false);
    }
  }, [isSigningIn]);

  const signInWithGoogleAsOwner = useCallback(async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    setAuthError(null);
    setAuthErrorCode(null);
    try {
      const result = await signInWithPopup(
        auth,
        ownerGmailProvider,
        browserPopupRedirectResolver,
      );
      if (isAuthorizedOwnerAccount(result.user)) {
        const oauthCred = GoogleAuthProvider.credentialFromResult(result);
        if (oauthCred?.accessToken) {
          cachedGmailTokenRef.current = oauthCred.accessToken;
          setHasGmailSendToken(true);
        }
      }
    } catch (error) {
      const formatted = formatFirebaseAuthError(error);
      if (formatted) {
        console.error('Owner Google Popup Sign-In error:', formatted.code, error);
        setAuthErrorCode(formatted.code);
        setAuthError(formatted.message);
      }
    } finally {
      setIsSigningIn(false);
    }
  }, [isSigningIn]);

  const connectGmailForSending = useCallback(async (): Promise<string | null> => {
    try {
      const result = await signInWithPopup(
        auth,
        ownerGmailProvider,
        browserPopupRedirectResolver,
      );
      if (!isAuthorizedOwnerAccount(result.user)) {
        return null;
      }
      const oauthCred = GoogleAuthProvider.credentialFromResult(result);
      const token = oauthCred?.accessToken ?? null;
      if (token) {
        cachedGmailTokenRef.current = token;
        setHasGmailSendToken(true);
      }
      return token;
    } catch (error) {
      const formatted = formatFirebaseAuthError(error);
      if (formatted) {
        throw new Error(formatted.message);
      }
      return null;
    }
  }, []);

  const getGmailAccessToken = useCallback(() => cachedGmailTokenRef.current, []);

  const clearGmailAccessToken = useCallback(() => {
    cachedGmailTokenRef.current = null;
    setHasGmailSendToken(false);
  }, []);

  const signInWithGoogleRedirect = useCallback(async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    setAuthError(null);
    setAuthErrorCode(null);
    try {
      await signInWithRedirect(auth, googleProvider, browserPopupRedirectResolver);
    } catch (error) {
      const formatted = formatFirebaseAuthError(error);
      if (formatted) {
        console.error('Google Redirect Sign-In error:', formatted.code, error);
        setAuthErrorCode(formatted.code);
        setAuthError(formatted.message);
      }
      setIsSigningIn(false);
    }
  }, [isSigningIn]);

  const enterGuestMode = useCallback(() => {
    setGuestOptedOutToLogin(false);
    setIsGuestMode(true);
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem('vqtt_guest_mode_active_v1', '1');
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const exitGuestMode = useCallback(() => {
    setGuestOptedOutToLogin(true);
    setIsGuestMode(false);
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem('vqtt_guest_mode_active_v1');
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    setAuthErrorCode(null);
    setGuestOptedOutToLogin(true);
    setIsGuestMode(false);
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem('vqtt_guest_mode_active_v1');
      } catch {
        // Ignore
      }
    }
    activeAuthUidRef.current = null;
    cachedGmailTokenRef.current = null;
    setHasGmailSendToken(false);
    hasClaimedSessionRef.current = false;
    bindingInFlightRef.current = false;
    bindingFailedRef.current = false;
    claimGraceUntilMsRef.current = 0;
    previousActiveDeviceIdRef.current = undefined;
    // Phase 2 (P1-3): Wipe all Admin PII/draft caches & private per-user caches on shared computers
    invalidateAdminSimulationsCache();
    invalidateAdminLearningResourcesCache();
    clearAdminStudentProgressMemoryCache();
    try {
      await clearSensitiveSessionCaches(isSensitiveIdbCacheKey, isSensitiveLocalStorageKey);
    } catch {
      // Never block sign-out if IndexedDB is unavailable
    }
    await firebaseSignOut(auth);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (auth.currentUser) {
      await ensureUserProfile(
        auth.currentUser,
        isOwner ? 'owner' : 'student',
        enrollment?.studentName,
        true,
      );
    }
  }, [enrollment?.studentName, ensureUserProfile, isOwner]);

  const submitRegistration = useCallback(
    async (data: { studentName: string; className: string; parentPhone?: string }) => {
      if (!user || !user.email) {
        throw new Error('Vui lòng đăng nhập bằng tài khoản Google trước.');
      }
      await submitStudentRegistration({
        uid: user.uid,
        email: user.email,
        studentName: data.studentName,
        className: data.className,
        parentPhone: data.parentPhone,
        existingEnrollment: enrollment,
      });
    },
    [enrollment, user],
  );

  const reclaimActiveSession = useCallback(async () => {
    const uid = user?.uid || enrollment?.uid;
    if (!uid) return;
    previousActiveDeviceIdRef.current = enrollment?.activeDeviceId;
    bindingInFlightRef.current = true;
    bindingFailedRef.current = false;
    setAuthError(null);
    try {
      const res = await bindDeviceAndClaimSession(
        uid,
        currentDeviceId,
        currentTabSessionId,
      );
      if (res.record) {
        setEnrollment(res.record);
      }
      if (res.ok) {
        hasClaimedSessionRef.current = true;
        claimGraceUntilMsRef.current = res.skippedWrite ? 0 : Date.now() + 5000;
        setAccessStatus('approved');
      } else if (res.reason === 'device_limit_reached') {
        hasClaimedSessionRef.current = false;
        setAccessStatus('device_limit_reached');
      } else if (res.reason === 'expired') {
        hasClaimedSessionRef.current = false;
        setAccessStatus('expired');
      } else {
        hasClaimedSessionRef.current = false;
        setAccessStatus(res.record?.status === 'suspended' ? 'suspended' : 'pending');
      }
    } finally {
      bindingInFlightRef.current = false;
    }
  }, [currentDeviceId, currentTabSessionId, enrollment?.activeDeviceId, enrollment?.uid, user?.uid]);

  const retryDeviceBinding = useCallback(async () => {
    const uid = user?.uid || enrollment?.uid;
    if (!uid) {
      if (typeof window !== 'undefined') window.location.reload();
      return;
    }
    previousActiveDeviceIdRef.current = enrollment?.activeDeviceId;
    bindingFailedRef.current = false;
    bindingInFlightRef.current = true;
    setAuthError(null);
    setAccessStatus('loading');
    try {
      const res = await bindDeviceAndClaimSession(
        uid,
        currentDeviceId,
        currentTabSessionId,
      );
      if (res.record) {
        setEnrollment(res.record);
      }
      if (res.ok) {
        hasClaimedSessionRef.current = true;
        claimGraceUntilMsRef.current = res.skippedWrite ? 0 : Date.now() + 5000;
        setAccessStatus('approved');
      } else if (res.reason === 'device_limit_reached') {
        hasClaimedSessionRef.current = false;
        setAccessStatus('device_limit_reached');
      } else if (res.reason === 'expired') {
        hasClaimedSessionRef.current = false;
        setAccessStatus('expired');
      } else {
        hasClaimedSessionRef.current = false;
        setAccessStatus(res.record?.status === 'suspended' ? 'suspended' : 'pending');
      }
    } catch (err) {
      console.error('Retry device binding failed:', err);
      bindingFailedRef.current = true;
      setAuthError(
        isQuotaExceededError(err)
          ? 'Hệ thống tạm đạt hạn mức miễn phí trong ngày của Firestore nên chưa thể lưu thêm thiết bị mới. Vui lòng thử lại sau hoặc báo Admin Đội chiến binh.'
          : 'Không thể đăng ký thiết bị học tập. Vui lòng kiểm tra kết nối mạng và thử lại.',
      );
      setAccessStatus('loading');
    } finally {
      bindingInFlightRef.current = false;
    }
  }, [currentDeviceId, currentTabSessionId, enrollment?.activeDeviceId, enrollment?.uid, user?.uid]);

  const lastUserStatsCloudWriteRef = useRef<number>(0);

  const updateLearnerStats = useCallback(
    async (deltaXp: number, isPerfect: boolean) => {
      if (!user || !user.emailVerified) return;
      const userRef = doc(db, 'users', user.uid);
      let baseProfile = profile;
      if (!baseProfile) {
        baseProfile = await ensureUserProfile(
          user,
          isOwner ? 'owner' : 'student',
          enrollment?.studentName,
          false,
        );
      }
      if (!baseProfile) return;

      const boundedDeltaXp = Math.min(2000, Math.max(0, Math.round(deltaXp)));
      const nextXp = Math.min(10000000, baseProfile.totalXp + boundedDeltaXp);
      const nextCompleted = baseProfile.completedSessions + 1;
      const nextPerfect = baseProfile.perfectSessions + (isPerfect ? 1 : 0);
      const nextProfile: UserProfileRecord = {
        ...baseProfile,
        totalXp: nextXp,
        completedSessions: nextCompleted,
        perfectSessions: nextPerfect,
      };

      // Always update local state & IndexedDB cache immediately (0 Firestore writes)
      setProfile(nextProfile);
      setCachedEnvelopeSync(`vqtt_user_profile_cache_v2_${user.uid}`, {
        data: nextProfile,
        cloudConfirmed: true,
      });
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(
            `vqtt_user_profile_cache_v1_${user.uid}`,
            JSON.stringify({ fetchedAtMs: Date.now(), cloudConfirmed: true, data: nextProfile }),
          );
        } catch {
          // Ignore
        }
      }

      // Quota optimization: playerProfiles/{uid} already receives immediate authoritative XP/Stars sync.
      // Throttle secondary mirror writes to users/{uid} to at most once every 6 hours (persisted in IndexedDB across reloads!).
      const USER_STATS_MIRROR_TTL_MS = 6 * 60 * 60 * 1000;
      const throttleKey = `vqtt_user_stats_write_ts_v1_${user.uid}`;
      const now = Date.now();
      let lastWriteMs = lastUserStatsCloudWriteRef.current;
      if (lastWriteMs === 0) {
        const storedTs = await getCachedEnvelope<number>(throttleKey, {
          ttlMs: USER_STATS_MIRROR_TTL_MS,
        });
        if (typeof storedTs?.data === 'number' && storedTs.data > 0) {
          lastWriteMs = storedTs.data;
          lastUserStatsCloudWriteRef.current = lastWriteMs;
        }
      }
      if (now - lastWriteMs < USER_STATS_MIRROR_TTL_MS) {
        return;
      }
      lastUserStatsCloudWriteRef.current = now;
      setCachedEnvelopeSync(throttleKey, now);

      try {
        await updateDoc(userRef, {
          totalXp: nextXp,
          completedSessions: nextCompleted,
          perfectSessions: nextPerfect,
          updatedAt: serverTimestamp(),
        });
        trackFirestoreWrite('profile', 1, 'Cập nhật thống kê users/{uid}');
      } catch (error) {
        if (isQuotaExceededError(error)) {
          console.warn(
            'Firestore daily quota reached; learner stats saved locally until quota resets.',
          );
          return;
        }
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [enrollment?.studentName, ensureUserProfile, isOwner, profile, user],
  );

  const isRegisteredMember =
    authReady && (isOwner || accessStatus === 'approved');

  // Auto-exit Guest Mode once the user becomes a verified registered member or owner
  useEffect(() => {
    if (isRegisteredMember && isGuestMode) {
      exitGuestMode();
    }
  }, [exitGuestMode, isGuestMode, isRegisteredMember]);

  const effectiveGuestMode = authReady && !isRegisteredMember && isGuestMode;
  const canAccessApp = isRegisteredMember || effectiveGuestMode;

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        enrollment,
        accessStatus,
        isRegisteredMember,
        isGuestMode: effectiveGuestMode,
        guestOptedOutToLogin,
        canAccessApp,
        enterGuestMode,
        exitGuestMode,
        currentDeviceId,
        currentTabSessionId,
        authReady,
        isOwner,
        isSigningIn,
        connectionState,
        authError,
        authErrorCode,
        clearAuthError,
        signInWithGoogle,
        signInWithGoogleAsOwner,
        signInWithGoogleRedirect,
        hasGmailSendToken,
        getGmailAccessToken,
        clearGmailAccessToken,
        connectGmailForSending,
        signOut,
        refreshProfile,
        submitRegistration,
        reclaimActiveSession,
        retryDeviceBinding,
        updateLearnerStats,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
