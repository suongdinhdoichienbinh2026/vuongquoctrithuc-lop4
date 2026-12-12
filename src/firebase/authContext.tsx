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
  googleProvider,
  ownerGmailProvider,
  OWNER_EMAIL,
  OperationType,
  handleFirestoreError,
  isQuotaExceededError,
  testConnection,
  ConnectionState,
} from './config';
import { getOrCreateDeviceId, getOrCreateTabSessionId } from './deviceId';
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
  canAccessApp: boolean;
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

  // Strictly in-memory Gmail OAuth access token (never stored in localStorage/sessionStorage)
  const cachedGmailTokenRef = useRef<string | null>(null);

  const [currentDeviceId] = useState<string>(() => getOrCreateDeviceId());
  const [currentTabSessionId] = useState<string>(() => getOrCreateTabSessionId());

  // Guards to avoid duplicate writes inside onSnapshot callbacks
  const hasClaimedSessionRef = useRef<boolean>(false);
  const bindingInFlightRef = useRef<boolean>(false);
  const checkedWhitelistUidRef = useRef<string | null>(null);
  const ensuredProfileUidRef = useRef<string | null>(null);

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
    ) => {
      const uid = firebaseUser.uid;
      const cacheKey = `vqtt_user_profile_cache_v1_${uid}`;
      const PROFILE_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

      const readCachedProfile = (): UserProfileRecord | null => {
        if (typeof window === 'undefined') return null;
        try {
          const raw = window.localStorage.getItem(cacheKey);
          if (!raw) return null;
          const parsed = JSON.parse(raw) as {
            fetchedAtMs: number;
            data: UserProfileRecord;
          };
          if (parsed && parsed.data && parsed.data.uid === uid) {
            return parsed.data;
          }
        } catch {
          // Ignore storage errors
        }
        return null;
      };

      const writeCachedProfile = (rec: UserProfileRecord) => {
        if (typeof window === 'undefined') return;
        try {
          window.localStorage.setItem(
            cacheKey,
            JSON.stringify({ fetchedAtMs: Date.now(), data: rec }),
          );
        } catch {
          // Ignore storage errors
        }
      };

      if (!forceRefresh && typeof window !== 'undefined') {
        try {
          const raw = window.localStorage.getItem(cacheKey);
          if (raw) {
            const parsed = JSON.parse(raw) as {
              fetchedAtMs: number;
              data: UserProfileRecord;
            };
            if (
              parsed?.data?.uid === uid &&
              Date.now() - parsed.fetchedAtMs < PROFILE_CACHE_TTL_MS
            ) {
              setProfile(parsed.data);
              return;
            }
          }
        } catch {
          // Ignore
        }
      }

      const fallbackDisplayName = (
        preferredName ||
        firebaseUser.displayName ||
        (role === 'owner' ? 'Chủ sở hữu' : 'Học sinh lớp 4')
      ).slice(0, 100);

      const userRef = doc(db, 'users', uid);
      try {
        const snap = await getDoc(userRef);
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
          writeCachedProfile(created);
          setProfile(created);
        }
      } catch (error) {
        if (isQuotaExceededError(error)) {
          const fallbackProfile: UserProfileRecord = readCachedProfile() ?? {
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
          setProfile(fallbackProfile);
          console.warn(
            'Firestore daily quota reached; using cached/fallback user profile until quota resets.',
          );
          return;
        }
        handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
      }
    },
    [],
  );

  // 1. Firebase Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      hasClaimedSessionRef.current = false;
      bindingInFlightRef.current = false;
      checkedWhitelistUidRef.current = null;
      ensuredProfileUidRef.current = null;

      if (!nextUser) {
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

      setUser(nextUser);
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

  // 2. Live enrollment + whitelist + 2-device lock + single-session lock for students
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || isOwner) return;

    let cancelled = false;
    const uid = user.uid;
    const email = (user.email || '').trim().toLowerCase();

    const unsub = subscribeMyEnrollment(
      uid,
      (rec) => {
        if (cancelled) return;
        setEnrollment(rec);

        // Case A: No enrollment doc yet -> check Gmail whitelist once
        if (!rec) {
          hasClaimedSessionRef.current = false;
          if (checkedWhitelistUidRef.current !== uid) {
            checkedWhitelistUidRef.current = uid;
            setAccessStatus('loading');
            void fetchMyWhitelistEntry(email)
              .then(async (wl) => {
                if (cancelled) return;
                if (wl) {
                  hasClaimedSessionRef.current = true;
                  await createWhitelistedEnrollment({
                    uid,
                    email,
                    fallbackDisplayName: user.displayName || 'Học sinh lớp 4',
                    whitelist: wl,
                  });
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
          setAccessStatus('suspended');
          return;
        }

        // Case D: Approved -> verify expiry, device slot limit (1-2), and live single session
        if (isEnrollmentExpired(rec.expiresAtIso)) {
          hasClaimedSessionRef.current = false;
          setAccessStatus('expired');
          return;
        }

        const isCurrentDeviceBound = rec.registeredDevices.some(
          (d) => d.deviceId === currentDeviceId,
        );

        // Device not registered yet
        if (!isCurrentDeviceBound) {
          hasClaimedSessionRef.current = false;
          if (rec.registeredDevices.length >= rec.maxDevices) {
            setAccessStatus('device_limit_reached');
            return;
          }
          if (!bindingInFlightRef.current) {
            bindingInFlightRef.current = true;
            setAccessStatus('loading');
            void bindDeviceAndClaimSession(rec)
              .then((res) => {
                if (cancelled) return;
                if (res.ok) {
                  hasClaimedSessionRef.current = true;
                } else {
                  setAccessStatus('device_limit_reached');
                }
              })
              .catch((err) => {
                console.error('Failed binding device slot:', err);
                if (!cancelled) {
                  setAuthError('Không thể đăng ký thiết bị học tập. Vui lòng thử tải lại trang.');
                }
              })
              .finally(() => {
                bindingInFlightRef.current = false;
              });
          }
          return;
        }

        // Device IS bound -> claim single session on initial entry (skip redundant write if this same device already owns activeDeviceId)
        if (!hasClaimedSessionRef.current) {
          const alreadyActiveOnThisDevice = rec.activeDeviceId
            ? rec.activeDeviceId === currentDeviceId
            : rec.activeSessionId === currentTabSessionId;
          if (alreadyActiveOnThisDevice) {
            hasClaimedSessionRef.current = true;
            setAccessStatus('approved');
          } else if (!bindingInFlightRef.current) {
            bindingInFlightRef.current = true;
            void bindDeviceAndClaimSession(rec)
              .then((res) => {
                if (cancelled) return;
                if (res.ok) {
                  hasClaimedSessionRef.current = true;
                  setAccessStatus('approved');
                } else {
                  setAccessStatus('device_limit_reached');
                }
              })
              .catch((err) => {
                console.error('Failed claiming active session:', err);
                if (!cancelled) {
                  setAuthError(
                    'Không thể kích hoạt phiên học trên thiết bị này. Vui lòng thử tải lại trang.',
                  );
                }
              })
              .finally(() => {
                bindingInFlightRef.current = false;
              });
          }
          return;
        }

        // Already claimed session earlier on this device -> kick only if ANOTHER device took over
        const kickedByOtherDevice = rec.activeDeviceId
          ? rec.activeDeviceId !== currentDeviceId
          : Boolean(rec.activeSessionId && rec.activeSessionId !== currentTabSessionId);
        if (rec.enforceSingleSession && kickedByOtherDevice) {
          setAccessStatus('session_kicked');
          return;
        }

        setAccessStatus('approved');

        // Ensure student's /users/{uid} profile doc exists once approved
        if (ensuredProfileUidRef.current !== uid) {
          ensuredProfileUidRef.current = uid;
          void ensureUserProfile(user, 'student', rec.studentName).catch((err) => {
            console.error('Failed syncing student profile:', err);
          });
        }
      },
      (err) => {
        if (cancelled) return;
        console.error('Enrollment listener error:', err);
        setAuthError('Không thể kiểm tra trạng thái đăng ký học sinh. Vui lòng kiểm tra kết nối mạng.');
      },
    );

    return () => {
      cancelled = true;
      unsub();
    };
  }, [authReady, currentDeviceId, currentTabSessionId, ensureUserProfile, isOwner, user]);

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

  const signOut = useCallback(async () => {
    setAuthError(null);
    setAuthErrorCode(null);
    cachedGmailTokenRef.current = null;
    setHasGmailSendToken(false);
    hasClaimedSessionRef.current = false;
    bindingInFlightRef.current = false;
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
    if (!enrollment || enrollment.status !== 'approved') return;
    bindingInFlightRef.current = true;
    try {
      const res = await bindDeviceAndClaimSession(enrollment);
      if (res.ok) {
        hasClaimedSessionRef.current = true;
        setAccessStatus('approved');
      } else {
        setAccessStatus('device_limit_reached');
      }
    } finally {
      bindingInFlightRef.current = false;
    }
  }, [enrollment]);

  const updateLearnerStats = useCallback(
    async (deltaXp: number, isPerfect: boolean) => {
      if (!user || !profile || !user.emailVerified) return;
      const nextXp = Math.min(
        10000000,
        profile.totalXp + Math.max(0, Math.round(deltaXp)),
      );
      const nextCompleted = profile.completedSessions + 1;
      const nextPerfect = profile.perfectSessions + (isPerfect ? 1 : 0);
      const userRef = doc(db, 'users', user.uid);
      const nextProfile: UserProfileRecord = {
        ...profile,
        totalXp: nextXp,
        completedSessions: nextCompleted,
        perfectSessions: nextPerfect,
      };
      try {
        await updateDoc(userRef, {
          totalXp: nextXp,
          completedSessions: nextCompleted,
          perfectSessions: nextPerfect,
          updatedAt: serverTimestamp(),
        });
        setProfile(nextProfile);
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(
              `vqtt_user_profile_cache_v1_${user.uid}`,
              JSON.stringify({ fetchedAtMs: Date.now(), data: nextProfile }),
            );
          } catch {
            // Ignore
          }
        }
      } catch (error) {
        if (isQuotaExceededError(error)) {
          setProfile(nextProfile);
          console.warn(
            'Firestore daily quota reached; learner stats saved locally until quota resets.',
          );
          return;
        }
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [profile, user],
  );

  const canAccessApp =
    authReady && (isOwner || accessStatus === 'approved');

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        enrollment,
        accessStatus,
        canAccessApp,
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
