/**
 * Persistent browser device identifier & friendly device labeling
 * used for 1-2 device binding and live single-session enforcement.
 */

const DEVICE_ID_STORAGE_KEY = 'vqtt_device_id_v1';
const DEVICE_ID_COOKIE_KEY = 'vqtt_did';
const TAB_SESSION_STORAGE_KEY = 'vqtt_tab_session_v1';

function randomToken(len = 10): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(len);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < len; i += 1) {
      out += chars[bytes[i] % chars.length];
    }
    return out;
  }
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  if (!match) return null;
  return decodeURIComponent(match.slice(name.length + 1));
}

function writeCookie(name: string, value: string): void {
  if (typeof document === 'undefined') return;
  try {
    const maxAgeSeconds = 60 * 60 * 24 * 365; // 1 year
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts
  }
}

function isSafeDeviceId(val: string | null | undefined): val is string {
  return Boolean(val && /^[a-zA-Z0-9_-]{8,100}$/.test(val));
}

let cachedMemoryDeviceId: string | null = null;
let cachedMemoryTabSessionId: string | null = null;

/**
 * Returns a stable device ID for this browser profile.
 * Mirrored between localStorage, a first-party cookie, and an in-memory singleton
 * so blocked storage/cookies never mint multiple device IDs during the same load.
 */
export function getOrCreateDeviceId(): string {
  if (typeof window === 'undefined') return 'dev_ssr_fallback';
  if (isSafeDeviceId(cachedMemoryDeviceId)) {
    return cachedMemoryDeviceId;
  }

  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
  } catch {
    stored = null;
  }

  const fromCookie = readCookie(DEVICE_ID_COOKIE_KEY);

  if (isSafeDeviceId(stored)) {
    if (fromCookie !== stored) {
      writeCookie(DEVICE_ID_COOKIE_KEY, stored);
    }
    cachedMemoryDeviceId = stored;
    return stored;
  }

  if (isSafeDeviceId(fromCookie)) {
    try {
      window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, fromCookie);
    } catch {
      // Ignore storage quota errors
    }
    cachedMemoryDeviceId = fromCookie;
    return fromCookie;
  }

  const fresh = `dev_${Date.now().toString(36)}_${randomToken(12)}`;
  cachedMemoryDeviceId = fresh;
  try {
    window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, fresh);
  } catch {
    // Ignore storage quota errors
  }
  writeCookie(DEVICE_ID_COOKIE_KEY, fresh);
  return fresh;
}

/**
 * Returns a unique session ID for the current browser tab.
 * Cached in module memory so blocked sessionStorage never regenerates IDs on re-render.
 */
export function getOrCreateTabSessionId(): string {
  if (typeof window === 'undefined') return 'sess_ssr_fallback';
  if (cachedMemoryTabSessionId) {
    return cachedMemoryTabSessionId;
  }
  try {
    const existing = window.sessionStorage.getItem(TAB_SESSION_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,100}$/.test(existing)) {
      cachedMemoryTabSessionId = existing;
      return existing;
    }
    const fresh = `sess_${Date.now().toString(36)}_${randomToken(10)}`;
    window.sessionStorage.setItem(TAB_SESSION_STORAGE_KEY, fresh);
    cachedMemoryTabSessionId = fresh;
    return fresh;
  } catch {
    const fresh = `sess_${Date.now().toString(36)}_${randomToken(10)}`;
    cachedMemoryTabSessionId = fresh;
    return fresh;
  }
}

export interface DetectedDeviceInfo {
  deviceId: string;
  label: string;
  browser: string;
  platform: string;
}

export function detectDeviceInfo(): DetectedDeviceInfo {
  const deviceId = getOrCreateDeviceId();
  if (typeof navigator === 'undefined') {
    return {
      deviceId,
      label: 'Trình duyệt web',
      browser: 'Web',
      platform: 'Unknown',
    };
  }

  const ua = navigator.userAgent || '';

  let browser = 'Trình duyệt';
  if (/Zalo/i.test(ua)) browser = 'Zalo (trong app)';
  else if (/FB_IAB|FBAN|FBAV/i.test(ua)) browser = 'Facebook (trong app)';
  else if (/Messenger/i.test(ua)) browser = 'Messenger (trong app)';
  else if (/coc_coc_browser/i.test(ua)) browser = 'Cốc Cốc';
  else if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/CriOS|Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua)) browser = 'Safari';

  let platform = 'Máy tính';
  if (/iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    platform = 'iPad';
  } else if (/iPhone/i.test(ua)) {
    platform = 'iPhone';
  } else if (/Android/i.test(ua)) {
    platform = /Mobile/i.test(ua) ? 'Điện thoại Android' : 'Máy tính bảng Android';
  } else if (/Windows/i.test(ua)) {
    platform = 'Windows';
  } else if (/Macintosh|Mac OS/i.test(ua)) {
    platform = 'MacBook / macOS';
  } else if (/CrOS/i.test(ua)) {
    platform = 'Chromebook';
  } else if (/Linux/i.test(ua)) {
    platform = 'Linux';
  }

  const label = `${browser} · ${platform}`.slice(0, 120);
  return {
    deviceId,
    label,
    browser: browser.slice(0, 60),
    platform: platform.slice(0, 60),
  };
}

/**
 * Deterministic email -> Firestore document ID key.
 * MUST match `normalizedAuthEmailKey()` in firestore.rules verbatim:
 *   request.auth.token.email.lower().replace('[^a-z0-9]', '_')
 */
export function normalizeEmailKey(email: string): string {
  return email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_').slice(0, 128);
}
