import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  extractCrosswordFromDocument,
  extractCrosswordsFromPageImages,
} from './crosswordExtractor.ts';

const BOOTSTRAPPED_OWNER_EMAIL = 'suongdinh1502@gmail.com';
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

const ALLOWED_MIME_TYPES = new Set<string>([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB decoded

export interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
}

let cachedFirebaseConfig: FirebaseAppletConfig | null = null;

export function loadFirebaseAppletConfig(): FirebaseAppletConfig {
  if (cachedFirebaseConfig) return cachedFirebaseConfig;

  const baseDirs: string[] = [process.cwd()];
  if (typeof __dirname === 'string' && __dirname) {
    baseDirs.push(__dirname);
  }

  const candidates: string[] = [];
  for (const dir of baseDirs) {
    candidates.push(
      path.resolve(dir, 'firebase-applet-config.json'),
      path.resolve(dir, '../firebase-applet-config.json'),
      path.resolve(dir, '../../firebase-applet-config.json'),
    );
  }

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) {
        const raw = fs.readFileSync(candidate, 'utf8');
        cachedFirebaseConfig = JSON.parse(raw) as FirebaseAppletConfig;
        return cachedFirebaseConfig;
      }
    } catch {
      // Try next candidate path
    }
  }

  const envProjectId = process.env.FIREBASE_PROJECT_ID?.trim();
  if (envProjectId) {
    cachedFirebaseConfig = {
      projectId: envProjectId,
      firestoreDatabaseId: process.env.FIREBASE_DATABASE_ID?.trim() || '(default)',
    };
    return cachedFirebaseConfig;
  }

  throw new Error('Không tìm thấy tệp cấu hình firebase-applet-config.json trên máy chủ.');
}

// Cached Google public X.509 certificates for cryptographic Firebase ID Token verification
let cachedCerts: { certs: Record<string, string>; expiresAtMs: number } | null = null;

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedCerts && cachedCerts.expiresAtMs > now + 60_000) {
    return cachedCerts.certs;
  }
  const resp = await fetch(FIREBASE_CERTS_URL);
  if (!resp.ok) {
    throw new Error('Không thể tải khóa xác thực Firebase.');
  }
  const cacheControl = resp.headers.get('cache-control') ?? '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Number.parseInt(maxAgeMatch[1], 10) : 3600;
  const certs = (await resp.json()) as Record<string, string>;
  cachedCerts = {
    certs,
    expiresAtMs: now + Math.max(300, maxAgeSec) * 1000,
  };
  return certs;
}

function base64UrlToBuffer(input: string): Buffer {
  const padLen = (4 - (input.length % 4)) % 4;
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
  return Buffer.from(padded, 'base64');
}

export interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

export async function verifyFirebaseIdToken(
  idToken: string,
  firebaseConfig: FirebaseAppletConfig,
): Promise<VerifiedFirebaseUser | null> {
  const parts = idToken.split('.');
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, sigB64] = parts;
  let header: { alg?: string; kid?: string };
  let payload: {
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
  };

  try {
    header = JSON.parse(base64UrlToBuffer(headerB64).toString('utf8')) as {
      alg?: string;
      kid?: string;
    };
    payload = JSON.parse(base64UrlToBuffer(payloadB64).toString('utf8')) as typeof payload;
  } catch {
    return null;
  }

  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    return null;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (
    payload.aud !== firebaseConfig.projectId ||
    payload.iss !== `https://securetoken.google.com/${firebaseConfig.projectId}` ||
    typeof payload.sub !== 'string' ||
    payload.sub.length < 1 ||
    payload.sub.length > 128 ||
    typeof payload.exp !== 'number' ||
    payload.exp <= nowSec ||
    typeof payload.iat !== 'number' ||
    payload.iat > nowSec + 300
  ) {
    return null;
  }

  const certs = await getFirebasePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) return null;

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signatureValid = verifier.verify(certPem, base64UrlToBuffer(sigB64));
  if (!signatureValid) return null;

  return {
    uid: payload.sub,
    email: typeof payload.email === 'string' ? payload.email.toLowerCase() : '',
    emailVerified: payload.email_verified === true,
  };
}

export async function isAuthorizedAdmin(
  user: VerifiedFirebaseUser,
  rawIdToken: string,
  firebaseConfig: FirebaseAppletConfig,
): Promise<boolean> {
  if (!user.emailVerified) return false;
  if (user.email === BOOTSTRAPPED_OWNER_EMAIL) return true;

  // Verify admin grant document in Firestore using the caller's own verified Firebase ID token
  const dbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId || '(default)');
  const uid = encodeURIComponent(user.uid);
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId,
  )}/databases/${dbId}/documents/admins/${uid}`;

  try {
    const resp = await fetch(url, {
      headers: {
        Authorization: `Bearer ${rawIdToken}`,
      },
    });
    return resp.ok;
  } catch {
    return false;
  }
}

export interface ExtractHandlerResponse {
  status: number;
  body: Record<string, unknown>;
}

/**
 * Shared cryptographic Firebase ID Token + Admin authorization check for server endpoints.
 */
export async function verifyAdminAuthorization(
  authorizationHeader?: string,
  forbiddenMessage = 'Chỉ tài khoản Admin / quản trị viên mới có quyền thực hiện chức năng này.',
): Promise<{ ok: true; user: VerifiedFirebaseUser } | { ok: false; response: ExtractHandlerResponse }> {
  const firebaseConfig = loadFirebaseAppletConfig();

  const authHeader = authorizationHeader ?? '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return {
      ok: false,
      response: {
        status: 401,
        body: { ok: false, error: 'Vui lòng đăng nhập tài khoản quản trị để sử dụng chức năng này.' },
      },
    };
  }

  const verifiedUser = await verifyFirebaseIdToken(token, firebaseConfig);
  if (!verifiedUser) {
    return {
      ok: false,
      response: {
        status: 401,
        body: { ok: false, error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng tải lại trang.' },
      },
    };
  }

  const allowedAdmin = await isAuthorizedAdmin(verifiedUser, token, firebaseConfig);
  if (!allowedAdmin) {
    return {
      ok: false,
      response: {
        status: 403,
        body: { ok: false, error: forbiddenMessage },
      },
    };
  }

  return { ok: true, user: verifiedUser };
}

/**
 * Shared server-side handler for POST /api/admin/extract-crossword.
 * Works identically in Express (server.ts) and Netlify Functions (netlify/functions/extract-crossword.ts).
 */
export async function handleExtractCrosswordRequest(params: {
  authorizationHeader?: string;
  body: Record<string, unknown>;
}): Promise<ExtractHandlerResponse> {
  try {
    const authCheck = await verifyAdminAuthorization(
      params.authorizationHeader,
      'Chỉ tài khoản Admin / quản trị viên mới có quyền trích xuất ô chữ.',
    );
    if (!authCheck.ok) {
      return authCheck.response;
    }

    const body = params.body ?? {};
    const batchMode = body.batchMode === true;
    const fileName =
      typeof body.fileName === 'string' ? body.fileName.trim().slice(0, 160) : 'crossword';
    const hintSubjectId =
      typeof body.subjectId === 'string' ? body.subjectId.trim().slice(0, 64) : undefined;
    const pageLabel =
      typeof body.pageLabel === 'string' ? body.pageLabel.trim().slice(0, 80) : undefined;

    if (batchMode) {
      const rawImages = Array.isArray(body.images) ? body.images.slice(0, 2) : [];
      if (rawImages.length === 0) {
        return {
          status: 400,
          body: { ok: false, error: 'Thiếu dữ liệu ảnh trang PDF cần trích xuất.' },
        };
      }

      const validatedImages: Array<{ fileBase64: string; mimeType: string }> = [];
      let totalDecodedBytes = 0;

      for (const entry of rawImages) {
        const imgObj = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
        const rawB64 = typeof imgObj.fileBase64 === 'string' ? imgObj.fileBase64.trim() : '';
        const imgMime = typeof imgObj.mimeType === 'string' ? imgObj.mimeType.trim().toLowerCase() : '';
        if (!ALLOWED_MIME_TYPES.has(imgMime)) {
          return {
            status: 400,
            body: { ok: false, error: 'Định dạng trang ảnh chưa được hỗ trợ.' },
          };
        }
        const cleanB64 = rawB64.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
        if (!cleanB64 || !/^[A-Za-z0-9+/=]+$/.test(cleanB64)) {
          return {
            status: 400,
            body: { ok: false, error: 'Nội dung trang ảnh không hợp lệ.' },
          };
        }
        totalDecodedBytes += Math.floor((cleanB64.length * 3) / 4);
        validatedImages.push({ fileBase64: cleanB64, mimeType: imgMime });
      }

      if (totalDecodedBytes > MAX_UPLOAD_BYTES) {
        return {
          status: 413,
          body: { ok: false, error: 'Dung lượng trang PDF vượt quá giới hạn 10 MB.' },
        };
      }

      const items = await extractCrosswordsFromPageImages({
        images: validatedImages,
        fileName,
        hintSubjectId,
        pageLabel,
      });

      return {
        status: 200,
        body: { ok: true, items },
      };
    }

    const rawBase64 = typeof body.fileBase64 === 'string' ? body.fileBase64.trim() : '';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : '';

    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      return {
        status: 400,
        body: {
          error: 'Định dạng tệp chưa được hỗ trợ. Vui lòng chọn ảnh (PNG, JPG, WebP) hoặc tệp PDF.',
        },
      };
    }

    const cleanBase64 = rawBase64.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
    if (!cleanBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
      return {
        status: 400,
        body: { error: 'Nội dung tệp tải lên không hợp lệ.' },
      };
    }

    const decodedBytes = Math.floor((cleanBase64.length * 3) / 4);
    if (decodedBytes > MAX_UPLOAD_BYTES) {
      return {
        status: 413,
        body: { error: 'Tệp vượt quá giới hạn 10 MB. Vui lòng chọn tệp gọn hơn.' },
      };
    }

    const extracted = await extractCrosswordFromDocument({
      fileBase64: cleanBase64,
      mimeType,
      fileName,
      hintSubjectId,
    });

    return {
      status: 200,
      body: { ok: true, data: extracted },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg === 'GEMINI_API_KEY_MISSING') {
      return {
        status: 503,
        body: {
          error:
            'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Nếu đang chạy trên Netlify, hãy thêm biến môi trường GEMINI_API_KEY trong Site configuration > Environment variables rồi deploy lại.',
        },
      };
    }
    if (/PERMISSION_DENIED|API_KEY_INVALID|403/i.test(msg)) {
      return {
        status: 502,
        body: {
          error:
            'Khóa GEMINI_API_KEY chưa hợp lệ hoặc chưa được cấp quyền. Vui lòng kiểm tra lại cấu hình biến môi trường.',
        },
      };
    }
    if (/RESOURCE_EXHAUSTED|429|quota/i.test(msg)) {
      return {
        status: 429,
        body: {
          ok: false,
          retryable: false,
          error:
            'Khóa API AI tạm thời đạt giới hạn lượt miễn phí (429). Vui lòng đợi ít phút hoặc lưu các bài đã trích xuất trước rồi tiếp tục sau.',
        },
      };
    }
    if (/503|UNAVAILABLE|high demand|overloaded|AI_CALL_TIMEOUT|DEADLINE_EXCEEDED/i.test(msg)) {
      return {
        status: 503,
        body: {
          ok: false,
          retryable: true,
          error: 'Máy chủ AI đang quá tải tạm thời (503). Hãy bấm "Thử lại các ảnh lỗi" sau vài giây.',
        },
      };
    }
    console.error('[extract-crossword] failed:', msg);
    return {
      status: 500,
      body: {
        ok: false,
        error: 'Không thể trích xuất ô chữ từ tệp này. Vui lòng thử lại với ảnh rõ nét hơn.',
      },
    };
  }
}
