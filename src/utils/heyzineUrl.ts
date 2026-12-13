/**
 * Strict URL parser & allowlist validator for Heyzine flipbook links and iframe snippets.
 * Supports both Heyzine's standard domain (https://heyzine.com/...) and Heyzine's official
 * custom/short flipbook domains (https://doichienbinh.aflip.in/..., https://*.aflip.in/...),
 * as well as full <iframe> embed snippets copied from Heyzine.
 */

export interface HeyzineUrlValidationResult {
  ok: boolean;
  url: string;
  error?: string;
}

const HEYZINE_HOST_REGEX = /^([a-z0-9-]+\.)?(heyzine\.com|aflip\.in)$/i;
const HEYZINE_NORMALIZED_URL_REGEX =
  /^https:\/\/([-a-zA-Z0-9]+\.)?(heyzine\.com|aflip\.in)\/.*$/;

/**
 * Extracts a URL if the user pasted an HTML <iframe> snippet, or returns trimmed raw text.
 */
export function extractUrlFromHeyzineInput(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';

  // Support pasting full <iframe ... src="https://doichienbinh.aflip.in/..."> code from Heyzine
  const iframeSrcMatch = trimmed.match(/src\s*=\s*["']([^"']+)["']/i);
  if (iframeSrcMatch && iframeSrcMatch[1]) {
    return iframeSrcMatch[1].trim();
  }

  // Strip surrounding angle brackets or whitespace
  return trimmed.replace(/^[<\s]+|[>\s]+$/g, '');
}

/**
 * Validates that the input resolves to a safe HTTPS Heyzine / aflip.in URL (16..500 chars).
 */
export function validateHeyzineUrl(rawInput: string): HeyzineUrlValidationResult {
  const extracted = extractUrlFromHeyzineInput(rawInput);
  if (!extracted) {
    return { ok: false, url: '', error: 'Vui lòng dán đường dẫn bài học Heyzine.' };
  }

  let candidate = extracted;
  if (/^([a-z0-9-]+\.)?(heyzine\.com|aflip\.in)(\/|$)/i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  if (candidate.length > 500) {
    return { ok: false, url: '', error: 'Đường dẫn quá dài (tối đa 500 ký tự).' };
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      ok: false,
      url: '',
      error:
        'Đường dẫn không hợp lệ. Ví dụ đúng: https://doichienbinh.aflip.in/... hoặc https://heyzine.com/flip-book/...',
    };
  }

  if (parsed.protocol !== 'https:') {
    return {
      ok: false,
      url: '',
      error: 'Đường dẫn Heyzine phải bắt đầu bằng https:// để hiển thị an toàn.',
    };
  }

  if (!HEYZINE_HOST_REGEX.test(parsed.hostname)) {
    return {
      ok: false,
      url: '',
      error:
        'Chỉ hỗ trợ đường dẫn thuộc tên miền Heyzine (doichienbinh.aflip.in, *.aflip.in hoặc heyzine.com).',
    };
  }

  const isBareRootDomain =
    parsed.hostname.toLowerCase() === 'heyzine.com' ||
    parsed.hostname.toLowerCase() === 'aflip.in';
  if (isBareRootDomain && (!parsed.pathname || parsed.pathname === '/')) {
    return {
      ok: false,
      url: '',
      error: 'Đường dẫn chưa trỏ tới một cuốn sách/bài học cụ thể trên Heyzine.',
    };
  }

  // Normalize without dangerous whitespace; new URL() ensures trailing "/" at minimum
  const normalizedUrl = parsed.toString();
  if (
    normalizedUrl.length < 16 ||
    normalizedUrl.length > 500 ||
    !HEYZINE_NORMALIZED_URL_REGEX.test(normalizedUrl)
  ) {
    return {
      ok: false,
      url: '',
      error: 'Định dạng liên kết Heyzine không hợp lệ.',
    };
  }

  return { ok: true, url: normalizedUrl };
}

/**
 * Safe runtime check before assigning a URL to an <iframe src>.
 */
export function isSafeHeyzineEmbedUrl(url: string | undefined): url is string {
  if (!url) return false;
  return validateHeyzineUrl(url).ok;
}
