import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Star, Award, X, ArrowRight } from 'lucide-react';
import { audioManager } from '../audioManager';
import { useGameSettings } from '../gameSettingsContext';
import {
  AchievementUnlockToastPayload,
  LevelUpCelebrationPayload,
  OutfitVariant,
  AccessorySlot,
  PetSlot,
} from '../gamification/gamificationTypes';
import { CharacterAvatar } from '../svg/CharacterAvatar';
import { AchievementBadgeSvg } from '../svg/GameArtAssets';
import { GameButton } from '../ui/GameDesignSystem';

interface LevelUpOverlayProps {
  payload: LevelUpCelebrationPayload | null;
  equippedOutfit: OutfitVariant;
  equippedAccessory: AccessorySlot;
  equippedPet: PetSlot;
  onDismiss: () => void;
}

export const LevelUpOverlay: React.FC<LevelUpOverlayProps> = ({
  payload,
  equippedOutfit,
  equippedAccessory,
  equippedPet,
  onDismiss,
}) => {
  const { settings } = useGameSettings();

  useEffect(() => {
    if (!payload) return;
    audioManager.play('level_up', true);

    if (!settings.reduceMotion) {
      try {
        void confetti({
          particleCount: 65,
          spread: 75,
          origin: { y: 0.52 },
          colors: ['#0284C7', '#FACC15', '#10B981', '#8B5CF6', '#FB7185'],
          disableForReducedMotion: true,
        });
      } catch {
        // Ignore confetti errors in headless contexts
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDismiss, payload, settings.reduceMotion]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chúc mừng thăng cấp Cấp ${payload.toLevel}`}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
      onClick={onDismiss}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white border-2 border-amber-300 shadow-2xl p-6 sm:p-8 text-center space-y-5 animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Bỏ qua hiệu ứng thăng cấp"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 text-sm font-extrabold text-amber-700">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>THĂNG CẤP CHIẾN BINH · CẤP {payload.fromLevel} → CẤP {payload.toLevel}</span>
        </div>

        <div className="flex items-center justify-center gap-4 py-1">
          <AchievementBadgeSvg
            tier={payload.levelDef.badgeTier}
            unlocked
            className="w-20 h-24 drop-shadow-md"
          />
          <CharacterAvatar
            character={settings.heroAvatar}
            mood="celebration"
            size="md"
            outfitVariant={equippedOutfit}
            accessorySlot={equippedAccessory}
            petSlot={equippedPet}
            animated={!settings.reduceMotion}
          />
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
            {payload.levelDef.title}
          </h2>
          <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
            {payload.levelDef.congratsMessage}
          </p>
        </div>

        <div className="rounded-2xl bg-amber-50/90 border-2 border-amber-200 p-4 space-y-2 text-left">
          {payload.bonusStars > 0 && (
            <div className="flex items-center gap-2.5 text-sm font-extrabold text-amber-950">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0" />
              <span>Thưởng thăng cấp: +{payload.bonusStars} Sao thưởng</span>
            </div>
          )}
          {payload.unlockedCosmetic && (
            <div className="flex items-center gap-2.5 text-sm font-bold text-violet-900">
              <Award className="w-5 h-5 text-violet-600 shrink-0" />
              <span>
                Mở khóa trang trí mới:{' '}
                <strong className="font-extrabold">{payload.unlockedCosmetic.title}</strong>
              </span>
            </div>
          )}
        </div>

        <div className="flex justify-center pt-1">
          <GameButton variant="amber" size="lg" onClick={onDismiss}>
            <span>Tiếp tục phiêu lưu</span>
            <ArrowRight className="w-5 h-5" />
          </GameButton>
        </div>
      </div>
    </div>
  );
};

export const AchievementUnlockToast: React.FC<{
  payload: AchievementUnlockToastPayload | null;
  onDismiss: () => void;
}> = ({ payload, onDismiss }) => {
  useEffect(() => {
    if (!payload) return;
    const timer = window.setTimeout(onDismiss, 6500);
    return () => window.clearTimeout(timer);
  }, [onDismiss, payload]);

  if (!payload) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[65] max-w-sm w-[calc(100vw-2.5rem)] rounded-2xl bg-white border-2 border-amber-400 shadow-2xl p-4 flex items-center gap-3.5 animate-page-reveal"
    >
      <AchievementBadgeSvg
        tier={payload.achievement.tier}
        unlocked
        className="w-12 h-14 shrink-0"
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-extrabold text-amber-700 uppercase tracking-wide">
          Mở khóa Huy hiệu mới!
        </p>
        <p className="font-display text-base font-extrabold text-slate-950 truncate">
          {payload.achievement.title}
        </p>
        <p className="text-xs font-bold text-emerald-700 tabular-nums mt-0.5">
          +{payload.achievement.xpReward} XP · +{payload.achievement.starReward} Sao thưởng
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Đóng thông báo huy hiệu"
        className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
