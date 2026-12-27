/**
 * Unified Multi-Tier Persistent Cache for Firestore Client Data
 * -------------------------------------------------------------
 * L1: Fast in-memory Map (0ms synchronous access within the tab)
 * L2: IndexedDB (`vqtt_firestore_cache_v1`) — handles large datasets (10–100+ MB)
 *     without hitting localStorage's ~5 MB QuotaExceededError silent truncation.
 *
 * Also provides:
 * - Single-flight (in-flight) request deduplication so concurrent callers share 1 Firestore query.
 * - TTL & versionKey freshness validation.
 * - Write-through local patching so mutations update caches with 0 Firestore re-reads.
 */

export interface PersistentCacheEnvelope<T = unknown> {
  key: string;
  data: T;
  fetchedAtMs: number;
  lastProbedAtMs?: number;
  versionKey?: string;
}

export interface CacheReadOptions {
  ttlMs?: number;
  expectedVersion?: string;
  allowStale?: boolean;
}

export interface CacheWriteOptions {
  versionKey?: string;
  fetchedAtMs?: number;
  lastProbedAtMs?: number;
}

export interface FetchWithCacheOptions<T> {
  ttlMs: number;
  expectedVersion?: string;
  forceRefresh?: boolean;
  /** Return false to skip persisting a result (e.g. transient empty fallback on offline error). */
  shouldCache?: (value: T) => boolean;
}

const IDB_NAME = 'vqtt_firestore_cache_v1';
const IDB_VERSION = 1;
const IDB_STORE = 'entries';

const l1Cache = new Map<string, PersistentCacheEnvelope<unknown>>();
const inflightMap = new Map<string, Promise<unknown>>();
let idbOpenPromise: Promise<IDBDatabase | null> | null = null;

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function openCacheDb(): Promise<IDBDatabase | null> {
  if (!hasIndexedDb()) return Promise.resolve(null);
  if (idbOpenPromise) return idbOpenPromise;

  idbOpenPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => {
          db.close();
          idbOpenPromise = null;
        };
        resolve(db);
      };
      req.onerror = () => {
        idbOpenPromise = null;
        resolve(null);
      };
      req.onblocked = () => {
        resolve(null);
      };
    } catch {
      idbOpenPromise = null;
      resolve(null);
    }
  });

  return idbOpenPromise;
}

async function idbGet(key: string): Promise<PersistentCacheEnvelope<unknown> | null> {
  const db = await openCacheDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        const res = req.result as PersistentCacheEnvelope<unknown> | undefined;
        resolve(res && typeof res.fetchedAtMs === 'number' ? res : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut(entry: PersistentCacheEnvelope<unknown>): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbDelete(key: string): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbDeleteByPrefix(prefix: string): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) return;
        const k = String(cursor.key);
        if (k.startsWith(prefix)) {
          cursor.delete();
        }
        cursor.continue();
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbClearAll(): Promise<void> {
  const db = await openCacheDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbGetAllKeys(): Promise<string[]> {
  const db = await openCacheDb();
  if (!db) return Array.from(l1Cache.keys());
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAllKeys();
      req.onsuccess = () => {
        resolve((req.result || []).map((k) => String(k)));
      };
      req.onerror = () => resolve(Array.from(l1Cache.keys()));
    } catch {
      resolve(Array.from(l1Cache.keys()));
    }
  });
}

function isEnvelopeFresh(
  entry: PersistentCacheEnvelope<unknown> | null | undefined,
  options?: CacheReadOptions,
): boolean {
  if (!entry) return false;
  if (options?.allowStale) return true;
  if (
    options?.expectedVersion !== undefined &&
    entry.versionKey !== options.expectedVersion
  ) {
    return false;
  }
  if (typeof options?.ttlMs === 'number' && options.ttlMs >= 0) {
    if (Date.now() - entry.fetchedAtMs >= options.ttlMs) {
      return false;
    }
  }
  return true;
}

/**
 * Synchronous L1-only read (0ms). Returns null if not yet hydrated into L1 or expired.
 */
export function getCachedEnvelopeSync<T>(
  key: string,
  options?: CacheReadOptions,
): PersistentCacheEnvelope<T> | null {
  const entry = l1Cache.get(key);
  if (!isEnvelopeFresh(entry, options)) return null;
  return entry as PersistentCacheEnvelope<T>;
}

/**
 * Reads from L1 memory first, then L2 IndexedDB, hydrating L1 on hit.
 */
export async function getCachedEnvelope<T>(
  key: string,
  options?: CacheReadOptions,
): Promise<PersistentCacheEnvelope<T> | null> {
  const mem = l1Cache.get(key);
  if (isEnvelopeFresh(mem, options)) {
    return mem as PersistentCacheEnvelope<T>;
  }

  const stored = await idbGet(key);
  if (stored) {
    l1Cache.set(key, stored);
    if (isEnvelopeFresh(stored, options)) {
      return stored as PersistentCacheEnvelope<T>;
    }
  }

  return null;
}

export async function getCachedValue<T>(
  key: string,
  options?: CacheReadOptions,
): Promise<T | null> {
  const env = await getCachedEnvelope<T>(key, options);
  return env ? env.data : null;
}

/**
 * Writes to L1 immediately and persists asynchronously to L2 IndexedDB.
 */
export async function setCachedEnvelope<T>(
  key: string,
  data: T,
  options?: CacheWriteOptions,
): Promise<PersistentCacheEnvelope<T>> {
  const now = options?.fetchedAtMs ?? Date.now();
  const envelope: PersistentCacheEnvelope<T> = {
    key,
    data,
    fetchedAtMs: now,
    lastProbedAtMs: options?.lastProbedAtMs,
    versionKey: options?.versionKey,
  };
  l1Cache.set(key, envelope as PersistentCacheEnvelope<unknown>);
  await idbPut(envelope as PersistentCacheEnvelope<unknown>);
  return envelope;
}

/**
 * Synchronous L1 write + fire-and-forget L2 IndexedDB persistence.
 */
export function setCachedEnvelopeSync<T>(
  key: string,
  data: T,
  options?: CacheWriteOptions,
): PersistentCacheEnvelope<T> {
  const now = options?.fetchedAtMs ?? Date.now();
  const envelope: PersistentCacheEnvelope<T> = {
    key,
    data,
    fetchedAtMs: now,
    lastProbedAtMs: options?.lastProbedAtMs,
    versionKey: options?.versionKey,
  };
  l1Cache.set(key, envelope as PersistentCacheEnvelope<unknown>);
  void idbPut(envelope as PersistentCacheEnvelope<unknown>);
  return envelope;
}

/**
 * Write-through patch: updates existing L1/L2 cached value in-place with 0 Firestore reads.
 */
export async function patchCachedValue<T>(
  key: string,
  updater: (prev: T) => T,
): Promise<T | null> {
  const existing = await getCachedEnvelope<T>(key, { allowStale: true });
  if (!existing) return null;
  const next = updater(existing.data);
  await setCachedEnvelope<T>(key, next, {
    fetchedAtMs: Date.now(),
    lastProbedAtMs: existing.lastProbedAtMs,
    versionKey: existing.versionKey,
  });
  return next;
}

export function deleteCachedEntry(key: string): void {
  l1Cache.delete(key);
  inflightMap.delete(key);
  void idbDelete(key);
}

export function deleteCachedEntriesByPrefix(prefix: string): void {
  for (const k of Array.from(l1Cache.keys())) {
    if (k.startsWith(prefix)) l1Cache.delete(k);
  }
  for (const k of Array.from(inflightMap.keys())) {
    if (k.startsWith(prefix)) inflightMap.delete(k);
  }
  void idbDeleteByPrefix(prefix);
}

export async function clearAllPersistentCaches(): Promise<void> {
  l1Cache.clear();
  inflightMap.clear();
  await idbClearAll();
}

/**
 * Unified Cache-Aside + Single-Flight Deduplication helper.
 * Guarantees that concurrent callers for the same cache key execute at most 1 Firestore query,
 * and subsequent visits/reloads within `ttlMs` hit L1/L2 IndexedDB with 0 Firestore reads.
 */
export async function fetchWithPersistentCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: FetchWithCacheOptions<T>,
): Promise<T> {
  if (!options.forceRefresh) {
    const cached = await getCachedEnvelope<T>(key, {
      ttlMs: options.ttlMs,
      expectedVersion: options.expectedVersion,
    });
    if (cached) {
      return cached.data;
    }
    const inflight = inflightMap.get(key) as Promise<T> | undefined;
    if (inflight) {
      return inflight;
    }
  }

  const req = (async () => {
    const fresh = await fetcher();
    const shouldPersist = options.shouldCache ? options.shouldCache(fresh) : true;
    if (shouldPersist) {
      await setCachedEnvelope<T>(key, fresh, {
        versionKey: options.expectedVersion,
      });
    }
    return fresh;
  })().finally(() => {
    if (inflightMap.get(key) === req) {
      inflightMap.delete(key);
    }
  });

  inflightMap.set(key, req);
  return req;
}

export interface PersistentCacheStats {
  l1EntryCount: number;
  idbEntryCount: number;
  keys: string[];
  indexedDbSupported: boolean;
}

export async function getPersistentCacheStats(): Promise<PersistentCacheStats> {
  const keys = await idbGetAllKeys();
  const merged = Array.from(new Set([...Array.from(l1Cache.keys()), ...keys])).sort();
  return {
    l1EntryCount: l1Cache.size,
    idbEntryCount: keys.length,
    keys: merged,
    indexedDbSupported: hasIndexedDb(),
  };
}
