import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { ViteDevServer } from 'vite';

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

  app.post('/api/admin/extract-crossword', async (req, res, next) => {
    try {
      req.setTimeout(120_000);
      res.setTimeout(120_000);
      const { handleExtractCrosswordRequest } = await import(
        './server/extractCrosswordHandler.ts'
      );
      const result = await handleExtractCrosswordRequest({
        authorizationHeader: req.headers.authorization,
        body: (req.body ?? {}) as Record<string, unknown>,
      });
      res.status(result.status).json(result.body);
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/extract-questions', async (req, res, next) => {
    try {
      req.setTimeout(120_000);
      res.setTimeout(120_000);
      const { handleExtractQuestionsRequest } = await import(
        './server/extractQuestionsHandler.ts'
      );
      const result = await handleExtractQuestionsRequest({
        authorizationHeader: req.headers.authorization,
        body: (req.body ?? {}) as Record<string, unknown>,
      });
      res.status(result.status).json(result.body);
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/ai/grade-essay', async (req, res, next) => {
    try {
      req.setTimeout(60_000);
      res.setTimeout(60_000);
      const { handleGradeEssayWithAi } = await import('./server/studentAiTutorHandler.ts');
      const clientKey = req.ip || 'anonymous';
      const result = await handleGradeEssayWithAi({
        clientKey,
        authorizationHeader: req.headers.authorization,
        body: (req.body ?? {}) as Record<string, unknown>,
      });
      res.status(result.status).json(result.body);
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/ai/tutor-hint', async (req, res, next) => {
    try {
      req.setTimeout(60_000);
      res.setTimeout(60_000);
      const { handleTutorExplainWithAi } = await import('./server/studentAiTutorHandler.ts');
      const clientKey = req.ip || 'anonymous';
      const result = await handleTutorExplainWithAi({
        clientKey,
        authorizationHeader: req.headers.authorization,
        body: (req.body ?? {}) as Record<string, unknown>,
      });
      res.status(result.status).json(result.body);
    } catch (err) {
      next(err);
    }
  });

  if (!IS_PROD) {
    const isHmrDisabled = process.env.DISABLE_HMR === 'true';
    let viteInstance: ViteDevServer | null = null;

    // Start Vite initialization in parallel with HTTP port binding so cold-start
    // readiness probes on PORT succeed immediately while frontend requests seamlessly
    // wait for Vite to finish booting.
    const viteReadyPromise: Promise<ViteDevServer> = (async () => {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: {
          middlewareMode: true,
          ...(isHmrDisabled ? { hmr: false, ws: false } : {}),
        },
        appType: 'spa',
      });
      viteInstance = vite;
      return vite;
    })();

    viteReadyPromise.catch((err) => {
      console.error('Failed to initialize Vite dev server:', err);
    });

    if (isHmrDisabled) {
      app.get('/@vite/client', async (_req, res, next) => {
        try {
          const vite = viteInstance ?? (await viteReadyPromise);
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

    app.use((req, res, next) => {
      if (viteInstance) {
        viteInstance.middlewares(req, res, next);
        return;
      }
      viteReadyPromise
        .then((vite) => vite.middlewares(req, res, next))
        .catch((err) => next(err));
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });

  server.on('error', (err) => {
    console.error(`HTTP server error on port ${PORT}:`, err);
    process.exit(1);
  });
}

startServer().catch((err) => {
  console.error('Fatal error starting server:', err);
  process.exit(1);
});
