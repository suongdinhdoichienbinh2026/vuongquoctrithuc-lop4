import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'favicon-32x32.png',
          'favicon-64x64.png',
          'apple-touch-icon.png',
        ],
        manifest: {
          id: '/',
          name: 'Vương Quốc Tri Thức — Học Tập Lớp 4',
          short_name: 'Tri Thức 4',
          description:
            'Ứng dụng học tập tương tác lớp 4 gồm 7 môn học, luyện đề thông minh, hướng dẫn 3 bước và đồng bộ tiến độ.',
          theme_color: '#0B5ED7',
          background_color: '#EEF4FA',
          display: 'standalone',
          orientation: 'portrait-primary',
          scope: '/',
          start_url: '/',
          lang: 'vi',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          globIgnores: ['**/assets/aistudio/**'],
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/\.netlify\//,
            /^\/assets\//,
            /\.(?:wav|mp3|ogg|m4a|png|jpg|jpeg|webp|svg|pdf)$/i,
          ],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-stylesheets',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies public/ (excluding unreferenced large source PDFs & chat screenshots
      // under public/assets/aistudio) and src/assets into dist/ before VitePWA
      // generates the service worker precache manifest.
      {
        name: 'copy-filtered-public-and-src-assets',
        apply: 'build',
        writeBundle(): void {
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const publicDir = path.resolve(rootDir, 'public');
          const aistudioDir = path.resolve(publicDir, 'assets/aistudio');
          if (fs.existsSync(distDir) && fs.existsSync(publicDir)) {
            fs.cpSync(publicDir, distDir, {
              recursive: true,
              force: true,
              filter: (src) => {
                if (src.startsWith(aistudioDir + path.sep)) {
                  const ext = path.extname(src).toLowerCase();
                  if (ext === '.pdf' || ext === '.png') {
                    return false;
                  }
                }
                return true;
              },
            });
          }
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'lucide-react',
        'motion/react',
        'canvas-confetti',
        'firebase/app',
        'firebase/auth',
        'firebase/firestore',
        'firebase/storage',
      ],
    },
    build: {
      copyPublicDir: false,
      chunkSizeWarningLimit: 1800,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('firebase') || id.includes('@firebase')) {
                return 'vendor-firebase';
              }
              if (id.includes('pdfjs-dist')) {
                return 'vendor-pdfjs';
              }
              if (id.includes('docx') || id.includes('mammoth') || id.includes('jszip')) {
                return 'vendor-office-docs';
              }
              if (id.includes('motion') || id.includes('framer-motion') || id.includes('lucide-react')) {
                return 'vendor-ui';
              }
              if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) {
                return 'vendor-react';
              }
              return undefined;
            }
            if (id.includes('/src/data/questionBank/')) {
              if (
                id.includes('tiengAnh') ||
                id.includes('tiengAnhGlobalSuccess')
              ) {
                return 'bank-english';
              }
              if (
                id.includes('toan') ||
                id.includes('khoaHoc') ||
                id.includes('congNghe') ||
                id.includes('grade4Hk2Expansion')
              ) {
                return 'bank-stem';
              }
              if (id.includes('tiengViet') || id.includes('lichSu')) {
                return 'bank-humanities';
              }
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
