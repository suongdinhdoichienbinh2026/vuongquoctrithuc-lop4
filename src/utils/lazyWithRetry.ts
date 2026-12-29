import React, { ComponentType } from 'react';

const CHUNK_RELOAD_GUARD_KEY = 'vqtt_chunk_reload_at_v1';
const CHUNK_RELOAD_COOLDOWN_MS = 15_000;

export function isDynamicImportError(error: unknown): boolean {
  if (!error) return false;
  const message =
    error instanceof Error
      ? `${error.name} ${error.message}`
      : typeof error === 'string'
        ? error
        : String(error);
  const lower = message.toLowerCase();
  return (
    lower.includes('failed to fetch dynamically imported module') ||
    lower.includes('importing a module script failed') ||
    lower.includes('error loading dynamically imported module') ||
    lower.includes('chunkloaderror') ||
    lower.includes('loading chunk') ||
    lower.includes('loading css chunk') ||
    lower.includes('outdated optimize dep')
  );
}

export function clearChunkReloadGuard(): void {
  try {
    window.sessionStorage.removeItem(CHUNK_RELOAD_GUARD_KEY);
  } catch {
    // Ignore storage access errors in restricted iframes.
  }
}

/**
 * Triggers a single safe page reload when a stale chunk or Vite dev-server
 * dep-optimization error occurs. Guarded by sessionStorage to prevent reload loops.
 * Returns true if a reload was initiated.
 */
export function tryRecoverChunkLoadError(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage.getItem(CHUNK_RELOAD_GUARD_KEY);
    const lastReloadAt = raw ? Number(raw) : 0;
    const now = Date.now();
    if (Number.isFinite(lastReloadAt) && now - lastReloadAt < CHUNK_RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(CHUNK_RELOAD_GUARD_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Resilient wrapper around React.lazy for route-level code splitting:
 * 1. Retries transient fetch errors (e.g. cold-start / brief network blip / Vite restart).
 * 2. Falls back to one guarded reload when module hashes have changed after an update.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
  maxRetries = 2,
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    let lastError: unknown;
    const retryDelays = [350, 900, 1500];

    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
      try {
        const mod = await importer();
        clearChunkReloadGuard();
        return mod;
      } catch (err) {
        lastError = err;
        if (!isDynamicImportError(err)) {
          throw err;
        }
        if (attempt < maxRetries) {
          await wait(retryDelays[attempt] ?? 1000);
        }
      }
    }

    if (isDynamicImportError(lastError) && tryRecoverChunkLoadError()) {
      // Keep Suspense fallback visible while browser reloads to avoid flashing ErrorBoundary.
      return new Promise<{ default: T }>(() => {});
    }

    throw lastError;
  });
}
