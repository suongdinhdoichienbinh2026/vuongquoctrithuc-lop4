/**
 * Strict URL scheme guard for dynamic media/image sources rendered in <img> or modals.
 * Allows only:
 *  - Safe HTTPS / HTTP URLs
 *  - App-local relative asset paths starting with "/" (not protocol-relative "//")
 *  - Raster base64 data URIs (png, jpeg, jpg, webp, gif) — blocks SVG/HTML/script data URIs
 */
const SAFE_DATA_IMAGE_REGEX =
  /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i;

export function getSafeMediaUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Safe local static asset path (reject protocol-relative "//...")
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  // Safe raster base64 image data URI
  if (trimmed.toLowerCase().startsWith('data:')) {
    return SAFE_DATA_IMAGE_REGEX.test(trimmed) ? trimmed : null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}
