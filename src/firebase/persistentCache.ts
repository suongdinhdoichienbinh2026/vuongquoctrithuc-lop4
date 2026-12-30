/**
 * Unified Multi-Tier Persistent Cache for Firestore Client Data
 * -------------------------------------------------------------
 * L1: Fast in-memory Map (0ms synchronous access within the tab)
 * L2: IndexedDB (`vqtt_firestore_cache_v1`) — handles large datasets (10–100+ MB)
 *     without hitting localStorage's ~5 MB QuotaExceededError silent truncation.
 *
 * Strategy features:
 * - Single-flight (in-flight) request deduplication so concurrent callers share 1 Firestore query.
 * - TTL & versionKey freshness validation.
 * - Stale-on-Error fallback: serves last known IndexedDB snapshot if offline or quota-exceeded.
 * - Cross-tab synchronization via BroadcastChannel so multiple open tabs share writes/invalidations
 *   with 0 extra Firestore reads.
 * - Write-through local patching so mutations update L1 + IndexedDB in-place with 0 re-reads.
 * - Automatic background pruning of stale entries (> 14 days) to keep mobile IndexedDB fast.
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
  /**
   * When true (default), if the live Firestore fetch fails (e.g. offline or daily quota exceeded),
   * falls back to the most recent stale IndexedDB entry instead of throwing or returning empty.
   */
  fallbackToStaleOnError?: boolean;
  /** Return false to skip persisting a result (e.g. transient empty fallback on offline error). */
  shouldCache?: (value: T) => boolean;
}

const IDB_NAME = 'vqtt_firestore_cache_v1';
const IDB_VERSION = 1;
const IDB_STORE = 'entries';
const BROADCAST_CHANNEL_NAME = 'vqtt_firestore_cache_sync_v1';
const PRUNE_META_KEY = '__cache_meta__:last_pruned_ms';
const DEFAULT_PRUNE_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const PRUNE_INTERVAL_MS = 24 * 60 * 60 * 1000; // run background prune at most once per 24h

const l1Cache = new Map<string, PersistentCacheEnvelope<unknown>>();
const inflightMap = new Map<string, Promise<unknown>>();
let idbOpenPromise: Promise<IDBDatabase | null> | null = null;
let pruneScheduled = false;

type CacheSyncMessage =
  | { type: 'set'; key: string; envelope: PersistentCacheEnvelope<unknown> }
  | { type: 'delete'; key: string }
  | { type: 'delete_prefix'; prefix: string }
  | { type: 'clear' };

let syncChannel: BroadcastChannel | null = null;

function ensureSyncChannel(): BroadcastChannel | null {
  if (syncChannel) return syncChannel;
  if (typeof BroadcastChannel === 'undefined') return null;
  try {
    syncChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
    syncChannel.onmessage = (event: MessageEvent<CacheSyncMessage>) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'set' && typeof msg.key === 'string' && msg.envelope) {
        l1Cache.set(msg.key, msg.envelope);
      } else if (msg.type === 'delete' && typeof msg.key === 'string') {
        l1Cache.delete(msg.key);
        inflightMap.delete(msg.key);
      } else if (msg.type === 'delete_prefix' && typeof msg.prefix === 'string') {
        for (const k of Array.from(l1Cache.keys())) {
          if (k.startsWith(msg.prefix)) l1Cache.delete(k);
        }
        for (const k of Array.from(inflightMap.keys())) {
          if (k.startsWith(msg.prefix)) inflightMap.delete(k);
        }
      } else if (msg.type === 'clear') {
        l1Cache.clear();
        inflightMap.clear();
      }
    };
  } catch {
    syncChannel = null;
  }
  return syncChannel;
}

function broadcastCacheSync(msg: CacheSyncMessage): void {
  const ch = ensureSyncChannel();
  if (!ch) return;
  try {
    ch.postMessage(msg);
  } catch {
    // Ignore non-cloneable payload or closed channel
  }
}

// Initialize cross-tab listener eagerly in browser contexts
if (typeof window !== 'undefined') {
  ensureSyncChannel();
}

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
        scheduleIdlePrune();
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

/**
 * Removes expired IndexedDB entries older than `maxAgeMs` (default 14 days)
 * to keep storage footprint lean on tablets & mobile devices.
 */
export async function pruneExpiredCacheEntries(
  maxAgeMs = DEFAULT_PRUNE_MAX_AGE_MS,
): Promise<number> {
  const now = Date.now();
  let removed = 0;

  for (const [key, env] of Array.from(l1Cache.entries())) {
    if (key.startsWith('__cache_meta__:')) continue;
    if (now - env.fetchedAtMs > maxAgeMs) {
      l1Cache.delete(key);
      removed += 1;
    }
  }

  const db = await openCacheDb();
  if (!db) return removed;

  return new Promise((resolve) => {
    let idbRemoved = 0;
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) return;
        const k = String(cursor.key);
        const val = cursor.value as PersistentCacheEnvelope<unknown> | undefined;
        if (
          !k.startsWith('__cache_meta__:') &&
          val &&
          typeof val.fetchedAtMs === 'number' &&
          now - val.fetchedAtMs > maxAgeMs
        ) {
          cursor.delete();
          l1Cache.delete(k);
          idbRemoved += 1;
        }
        cursor.continue();
      };
      tx.oncomplete = () => resolve(Math.max(removed, idbRemoved));
      tx.onerror = () => resolve(removed);
      tx.onabort = () => resolve(removed);
    } catch {
      resolve(removed);
    }
  });
}

function scheduleIdlePrune(): void {
  if (pruneScheduled || typeof window === 'undefined') return;
  pruneScheduled = true;
  const run = () => {
    void (async () => {
      try {
        const meta = await idbGet(PRUNE_META_KEY);
        const lastPruned = meta ? Number(meta.data ?? 0) : 0;
        if (Date.now() - lastPruned < PRUNE_INTERVAL_MS) return;
        await pruneExpiredCacheEntries(DEFAULT_PRUNE_MAX_AGE_MS);
        await idbPut({
          key: PRUNE_META_KEY,
          data: Date.now(),
          fetchedAtMs: Date.now(),
        });
      } catch {
        // Non-fatal background maintenance
      }
    })();
  };
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 8000 });
  } else {
    window.setTimeout(run, 4000);
  }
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
 * Writes to L1 immediately, persists to L2 IndexedDB, and syncs open browser tabs.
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
  broadcastCacheSync({
    type: 'set',
    key,
    envelope: envelope as PersistentCacheEnvelope<unknown>,
  });
  await idbPut(envelope as PersistentCacheEnvelope<unknown>);
  return envelope;
}

/**
 * Synchronous L1 write + fire-and-forget L2 IndexedDB persistence + cross-tab broadcast.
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
  broadcastCacheSync({
    type: 'set',
    key,
    envelope: envelope as PersistentCacheEnvelope<unknown>,
  });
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
  broadcastCacheSync({ type: 'delete', key });
  void idbDelete(key);
}

export function deleteCachedEntriesByPrefix(prefix: string): void {
  for (const k of Array.from(l1Cache.keys())) {
    if (k.startsWith(prefix)) l1Cache.delete(k);
  }
  for (const k of Array.from(inflightMap.keys())) {
    if (k.startsWith(prefix)) inflightMap.delete(k);
  }
  broadcastCacheSync({ type: 'delete_prefix', prefix });
  void idbDeleteByPrefix(prefix);
}

export async function clearAllPersistentCaches(): Promise<void> {
  l1Cache.clear();
  inflightMap.clear();
  broadcastCacheSync({ type: 'clear' });
  await idbClearAll();
}

/**
 * Phase 2 (P1-3): Wipes all Admin PII/draft caches and private per-user caches
 * from L1 memory, IndexedDB, BroadcastChannel tabs, and localStorage on `signOut()`,
 * while preserving public published curriculum/simulation caches (0 extra reads on next sign-in).
 */
export async function clearSensitiveSessionCaches(
  isSensitiveIdbKey: (key: string) => boolean,
  isSensitiveLsKey: (key: string) => boolean,
): Promise<number> {
  let removedCount = 0;

  for (const key of Array.from(l1Cache.keys())) {
    if (isSensitiveIdbKey(key)) {
      l1Cache.delete(key);
      inflightMap.delete(key);
      broadcastCacheSync({ type: 'delete', key });
      removedCount += 1;
    }
  }

  const db = await openCacheDb();
  if (db) {
    const idbRemoved = await new Promise<number>((resolve) => {
      let count = 0;
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        const store = tx.objectStore(IDB_STORE);
        const req = store.openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) return;
          const k = String(cursor.key);
          if (isSensitiveIdbKey(k)) {
            cursor.delete();
            l1Cache.delete(k);
            inflightMap.delete(k);
            broadcastCacheSync({ type: 'delete', key: k });
            count += 1;
          }
          cursor.continue();
        };
        tx.oncomplete = () => resolve(count);
        tx.onerror = () => resolve(count);
        tx.onabort = () => resolve(count);
      } catch {
        resolve(count);
      }
    });
    removedCount = Math.max(removedCount, idbRemoved);
  }

  if (typeof window !== 'undefined') {
    try {
      const lsKeys: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const k = window.localStorage.key(i);
        if (k && isSensitiveLsKey(k)) {
          lsKeys.push(k);
        }
      }
      for (const k of lsKeys) {
        window.localStorage.removeItem(k);
        removedCount += 1;
      }
    } catch {
      // Ignore storage access errors
    }
  }

  return removedCount;
}

/**
 * Unified Cache-Aside + Single-Flight Deduplication + Stale-on-Error Fallback helper.
 * Guarantees that concurrent callers for the same cache key execute at most 1 Firestore query,
 * subsequent visits/reloads within `ttlMs` hit L1/L2 IndexedDB with 0 Firestore reads,
 * and offline/quota errors gracefully serve the last cached IndexedDB snapshot.
 */
export async function fetchWithPersistentCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: FetchWithCacheOptions<T>,
): Promise<T> {
  const fallbackToStale = options.fallbackToStaleOnError !== false;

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
    try {
      const fresh = await fetcher();
      const shouldPersist = options.shouldCache ? options.shouldCache(fresh) : true;
      if (shouldPersist) {
        await setCachedEnvelope<T>(key, fresh, {
          versionKey: options.expectedVersion,
        });
      }
      return fresh;
    } catch (err) {
      if (fallbackToStale) {
        const stale = await getCachedEnvelope<T>(key, { allowStale: true });
        if (stale) {
          return stale.data;
        }
      }
      throw err;
    }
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
  crossTabSyncSupported: boolean;
}

export async function getPersistentCacheStats(): Promise<PersistentCacheStats> {
  const keys = await idbGetAllKeys();
  const visibleKeys = Array.from(
    new Set([...Array.from(l1Cache.keys()), ...keys]),
  )
    .filter((k) => !k.startsWith('__cache_meta__:'))
    .sort();
  return {
    l1EntryCount: Array.from(l1Cache.keys()).filter((k) => !k.startsWith('__cache_meta__:')).length,
    idbEntryCount: keys.filter((k) => !k.startsWith('__cache_meta__:')).length,
    keys: visibleKeys,
    indexedDbSupported: hasIndexedDb(),
    crossTabSyncSupported: typeof BroadcastChannel !== 'undefined',
  };
}
