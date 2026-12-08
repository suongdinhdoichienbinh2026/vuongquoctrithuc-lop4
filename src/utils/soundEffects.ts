import confetti from 'canvas-confetti';
import { audioManager } from '../game/audioManager';

export function playCorrectSound(enabled: boolean): void {
  audioManager.play('correct', enabled);
}

export function playWrongSound(enabled: boolean): void {
  audioManager.play('incorrect', enabled);
}

export function playPartialSound(enabled: boolean): void {
  audioManager.play('partial', enabled);
}

export function playLowTimeWarningSound(enabled: boolean): void {
  audioManager.play('countdown', enabled);
}

export function playPerfectFanfare(enabled: boolean): void {
  audioManager.play('victory', enabled);
}

export function playButtonClickSound(): void {
  audioManager.play('click');
}

export function playPortalTransitionSound(): void {
  audioManager.play('portal');
}

export function playTreasureOpenSound(): void {
  audioManager.play('treasure');
}

export function triggerPerfectFireworks(): void {
  if (typeof window === 'undefined') return;
  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.reduceMotion === 'true';
  if (prefersReducedMotion) return;

  const isLowGraphics = document.documentElement.dataset.graphics === 'low';
  const scale = isLowGraphics ? 0.5 : 1;
  const colors = ['#0284c7', '#10b981', '#f59e0b', '#a855f7', '#0ea5e9', '#facc15'];

  const fire = (originX: number, originY: number, particleCount: number) => {
    void confetti({
      particleCount: Math.round(particleCount * scale),
      spread: 75,
      startVelocity: 42,
      origin: { x: originX, y: originY },
      colors,
      ticks: 180,
      zIndex: 9999,
    });
  };

  fire(0.25, 0.65, 50);
  setTimeout(() => fire(0.75, 0.65, 50), 220);
  setTimeout(() => fire(0.5, 0.45, 70), 480);
  setTimeout(() => fire(0.3, 0.5, 40), 820);
  setTimeout(() => fire(0.7, 0.5, 40), 1050);
}
