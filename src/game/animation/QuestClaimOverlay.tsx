import React, { useEffect } from 'react';
import { Award, CheckCircle2, Gift, Sparkles, Star, X, Zap } from 'lucide-react';
import { useGameSettings } from '../gameSettingsContext';
import { QuestClaimCelebrationPayload } from '../quests/questTypes';
import { CharacterAvatar } from '../svg/CharacterAvatar';
import { useGamification } from '../gamification/gamificationContext';

interface QuestClaimOverlayProps {
  payload: QuestClaimCelebrationPayload | null;
  onClose: () => void;
}

export const QuestClaimOverlay: React.FC<QuestClaimOverlayProps> = ({
  payload,
  onClose,
}) => {
  const { settings } = useGameSettings();
  const { state: gState } = useGamification();

  useEffect(() => {
    if (!payload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, payload]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vinh danh hoàn thành nhiệm vụ"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-md rounded-3xl bg-white border-2 border-amber-300 shadow-2xl p-6 sm:p-7 text-center space-y-5 ${
          settings.reduceMotion ? '' : 'animate-page-reveal'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-700">
            <Sparkles className="w-4 h-4" />
            <span>Hoàn thành nhiệm vụ xuất sắc!</span>
          </div>

          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 border-2 border-amber-200 flex items-center justify-center shadow-sm">
            <CharacterAvatar
              character={settings.heroAvatar}
              mood="celebration"
              size="sm"
              outfitVariant={gState.profile.equippedOutfit}
              accessorySlot={gState.profile.equippedAccessory}
              petSlot={gState.profile.equippedPet}
              animated={!settings.reduceMotion}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-extrabold text-slate-950 leading-snug">
            {payload.title}
          </h2>
          <p className="text-sm text-slate-600">
            Phần thưởng đã được cộng vào hành trang chiến binh (độc lập với điểm kiểm tra).
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800">
              <Zap className="w-4 h-4" />
              <span>Kinh nghiệm</span>
            </div>
            <p className="font-display text-2xl font-extrabold text-sky-900 tabular-nums mt-0.5">
              +{payload.xpAwarded} XP
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>Sao thưởng</span>
            </div>
            <p className="font-display text-2xl font-extrabold text-amber-900 tabular-nums mt-0.5">
              +{payload.starsAwarded} Sao
            </p>
          </div>
        </div>

        {(payload.badgeLabel || payload.cosmeticTitle) && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-left space-y-1">
            {payload.badgeLabel && (
              <p className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Danh hiệu nhiệm vụ: {payload.badgeLabel}</span>
              </p>
            )}
            {payload.cosmeticTitle && (
              <p className="text-sm font-bold text-indigo-900 flex items-center gap-2">
                <Gift className="w-4 h-4 text-indigo-700 shrink-0" />
                <span>Mở khóa vật phẩm trang trí: {payload.cosmeticTitle}</span>
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-base font-extrabold game-btn-primary cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Tuyệt vời! Tiếp tục hành trình</span>
        </button>
      </div>
    </div>
  );
};
