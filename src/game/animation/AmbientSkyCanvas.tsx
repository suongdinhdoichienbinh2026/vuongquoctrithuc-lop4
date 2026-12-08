import React, { useEffect, useRef } from 'react';
import { useGameSettings } from '../gameSettingsContext';

interface LightMote {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  hue: string;
}

const MOTE_COLORS = [
  'rgba(56, 189, 248, 0.42)', // Sky crystal
  'rgba(129, 140, 248, 0.34)', // Indigo glow
  'rgba(251, 191, 36, 0.38)', // Golden sparkle
  'rgba(52, 211, 153, 0.32)', // Emerald shimmer
  'rgba(255, 255, 255, 0.58)', // Cloud light
];

/**
 * Lightweight, visibility-aware HTML5 Canvas backdrop that adds subtle
 * sunlit floating light motes and atmospheric depth behind the Student Shell.
 * - Automatically unmounts on `graphicsQuality === 'low'` or `reduceMotion === true`.
 * - Pauses `requestAnimationFrame` whenever the browser tab is hidden.
 * - Caps particle count (`high`: 30, `standard`: 14) to keep 60fps smooth on mobile.
 */
export const AmbientSkyCanvas: React.FC = () => {
  const { settings } = useGameSettings();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const shouldRender =
    !settings.reduceMotion && settings.graphicsQuality !== 'low';

  useEffect(() => {
    if (!shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particleCount = settings.graphicsQuality === 'high' ? 30 : 14;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const motes: LightMote[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 2 + Math.random() * 4.2,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(0.12 + Math.random() * 0.28),
      alpha: 0.25 + Math.random() * 0.55,
      phase: idx * 0.9 + Math.random() * Math.PI * 2,
      hue: MOTE_COLORS[idx % MOTE_COLORS.length],
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(48, now - lastTime) / 16.67;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Soft atmospheric sun-rays at top-right corner
      if (settings.graphicsQuality === 'high') {
        const rayGrad = ctx.createRadialGradient(
          width * 0.85,
          -40,
          10,
          width * 0.85,
          -40,
          Math.max(width * 0.45, 420),
        );
        rayGrad.addColorStop(0, 'rgba(254, 243, 199, 0.28)');
        rayGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.12)');
        rayGrad.addColorStop(1, 'rgba(238, 244, 250, 0)');
        ctx.fillStyle = rayGrad;
        ctx.fillRect(0, 0, width, height * 0.65);
      }

      // Floating light motes & subtle diamond sparkles
      for (const m of motes) {
        m.x += m.vx * dt + Math.sin(now * 0.0008 + m.phase) * 0.12 * dt;
        m.y += m.vy * dt;

        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const twinkle = 0.65 + 0.35 * Math.sin(now * 0.002 + m.phase);
        ctx.save();
        ctx.globalAlpha = m.alpha * twinkle;
        ctx.fillStyle = m.hue;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();

        if (m.radius > 4.2) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.beginPath();
          ctx.arc(m.x - m.radius * 0.25, m.y - m.radius * 0.25, m.radius * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [settings.graphicsQuality, shouldRender]);

  if (!shouldRender) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-90"
    />
  );
};
