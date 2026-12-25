import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, X, CheckCircle2 } from 'lucide-react';
import { SavedSession } from '../../types/curriculum';
import { audioManager } from '../audioManager';
import { useGameSettings } from '../gameSettingsContext';
import { CharacterAvatar } from '../svg/CharacterAvatar';
import { FloatingStarSvg, Trophy3DSvg } from '../svg/GameArtAssets';
import { GameButton } from '../ui/GameDesignSystem';

export interface PerfectCelebrationEligibilityInput {
  session: SavedSession;
  isFreshCompletion: boolean;
  alreadyCelebrated: boolean;
}

/**
 * Pure eligibility rule for the Phase 3A Perfect-Score Celebration:
 * 1. Learner must have just finished the session (not revisiting old history or reloading).
 * 2. Score must be 100% (`accuracyPercent === 100 && maxScore > 0`).
 * 3. Learner must NOT have unlocked Step-3 detailed solutions during the run.
 * 4. Session must NOT have been celebrated previously (`!alreadyCelebrated`).
 */
export function shouldTriggerPerfectCelebration({
  session,
  isFreshCompletion,
  alreadyCelebrated,
}: PerfectCelebrationEligibilityInput): boolean {
  if (!isFreshCompletion || alreadyCelebrated) return false;
  if (session.maxScore <= 0 || session.accuracyPercent !== 100) return false;
  const usedDetailedSolutionHint = Object.values(session.hintLevels ?? {}).some(
    (level) => level >= 3,
  );
  return !usedDetailedSolutionHint;
}

export function getPerfectCelebrationHeadline(
  score: number,
  maxScore: number,
  showPoints = true,
  correctCount?: number,
  totalQuestions?: number,
): {
  badge: string;
  headline: string;
  subline: string;
} {
  if (!showPoints) {
    const hasCount = typeof totalQuestions === 'number' && totalQuestions > 0;
    const achieved = correctCount ?? totalQuestions;
    return {
      badge: 'TUYỆT VỜI!',
      headline: hasCount
        ? `CHIẾN BINH ĐÃ TRẢ LỜI ĐÚNG ${achieved}/${totalQuestions} CÂU!`
        : 'CHIẾN BINH ĐÃ TRẢ LỜI ĐÚNG TẤT CẢ!',
      subline: 'Chính xác 100% bằng chính nỗ lực tự làm bài của con!',
    };
  }
  const isTenPointScale = Math.abs(maxScore - 10) < 0.01;
  if (isTenPointScale) {
    return {
      badge: 'TUYỆT VỜI!',
      headline: 'CHIẾN BINH ĐÃ CHINH PHỤC ĐIỂM 10!',
      subline: 'Chính xác 100% bằng chính nỗ lực tự làm bài của con!',
    };
  }
  return {
    badge: 'TUYỆT VỜI!',
    headline: `CHIẾN BINH ĐÃ ĐẠT ĐIỂM TUYỆT ĐỐI ${score}/${maxScore}!`,
    subline: 'Xuất sắc! Con đã hoàn thành trọn vẹn 100% bài thử thách!',
  };
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  shape: 'circle' | 'star' | 'ribbon';
  rotation: number;
  vRot: number;
}

const CELEBRATION_PALETTE = [
  '#FACC15', // Gold
  '#38BDF8', // Sky
  '#34D399', // Emerald
  '#F472B6', // Pink
  '#A78BFA', // Violet
  '#FB923C', // Orange
  '#FFFFFF', // White shimmer
];

interface PerfectVictoryOverlayProps {
  open: boolean;
  score: number;
  maxScore: number;
  subjectName: string;
  targetTitle: string;
  showPoints?: boolean;
  correctCount?: number;
  totalQuestions?: number;
  onDismiss: () => void;
}

export const PerfectVictoryOverlay: React.FC<PerfectVictoryOverlayProps> = ({
  open,
  score,
  maxScore,
  subjectName,
  targetTitle,
  showPoints = true,
  correctCount,
  totalQuestions,
  onDismiss,
}) => {
  const { settings } = useGameSettings();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const copy = getPerfectCelebrationHeadline(
    score,
    maxScore,
    showPoints,
    correctCount,
    totalQuestions,
  );

  const allowCanvasFx =
    open && !settings.reduceMotion && settings.graphicsQuality !== 'low';

  // Play victory fanfare + fireworks SFX once when opened
  useEffect(() => {
    if (!open) return;
    audioManager.play('victory', true);
    const burstTimer = window.setTimeout(() => {
      audioManager.play('fireworks', true);
    }, 320);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(burstTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDismiss, open]);

  // HTML5 Canvas Fireworks + Confetti Animation Loop (visibility-aware & cleaned up)
  useEffect(() => {
    if (!allowCanvasFx) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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

    const particles: FireworkParticle[] = [];
    const burstCount = settings.graphicsQuality === 'high' ? 38 : 22;

    const spawnBurst = (cx: number, cy: number) => {
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 5.2;
        const shapes: FireworkParticle['shape'][] = ['circle', 'star', 'ribbon'];
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 3 + Math.random() * 4.5,
          color: CELEBRATION_PALETTE[i % CELEBRATION_PALETTE.length],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          gravity: 0.085,
          shape: shapes[i % shapes.length],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18,
        });
      }
    };

    // Launch initial celebratory bursts around the center trophy card
    spawnBurst(width * 0.24, height * 0.28);
    spawnBurst(width * 0.76, height * 0.26);
    const t1 = window.setTimeout(() => spawnBurst(width * 0.5, height * 0.2), 420);
    const t2 = window.setTimeout(() => spawnBurst(width * 0.2, height * 0.52), 950);
    const t3 = window.setTimeout(() => spawnBurst(width * 0.8, height * 0.5), 1450);

    const drawStar = (x: number, y: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const a2 = a1 + Math.PI / 5;
        ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
        ctx.lineTo(Math.cos(a2) * (r * 0.46), Math.sin(a2) * (r * 0.46));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(40, now - lastTime) / 16.67;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += p.gravity * dt;
        p.vx *= 0.985;
        p.alpha -= p.decay * dt;
        p.rotation += p.vRot * dt;

        if (p.alpha <= 0.02 || p.y > height + 30) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === 'star') {
          drawStar(p.x, p.y, p.size * 1.4, p.rotation);
        } else if (p.shape === 'ribbon') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-p.size, -p.size * 0.42, p.size * 2, p.size * 0.84);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(frame);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [allowCanvasFx, settings.graphicsQuality]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.headline}
      onClick={onDismiss}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
    >
      {allowCanvasFx && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0"
        />
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-xl rounded-3xl border-2 border-amber-300 bg-gradient-to-b from-amber-50 via-white to-sky-50 shadow-2xl p-6 sm:p-8 text-center space-y-5 animate-page-reveal"
      >
        {/* Immediate Skip / Close Button */}
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Đóng chúc mừng và xem chi tiết bài làm"
          className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/90 hover:bg-slate-100 border-2 border-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Floating Stars + 3D Golden Trophy + Celebration Characters */}
        <div className="relative flex items-end justify-center gap-2 sm:gap-4 pt-2">
          <div className="hidden sm:flex flex-col items-center">
            <FloatingStarSvg className="w-7 h-7 animate-star-twinkle mb-1" />
            <CharacterAvatar
              character={settings.heroAvatar}
              mood="celebration"
              size="md"
              animated={!settings.reduceMotion}
            />
          </div>

          <div className="relative flex flex-col items-center">
            <div className="flex items-center gap-2 mb-1">
              <FloatingStarSvg className="w-7 h-7 animate-star-twinkle" />
              <FloatingStarSvg className="w-9 h-9 -mt-2 animate-star-twinkle" />
              <FloatingStarSvg className="w-7 h-7 animate-star-twinkle" />
            </div>
            <Trophy3DSvg className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-md animate-character-celebrate" />
          </div>

          <div className="hidden sm:flex flex-col items-center">
            <FloatingStarSvg className="w-7 h-7 animate-star-twinkle mb-1" />
            <CharacterAvatar
              character="robot_helper"
              mood="victory"
              size="md"
              animated={!settings.reduceMotion}
            />
          </div>
        </div>

        {/* Golden Title Banner */}
        <div className="space-y-2">
          <p className="inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold uppercase tracking-wider text-amber-700">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>{copy.badge}</span>
            <Sparkles className="w-5 h-5 text-amber-500" />
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {copy.headline}
          </h2>
          <p className="text-sm sm:text-base font-semibold text-slate-700">
            {copy.subline}
          </p>
          <p className="text-xs sm:text-sm font-bold text-sky-800 pt-1">
            {subjectName} · {targetTitle}
            {showPoints
              ? ` · Điểm ${score}/${maxScore}`
              : typeof totalQuestions === 'number' && totalQuestions > 0
                ? ` · Đúng ${correctCount ?? totalQuestions}/${totalQuestions} câu`
                : ''}
          </p>
        </div>

        {/* Immediate Action / Skip CTA */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <GameButton variant="amber" size="lg" onClick={onDismiss}>
            <CheckCircle2 className="w-5 h-5" />
            <span>Xem chi tiết bài làm</span>
          </GameButton>
        </div>
      </div>
    </div>,
    document.body,
  );
};
