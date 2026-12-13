import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { extractCrosswordFromDocument } from './server/crosswordExtractor.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const BOOTSTRAPPED_OWNER_EMAIL = 'suongdinh1502@gmail.com';
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId?: string;
}

function loadFirebaseAppletConfig(): FirebaseAppletConfig {
  const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
  const raw = fs.readFileSync(configPath, 'utf8');
  return JSON.parse(raw) as FirebaseAppletConfig;
}

const firebaseConfig = loadFirebaseAppletConfig();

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

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser | null> {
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

async function isAuthorizedAdmin(user: VerifiedFirebaseUser, rawIdToken: string): Promise<boolean> {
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

const ALLOWED_MIME_TYPES = new Set<string>([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB decoded

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);

  // Parse JSON bodies up to 16MB for base64 image/PDF uploads
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/admin/extract-crossword', async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      const token =
        typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
          ? authHeader.slice(7).trim()
          : '';
      if (!token) {
        res.status(401).json({ error: 'Vui lòng đăng nhập tài khoản quản trị để sử dụng chức năng này.' });
        return;
      }

      const verifiedUser = await verifyFirebaseIdToken(token);
      if (!verifiedUser) {
        res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng tải lại trang.' });
        return;
      }

      const allowedAdmin = await isAuthorizedAdmin(verifiedUser, token);
      if (!allowedAdmin) {
        res.status(403).json({ error: 'Chỉ tài khoản giáo viên / quản trị viên mới có quyền trích xuất ô chữ.' });
        return;
      }

      const body = (req.body ?? {}) as Record<string, unknown>;
      const rawBase64 = typeof body.fileBase64 === 'string' ? body.fileBase64.trim() : '';
      const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : '';
      const fileName =
        typeof body.fileName === 'string' ? body.fileName.trim().slice(0, 160) : 'crossword';
      const hintSubjectId =
        typeof body.subjectId === 'string' ? body.subjectId.trim().slice(0, 64) : undefined;

      if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        res.status(400).json({
          error: 'Định dạng tệp chưa được hỗ trợ. Vui lòng chọn ảnh (PNG, JPG, WebP) hoặc tệp PDF.',
        });
        return;
      }

      // Strip optional data URL prefix if sent
      const cleanBase64 = rawBase64.replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '');
      if (!cleanBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
        res.status(400).json({ error: 'Nội dung tệp tải lên không hợp lệ.' });
        return;
      }

      const decodedBytes = Math.floor((cleanBase64.length * 3) / 4);
      if (decodedBytes > MAX_UPLOAD_BYTES) {
        res.status(413).json({ error: 'Tệp vượt quá giới hạn 10 MB. Vui lòng chọn tệp gọn hơn.' });
        return;
      }

      const extracted = await extractCrosswordFromDocument({
        fileBase64: cleanBase64,
        mimeType,
        fileName,
        hintSubjectId,
      });

      res.json({ ok: true, data: extracted });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error:
            'Chưa cấu hình khóa AI trên máy chủ. Vui lòng kiểm tra mục Settings > Secrets và thêm GEMINI_API_KEY.',
        });
        return;
      }
      if (/PERMISSION_DENIED|API_KEY_INVALID|403/i.test(msg)) {
        res.status(502).json({
          error:
            'Khóa AI chưa hợp lệ hoặc chưa được cấp quyền. Vui lòng kiểm tra lại GEMINI_API_KEY trong Settings > Secrets.',
        });
        return;
      }
      if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        res.status(429).json({
          error: 'Hệ thống trích xuất đang bận hoặc vượt hạn mức tạm thời. Vui lòng thử lại sau ít phút.',
        });
        return;
      }
      console.error('[extract-crossword] failed:', msg);
      res.status(500).json({
        error: msg || 'Không thể trích xuất ô chữ từ tệp này. Vui lòng thử lại với ảnh rõ nét hơn.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
