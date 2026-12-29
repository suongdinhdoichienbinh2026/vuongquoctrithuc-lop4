import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  Firestore,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';
import { trackFirestoreQuotaExceeded, trackFirestoreRead } from './quotaMonitor';

export const OWNER_EMAIL = 'suongdinh1502@gmail.com';

const app = initializeApp(firebaseConfig);
const FIRESTORE_DATABASE_ID =
  (firebaseConfig as { firestoreDatabaseId?: string }).firestoreDatabaseId ||
  'ai-studio-a3cefcb0-264a-4a87-9b4a-74ed7738939d';

function createCachedFirestore(): Firestore {
  try {
    return initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
          cacheSizeBytes: 100 * 1024 * 1024, // 100 MB persistent IndexedDB cache across browser tabs
        }),
      },
      FIRESTORE_DATABASE_ID,
    );
  } catch {
    return getFirestore(app, FIRESTORE_DATABASE_ID);
  }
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
