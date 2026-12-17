export interface YouTubeUrlValidationResult {
  ok: boolean;
  /** Canonical watch URL saved to Firestore: https://www.youtube.com/watch?v=<ID> */
  url?: string;
  /** Validated 11-char YouTube video ID */
  videoId?: string;
  /** Privacy-enhanced iframe embed URL */
  embedUrl?: string;
  /** Standard high-quality YouTube thumbnail URL */
  thumbnailUrl?: string;
  error?: string;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtu.be',
  'www.youtu.be',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
]);

/**
 * Extracts a URL from raw user input, supporting either a direct link or a pasted <iframe> embed snippet.
 */
function extractRawUrlCandidate(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';

  // Support pasting an <iframe> snippet directly from YouTube Share -> Embed
  const iframeSrcMatch = trimmed.match(/<iframe[^>]*\ssrc\s*=\s*["']([^"']+)["']/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    return iframeSrcMatch[1].trim();
  }

  // If user pasted text containing a YouTube URL, extract the first https:// URL token
  const urlMatch = trimmed.match(/https?:\/\/[^\s"'<>]+/i);
  if (urlMatch && urlMatch[0]) {
    return urlMatch[0].trim();
  }

  return trimmed;
}

/**
 * Extracts a validated 11-character YouTube video ID from any supported YouTube URL format:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * - https://www.youtube-nocookie.com/embed/VIDEO_ID
 * - https://www.youtube.com/shorts/VIDEO_ID
 * - https://www.youtube.com/live/VIDEO_ID
 */
export function extractYouTubeVideoId(rawInput: string | undefined | null): string | null {
  if (!rawInput || typeof rawInput !== 'string') return null;
  const candidate = extractRawUrlCandidate(rawInput);
  if (!candidate) return null;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
    return null;
  }

  const segments = parsed.pathname.split('/').filter(Boolean);
  let videoId: string | null = null;

  if (host === 'youtu.be' || host === 'www.youtu.be') {
    videoId = segments[0] ?? null;
  } else if (parsed.pathname === '/watch' || parsed.pathname === '/watch/') {
    videoId = parsed.searchParams.get('v');
  } else if (
    segments.length >= 2 &&
    (segments[0] === 'embed' ||
      segments[0] === 'shorts' ||
      segments[0] === 'live' ||
      segments[0] === 'v')
  ) {
    videoId = segments[1];
  } else if (parsed.searchParams.has('v')) {
    videoId = parsed.searchParams.get('v');
  }

  if (!videoId || !YOUTUBE_ID_REGEX.test(videoId)) {
    return null;
  }

  return videoId;
}

/**
 * Builds a privacy-enhanced, distraction-reduced YouTube embed URL for elementary students.
 */
export function getYouTubeEmbedUrl(videoId: string): string {
  const safeId = YOUTUBE_ID_REGEX.test(videoId) ? videoId : '';
  if (!safeId) return '';
  return `https://www.youtube-nocookie.com/embed/${safeId}?rel=0&modestbranding=1&playsinline=1`;
}

/**
 * Builds the canonical HTTPS watch URL for opening in a new tab or storing in Firestore.
 */
export function getYouTubeWatchUrl(videoId: string): string {
  const safeId = YOUTUBE_ID_REGEX.test(videoId) ? videoId : '';
  if (!safeId) return '';
  return `https://www.youtube.com/watch?v=${safeId}`;
}

/**
 * Builds the standard HQ thumbnail URL for a YouTube video.
 */
export function getYouTubeThumbnailUrl(videoId: string): string {
  const safeId = YOUTUBE_ID_REGEX.test(videoId) ? videoId : '';
  if (!safeId) return '';
  return `https://i.ytimg.com/vi/${safeId}/hqdefault.jpg`;
}

/**
 * Validates raw YouTube input (watch link, youtu.be link, shorts, embed link, or iframe HTML)
 * and returns normalized canonical watch, embed, and thumbnail URLs.
 */
export function validateYouTubeUrl(rawInput: string): YouTubeUrlValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: 'Vui lòng dán đường dẫn video YouTube (hoặc mã nhúng iframe).',
    };
  }

  const videoId = extractYouTubeVideoId(trimmed);
  if (!videoId) {
    return {
      ok: false,
      error:
        'Link YouTube chưa hợp lệ. Hãy dán link dạng youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/... hoặc mã nhúng <iframe> của YouTube.',
    };
  }

  const canonicalUrl = getYouTubeWatchUrl(videoId);
  if (canonicalUrl.length > 500) {
    return {
      ok: false,
      error: 'Đường dẫn video quá dài.',
    };
  }

  return {
    ok: true,
    url: canonicalUrl,
    videoId,
    embedUrl: getYouTubeEmbedUrl(videoId),
    thumbnailUrl: getYouTubeThumbnailUrl(videoId),
  };
}

/**
 * Strict runtime check before rendering an iframe or external link for a stored YouTube URL.
 */
export function isSafeYouTubeUrl(url: string | undefined | null): boolean {
  return Boolean(extractYouTubeVideoId(url));
}
