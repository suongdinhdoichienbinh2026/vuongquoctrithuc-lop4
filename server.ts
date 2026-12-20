import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import { handleExtractCrosswordRequest } from './server/extractCrosswordHandler.ts';
import { handleExtractQuestionsRequest } from './server/extractQuestionsHandler.ts';
import {
  handleGradeEssayWithAi,
  handleTutorExplainWithAi,
} from './server/studentAiTutorHandler.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Security headers (COOP allows Firebase Google signInWithPopup; no X-Frame-Options DENY so preview iframe works)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });

  // Parse JSON bodies up to 16MB for base64 image/PDF uploads
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/admin/extract-crossword', async (req, res) => {
    req.setTimeout(120_000);
    res.setTimeout(120_000);
    const result = await handleExtractCrosswordRequest({
      authorizationHeader: req.headers.authorization,
      body: (req.body ?? {}) as Record<string, unknown>,
    });
    res.status(result.status).json(result.body);
  });

  app.post('/api/admin/extract-questions', async (req, res) => {
    req.setTimeout(120_000);
    res.setTimeout(120_000);
    const result = await handleExtractQuestionsRequest({
      authorizationHeader: req.headers.authorization,
      body: (req.body ?? {}) as Record<string, unknown>,
    });
    res.status(result.status).json(result.body);
  });

  app.post('/api/ai/grade-essay', async (req, res) => {
    req.setTimeout(60_000);
    res.setTimeout(60_000);
    const clientKey = req.ip || 'anonymous';
    const result = await handleGradeEssayWithAi({
      clientKey,
      authorizationHeader: req.headers.authorization,
      body: (req.body ?? {}) as Record<string, unknown>,
    });
    res.status(result.status).json(result.body);
  });

  app.post('/api/ai/tutor-hint', async (req, res) => {
    req.setTimeout(60_000);
    res.setTimeout(60_000);
    const clientKey = req.ip || 'anonymous';
    const result = await handleTutorExplainWithAi({
      clientKey,
      authorizationHeader: req.headers.authorization,
      body: (req.body ?? {}) as Record<string, unknown>,
    });
    res.status(result.status).json(result.body);
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const isHmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ...(isHmrDisabled ? { hmr: false, ws: false } : {}),
      },
      appType: 'spa',
    });

    if (isHmrDisabled) {
      app.get('/@vite/client', async (_req, res, next) => {
        try {
          const result = await vite.transformRequest('/@vite/client');
          if (!result?.code) {
            next();
            return;
          }
          const noOpTransport =
            'const transport = { async connect() {}, async disconnect() {}, async send() {}, async invoke() { return undefined; } };';
          const patchedCode = result.code.replace(
            /const transport = normalizeModuleRunnerTransport\(\(\(\) => \{[\s\S]*?\}\)\(\)\);/,
            noOpTransport,
          );
          res.status(200).type('application/javascript').send(patchedCode);
        } catch (err) {
          next(err);
        }
      });
    }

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
