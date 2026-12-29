import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  DocumentData,
  DocumentReference,
  DocumentSnapshot,
  Firestore,
  Query,
  QuerySnapshot,
  doc,
  getDoc,
  getDocFromCache,
  getDocFromServer,
  getDocs,
  getDocsFromCache,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  persistentSingleTabManager,
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';
import { trackFirestoreQuotaExceeded, trackFirestoreRead } from './quotaMonitor';

export const OWNER_EMAIL = 'suongdinh1502@gmail.com';

const app = initializeApp(firebaseConfig);
const FIRESTORE_DATABASE_ID =
  (firebaseConfig as { firestoreDatabaseId?: string }).firestoreDatabaseId ||
  'ai-studio-a3cefcb0-264a-4a87-9b4a-74ed7738939d';

export type FirestorePersistenceMode =
  | 'multi-tab-indexeddb'
  | 'single-tab-indexeddb'
  | 'memory-fallback';

let activePersistenceMode: FirestorePersistenceMode = 'memory-fallback';

function createCachedFirestore(): Firestore {
  const cacheSizeBytes = 100 * 1024 * 1024; // 100 MB bounded IndexedDB cache (safe for mobile & tablets)
  try {
    const instance = initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
          cacheSizeBytes,
        }),
      },
      FIRESTORE_DATABASE_ID,
    );
    activePersistenceMode = 'multi-tab-indexeddb';
    return instance;
  } catch {
    try {
      const instance = initializeFirestore(
        app,
        {
          localCache: persistentLocalCache({
            tabManager: persistentSingleTabManager({ forceOwnership: true }),
            cacheSizeBytes,
          }),
        },
        FIRESTORE_DATABASE_ID,
      );
      activePersistenceMode = 'single-tab-indexeddb';
      return instance;
    } catch {
      activePersistenceMode = 'memory-fallback';
      return getFirestore(app, FIRESTORE_DATABASE_ID);
    }
  }
}

export function getFirestorePersistenceMode(): FirestorePersistenceMode {
  return activePersistenceMode;
}

/**
 * Cache-First Firestore Document Read:
 * Attempts to serve directly from Firestore SDK's local IndexedDB cache (0 billable server reads)
 * before falling back to a live server `getDoc()` on cache miss.
 * Ideal for versioned or immutable documents (e.g., simulation HTML bodies).
 */
export async function getDocCacheFirst<T = DocumentData>(
  ref: DocumentReference<T>,
): Promise<{ snap: DocumentSnapshot<T>; fromLocalCache: boolean }> {
  try {
    const cached = await getDocFromCache(ref);
    if (cached.exists()) {
      return { snap: cached, fromLocalCache: true };
    }
  } catch {
    // Cache miss or persistence unavailable — fall back to network read
  }
  const snap = await getDoc(ref);
  return { snap, fromLocalCache: Boolean(snap.metadata?.fromCache) };
}

/**
 * Cache-First Firestore Query Read:
 * Serves non-empty results from Firestore SDK's local IndexedDB cache (0 billable server reads)
 * before falling back to a live `getDocs()` query on cache miss.
 */
export async function getDocsCacheFirst<T = DocumentData>(
  q: Query<T>,
): Promise<{ snap: QuerySnapshot<T>; fromLocalCache: boolean }> {
  try {
    const cached = await getDocsFromCache(q);
    if (!cached.empty) {
      return { snap: cached, fromLocalCache: true };
    }
  } catch {
    // Cache miss — fall back to network query
  }
  const snap = await getDocs(q);
  return { snap, fromLocalCache: Boolean(snap.metadata?.fromCache) };
}

export const db = createCachedFirestore();
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const GMAIL_SCOPES = ['https://www.googleapis.com/auth/gmail.send'] as const;
export const SHEETS_SCOPES = ['https://www.googleapis.com/auth/spreadsheets'] as const;
export const WORKSPACE_REPORT_SCOPES = [
  'https://www.googleapis.com/auth/gmail.send',
  'https://www.googleapis.com/auth/spreadsheets',
] as const;

export const ownerGmailProvider = new GoogleAuthProvider();
ownerGmailProvider.setCustomParameters({ prompt: 'select_account' });
for (const scope of WORKSPACE_REPORT_SCOPES) {
  ownerGmailProvider.addScope(scope);
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function isQuotaExceededError(error: unknown): boolean {
  if (!error) return false;
  const code = String((error as { code?: string })?.code ?? '').toLowerCase();
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  const matched =
    code.includes('resource-exhausted') ||
    msg.includes('quota exceeded') ||
    msg.includes('resource-exhausted') ||
    msg.includes('free daily');
  if (matched) {
    trackFirestoreQuotaExceeded(error instanceof Error ? error.message : String(error));
  }
  return matched;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  isQuotaExceededError(error);
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export type ConnectionState = 'checking' | 'connected' | 'offline';

let cachedConnectionState: ConnectionState = 'checking';

const CONN_CHECK_LS_KEY = 'vqtt_conn_checked_ts_v2';
const CONN_CHECK_TTL_MS = 24 * 60 * 60 * 1000;

export async function testConnection(): Promise<ConnectionState> {
  if (typeof window !== 'undefined') {
    try {
      const rawTs = window.localStorage.getItem(CONN_CHECK_LS_KEY);
      const checkedAt = rawTs ? Number(rawTs) : 0;
      if (checkedAt > 0 && Date.now() - checkedAt < CONN_CHECK_TTL_MS) {
        cachedConnectionState = 'connected';
        return cachedConnectionState;
      }
    } catch {
      // Ignore storage errors
    }
  }
  try {
    trackFirestoreRead('profile', 1);
    await getDocFromServer(doc(db, 'test', 'connection'));
    cachedConnectionState = 'connected';
  } catch (error) {
    isQuotaExceededError(error);
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
      cachedConnectionState = 'offline';
    } else {
      // Permission denied or quota response on /test/connection still proves server connectivity
      cachedConnectionState = 'connected';
    }
  }
  if (cachedConnectionState === 'connected' && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONN_CHECK_LS_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  }
  return cachedConnectionState;
}

export function getFirebaseProjectInfo() {
  return {
    projectId: firebaseConfig.projectId,
    databaseId: FIRESTORE_DATABASE_ID,
  };
}
