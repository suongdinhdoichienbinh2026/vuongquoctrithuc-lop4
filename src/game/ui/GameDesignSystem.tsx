import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Volume2,
  VolumeX,
  Music,
  Sparkles,
  SlidersHorizontal,
  Target,
  X,
  Eye,
  User,
} from 'lucide-react';
import { getWarriorAvatarUrl } from '../../data/subjects';
import { audioManager } from '../audioManager';
import { GraphicsQuality, HeroAvatarId, useGameSettings } from '../gameSettingsContext';
import { useGamification } from '../gamification/gamificationContext';
import { CharacterAvatar, CharacterId } from '../svg/CharacterAvatar';
import { KnowledgeCrystalSvg, AchievementBadgeSvg } from '../svg/GameArtAssets';

/* ============================================================================
   1. GAME BUTTON (3D Tactile Depth + Click SFX)
   ============================================================================ */
export type GameButtonVariant =
  | 'primary'
  | 'amber'
  | 'emerald'
  | 'violet'
  | 'secondary'
  | 'ghost';

interface GameButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GameButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  silent?: boolean;
}

const BUTTON_VARIANT_CLASS: Record<GameButtonVariant, string> = {
  primary: 'bg-sky-600 hover:bg-sky-500 text-white game-btn-primary',
  amber: 'bg-amber-500 hover:bg-amber-400 text-slate-950 game-btn-amber',
  emerald: 'bg-emerald-600 hover:bg-emerald-500 text-white game-btn-emerald',
  violet: 'bg-violet-600 hover:bg-violet-500 text-white game-btn-violet',
  secondary:
    'bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-300 game-btn-secondary',
  ghost: 'bg-transparent hover:bg-slate-100 text-slate-800',
};

const BUTTON_SIZE_CLASS: Record<NonNullable<GameButtonProps['size']>, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm rounded-xl',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base rounded-xl',
  lg: 'min-h-[50px] px-6 py-3.5 text-base rounded-2xl',
};

export const GameButton: React.FC<GameButtonProps> = ({
  variant = 'primary',
  size = 'md',
  silent = false,
  className = '',
  onClick,
  children,
  ...rest
}) => {
  return (
    <button
      type={rest.type ?? 'button'}
      onClick={(e) => {
        if (!silent) audioManager.play('click');
        onClick?.(e);
      }}
      className={`inline-flex items-center justify-center gap-2 font-bold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${BUTTON_VARIANT_CLASS[variant]} ${BUTTON_SIZE_CLASS[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

/* ============================================================================
   2. GAME CARD & GAME PANEL
   ============================================================================ */
export const GameCard: React.FC<{
  children: React.ReactNode;
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}> = ({ children, interactive = false, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`${interactive ? 'game-surface-interactive cursor-pointer' : 'game-surface'} rounded-3xl ${className}`}
  >
    {children}
  </div>
);

export const GamePanel: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <section className={`game-panel-glow rounded-3xl p-5 sm:p-7 ${className}`}>
    {children}
  </section>
);

/* ============================================================================
   3. GAME PROGRESS BAR (3D Beveled Track + Smooth GPU Fill)
   ============================================================================ */
export const GameProgressBar: React.FC<{
  percent: number;
  barClassName?: string;
  label?: string;
  valueText?: string;
}> = ({ percent, barClassName = 'bg-sky-600', label, valueText }) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div className="space-y-1.5">
      {(label || valueText) && (
        <div className="flex items-center justify-between gap-2 text-sm">
          {label && <span className="font-bold text-slate-700">{label}</span>}
          {valueText && (
            <span className="font-mono font-bold text-slate-950 tabular-nums">
              {valueText}
            </span>
          )}
        </div>
      )}
      <div className="h-3 rounded-full bg-slate-200/90 border border-slate-300/70 overflow-hidden p-0.5 shadow-inner">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out relative overflow-hidden ${barClassName}`}
          style={{ width: `${Math.max(clamped > 0 ? 6 : 0, clamped)}%` }}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. LEVEL INDICATOR (Derived strictly from real completed sessions)
   ============================================================================ */
export function computeLearnerRankFromSessions(completedCount: number, perfectCount: number) {
  const milestones = completedCount + perfectCount * 2;
  const level = Math.min(10, Math.max(1, Math.floor(milestones / 3) + 1));
  const titles = [
    'Tân Binh Tri Thức',
    'Chiến Binh Tập Sự',
    'Chiến Binh Khám Phá',
    'Hiệp Sĩ Chinh Phục',
    'Chiến Binh Sao Vàng',
    'Kỵ Sĩ Ánh Sáng',
    'Bậc Thầy Luyện Tập',
    'Thủ Lĩnh Tri Thức',
    'Huyền Thoại Điểm 10',
    'Đại Chiến Binh Vương Quốc',
  ];
  return {
    level,
    title: titles[level - 1] ?? titles[0],
    nextProgressPercent: Math.min(100, Math.round(((milestones % 3) / 3) * 100)),
  };
}

export const LevelIndicator: React.FC<{
  completedCount: number;
  perfectCount: number;
}> = ({ completedCount, perfectCount }) => {
  const rank = computeLearnerRankFromSessions(completedCount, perfectCount);
  return (
    <div className="inline-flex items-center gap-2.5">
      <KnowledgeCrystalSvg color="sky" className="w-7 h-7 shrink-0 animate-crystal-glow" />
      <div className="min-w-0">
        <p className="text-xs font-bold text-sky-800 tabular-nums leading-tight">
          Cấp {rank.level} · {completedCount} bài hoàn thành
        </p>
        <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
          {rank.title}
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   5. GAME TOOLTIP & GAME DIALOG
   ============================================================================ */
export const GameTooltip: React.FC<{
  text: string;
  children: React.ReactNode;
}> = ({ text, children }) => (
  <span className="relative group inline-flex items-center">
    {children}
    <span
      role="tooltip"
      className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold whitespace-nowrap shadow-lg z-50"
    >
      {text}
    </span>
  </span>
);

export const GameDialog: React.FC<{
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}> = ({ open, title, subtitle, onClose, footer, children }) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-slate-950/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="game-surface rounded-3xl w-full max-w-xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[min(90dvh,calc(100dvh-2rem))] flex flex-col overflow-hidden animate-page-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/90 px-5 sm:px-6 pt-5 pb-3.5 shrink-0">
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5 leading-snug">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 sm:px-6 py-4">{children}</div>
        {footer && (
          <div className="border-t border-slate-200/90 bg-slate-50/70 px-5 sm:px-6 py-3 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
};

/* ============================================================================
   6. MISSION CARD, REWARD CARD & NAVIGATION PORTAL
   ============================================================================ */
export const MissionCard: React.FC<{
  kicker: string;
  title: string;
  description?: string;
  progressPercent?: number;
  action?: React.ReactNode;
  className?: string;
}> = ({ kicker, title, description, progressPercent, action, className = '' }) => (
  <div className={`game-surface rounded-2xl p-5 flex flex-col justify-between gap-4 ${className}`}>
    <div className="space-y-1.5">
      <p className="text-xs font-bold text-sky-800">{kicker}</p>
      <h3 className="font-display text-lg font-extrabold text-slate-950">{title}</h3>
      {description && <p className="text-sm text-slate-700 leading-relaxed">{description}</p>}
    </div>
    <div className="space-y-3">
      {progressPercent !== undefined && (
        <GameProgressBar percent={progressPercent} valueText={`${progressPercent}%`} />
      )}
      {action}
    </div>
  </div>
);

export const RewardCard: React.FC<{
  title: string;
  subtitle: string;
  tier?: 'gold' | 'sky' | 'emerald' | 'violet';
  unlocked: boolean;
}> = ({ title, subtitle, tier = 'gold', unlocked }) => (
  <div
    className={`game-surface rounded-2xl p-4 flex items-center gap-3.5 transition-opacity ${
      unlocked ? 'opacity-100' : 'opacity-65'
    }`}
  >
    <AchievementBadgeSvg tier={tier} unlocked={unlocked} className="w-12 h-14 shrink-0" />
    <div className="min-w-0">
      <p className="font-display text-base font-extrabold text-slate-950 leading-snug">
        {title}
      </p>
      <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">{subtitle}</p>
    </div>
  </div>
);

export const NavigationPortal: React.FC<{
  label: string;
  sublabel?: string;
  onClick: () => void;
  className?: string;
}> = ({ label, sublabel, onClick, className = '' }) => (
  <button
    type="button"
    onClick={() => {
      audioManager.play('portal');
      onClick();
    }}
    className={`game-surface-interactive rounded-2xl px-4 py-3 flex items-center gap-3 text-left cursor-pointer ${className}`}
  >
    <KnowledgeCrystalSvg color="violet" className="w-8 h-8 shrink-0" />
    <div className="min-w-0">
      <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
        {label}
      </p>
      {sublabel && <p className="text-xs font-medium text-slate-600 truncate">{sublabel}</p>}
    </div>
  </button>
);

/* ============================================================================
   7. GAME HUD BAR + AUDIO / GRAPHICS / AVATAR CONTROL DIALOG
   ============================================================================ */
export const GameHUD: React.FC<{
  completedCount?: number;
  perfectCount?: number;
  pendingWrongCount?: number;
  dailyMissionLabel?: string;
  dailyMissionPercent?: number;
  onOpenQuests?: () => void;
  onOpenValley?: () => void;
  onOpenProgress: () => void;
}> = ({
  completedCount = 0,
  dailyMissionLabel,
  dailyMissionPercent = 0,
  onOpenQuests,
  onOpenProgress,
}) => {
  const { settings, isSoundEffectivelyOn, toggleMuteAll } = useGameSettings();
  const {
    state: gState,
    levelProgress,
    availableStars,
    achievementDefinitions,
  } = useGamification();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [avatarImgFailed, setAvatarImgFailed] = useState(false);

  const unlockedBadgesCount = Object.keys(gState.playerAchievements).length;
  const totalBadgesCount = achievementDefinitions.filter(
    (a) => a.isActive && a.status === 'published',
  ).length;

  const cleanDailyMissionLabel = dailyMissionLabel
    ? dailyMissionLabel.replace(/^Nhiệm vụ hôm nay:\s*/i, '').trim()
    : '';

  return (
    <>
      <div className="rounded-3xl bg-gradient-to-r from-sky-50/95 via-white to-amber-50/70 border-2 border-sky-200/90 shadow-[0_5px_0_0_#bae6fd,0_12px_24px_-12px_rgba(14,116,144,0.16)] px-4 py-3.5 sm:px-5 sm:py-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Left: 3D Warrior Portrait Medallion + Nickname + Level & XP Progress */}
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                setSettingsOpen(true);
              }}
              title="Chọn nhân vật Chiến binh & Cài đặt game"
              className="relative w-14 h-14 rounded-2xl bg-sky-100 border-2 border-white ring-2 ring-sky-300/80 hover:ring-sky-500 flex items-center justify-center overflow-hidden shrink-0 cursor-pointer shadow-sm transition-all"
            >
              {!avatarImgFailed ? (
                <img
                  src={getWarriorAvatarUrl(settings.heroAvatar)}
                  alt={gState.profile.displayName}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <CharacterAvatar
                  character={settings.heroAvatar}
                  mood="happy"
                  size="xs"
                  outfitVariant={gState.profile.equippedOutfit}
                  accessorySlot={gState.profile.equippedAccessory}
                  petSlot={gState.profile.equippedPet}
                  animated={false}
                  className="w-12 h-12"
                />
              )}
              <span className="absolute bottom-0 inset-x-0 bg-slate-950/75 text-[10px] font-mono font-extrabold text-amber-200 text-center leading-4 tabular-nums">
                Cấp {levelProgress.currentLevelDef.level}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                onOpenProgress();
              }}
              className="text-left min-w-0 flex-1 max-w-md cursor-pointer group"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="font-display text-lg sm:text-xl font-extrabold text-slate-900 truncate group-hover:text-sky-800 transition-colors">
                  {gState.profile.displayName}
                </span>
                <span className="text-sm font-bold text-sky-800 whitespace-nowrap">
                  {levelProgress.currentLevelDef.title}
                </span>
              </div>
              <div className="mt-1.5 max-w-sm">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700 tabular-nums mb-1">
                  <span className="font-mono text-sky-900 font-extrabold">
                    {levelProgress.totalXp.toLocaleString('vi-VN')} XP
                  </span>
                  <span className="truncate ml-2 text-slate-700 font-semibold">
                    {levelProgress.isMaxLevel
                      ? 'Cấp tối đa'
                      : `Còn ${levelProgress.xpRemainingToNext.toLocaleString('vi-VN')} XP lên Cấp ${levelProgress.nextLevelDef?.level}`}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-sky-100 border border-sky-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 transition-all duration-500"
                    style={{
                      width: `${Math.max(levelProgress.progressPercent > 0 ? 6 : 0, levelProgress.progressPercent)}%`,
                    }}
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Right: Consolidated Non-Duplicate Achievement Metrics + Audio & Customize */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-[15px] font-extrabold tabular-nums">
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  onOpenProgress();
                }}
                title="Kho Sao thưởng & Vật phẩm trang trí"
                className="inline-flex items-center gap-1.5 text-amber-800 hover:text-amber-700 cursor-pointer whitespace-nowrap transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{availableStars} Sao</span>
              </button>

              <span className="h-4 w-px bg-sky-200" aria-hidden="true" />

              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  onOpenProgress();
                }}
                title="Bộ sưu tập Huy hiệu thành tích"
                className="inline-flex items-center gap-1.5 text-violet-900 hover:text-violet-700 cursor-pointer whitespace-nowrap transition-colors"
              >
                <Award className="w-4 h-4 text-violet-700 shrink-0" />
                <span>
                  {unlockedBadgesCount}/{totalBadgesCount} Huy hiệu
                </span>
              </button>

              <span className="h-4 w-px bg-sky-200 hidden sm:inline-block" aria-hidden="true" />

              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  onOpenProgress();
                }}
                title="Tổng số bài đã hoàn thành"
                className="hidden sm:inline-flex items-center gap-1.5 text-sky-900 hover:text-sky-700 cursor-pointer whitespace-nowrap transition-colors"
              >
                <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
                <span>{completedCount} bài xong</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <GameTooltip text={isSoundEffectivelyOn ? 'Tắt toàn bộ âm thanh' : 'Bật âm thanh game'}>
                <button
                  type="button"
                  onClick={toggleMuteAll}
                  aria-label={isSoundEffectivelyOn ? 'Tắt toàn bộ âm thanh' : 'Bật âm thanh'}
                  className="w-11 h-11 rounded-xl border-2 border-sky-200 bg-white hover:bg-sky-50 text-slate-800 flex items-center justify-center cursor-pointer transition-colors"
                >
                  {isSoundEffectivelyOn ? (
                    <Volume2 className="w-5 h-5 text-emerald-700" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-slate-600" />
                  )}
                </button>
              </GameTooltip>

              <GameButton
                variant="secondary"
                size="sm"
                onClick={() => setSettingsOpen(true)}
                aria-label="Cài đặt âm thanh, đồ họa và nhân vật"
              >
                <SlidersHorizontal className="w-4 h-4 text-sky-700" />
                <span className="hidden sm:inline">Tùy chỉnh</span>
              </GameButton>
            </div>
          </div>
        </div>

        {/* Compact Active Daily Mission Strip (Zero Duplicate Prefix) */}
        {cleanDailyMissionLabel && (
          <div className="pt-3 border-t border-sky-200/80 flex flex-wrap items-center justify-between gap-2 text-sm sm:text-[15px]">
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                if (onOpenQuests) onOpenQuests();
                else onOpenProgress();
              }}
              className="inline-flex items-center gap-2 font-bold text-slate-800 hover:text-sky-800 cursor-pointer text-left min-w-0"
            >
              <Target className="w-4 h-4 text-emerald-700 shrink-0" />
              <span className="font-extrabold text-emerald-800 whitespace-nowrap">
                Nhiệm vụ hôm nay:
              </span>
              <span className="truncate text-slate-900">{cleanDailyMissionLabel}</span>
            </button>
            <span
              className={`inline-flex items-center gap-1.5 font-extrabold whitespace-nowrap ${
                dailyMissionPercent >= 100
                  ? 'text-emerald-800'
                  : 'font-mono text-sky-800 tabular-nums'
              }`}
            >
              {dailyMissionPercent >= 100 ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Đã hoàn thành</span>
                </>
              ) : (
                `${dailyMissionPercent}%`
              )}
            </span>
          </div>
        )}
      </div>

      <GameControlPanelDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};

const ToggleSwitchVisual: React.FC<{
  checked: boolean;
  accent?: 'sky' | 'emerald' | 'violet';
}> = ({ checked, accent = 'sky' }) => {
  const activeBg =
    accent === 'emerald'
      ? 'bg-emerald-600'
      : accent === 'violet'
      ? 'bg-violet-600'
      : 'bg-sky-600';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 ${
        checked ? activeBg : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform duration-150 ${
          checked ? 'translate-x-5.5' : 'translate-x-1'
        }`}
      />
    </span>
  );
};

export const GameControlPanelDialog: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const {
    settings,
    setGraphicsQuality,
    setReduceMotion,
    setHeroAvatar,
    updateAudio,
  } = useGameSettings();

  const qualityOptions: { id: GraphicsQuality; label: string; desc: string }[] = [
    { id: 'high', label: 'Đẹp mắt', desc: 'Đầy đủ hiệu ứng' },
    { id: 'standard', label: 'Cân bằng', desc: 'Mượt & ổn định' },
    { id: 'low', label: 'Nhẹ máy', desc: 'Tiết kiệm pin' },
  ];

  const heroChoices: { id: HeroAvatarId; label: string; character: CharacterId }[] = [
    { id: 'warrior_boy', label: 'Chiến binh nam', character: 'warrior_boy' },
    { id: 'warrior_girl', label: 'Chiến binh nữ', character: 'warrior_girl' },
  ];

  const isMuted = settings.audio.mutedAll;
  const masterPercent = Math.round(settings.audio.masterVolume * 100);
  const bgmActive = !isMuted && settings.audio.bgmEnabled;
  const sfxActive = !isMuted && settings.audio.sfxEnabled;

  return (
    <GameDialog
      open={open}
      onClose={onClose}
      title="Cài đặt Thế giới Tri thức"
      subtitle="Tùy chỉnh nhân vật, âm thanh và hiển thị"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-500">
            Thay đổi được tự động lưu ngay
          </p>
          <GameButton variant="primary" size="sm" onClick={onClose}>
            Xong
          </GameButton>
        </div>
      }
    >
      <div className="space-y-4">
        {/* 1. Nhân vật đại diện (compact horizontal cards) */}
        <section className="space-y-2">
          <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
            <User className="w-4 h-4 text-sky-700" />
            <span>Nhân vật đại diện</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {heroChoices.map((choice) => {
              const active = settings.heroAvatar === choice.id;
              const isGirl = choice.id === 'warrior_girl';
              return (
                <button
                  key={choice.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    audioManager.play('star');
                    setHeroAvatar(choice.id);
                  }}
                  className={`relative rounded-2xl p-2.5 pr-3.5 border-2 flex items-center gap-3 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? isGirl
                        ? 'bg-violet-50/90 border-violet-600 text-violet-950'
                        : 'bg-sky-50/90 border-sky-600 text-sky-950'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <CharacterAvatar
                    character={choice.character}
                    mood={active ? 'happy' : 'idle'}
                    size="sm"
                    animated={false}
                    className="w-14 h-14 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold truncate">{choice.label}</p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        active
                          ? isGirl
                            ? 'text-violet-700'
                            : 'text-sky-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {active ? 'Đang chọn' : 'Nhấn để chọn'}
                    </p>
                  </div>
                  {active && (
                    <span
                      className={`w-6 h-6 rounded-full text-white flex items-center justify-center shrink-0 ${
                        isGirl ? 'bg-violet-600' : 'bg-sky-600'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Âm thanh (1 thanh âm lượng tổng + 2 công tắc bật/tắt nhanh) */}
        <section className="space-y-2.5 pt-3.5 border-t border-slate-200/90">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-600" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-700" />
              )}
              <span>Âm thanh</span>
            </h3>
            <button
              type="button"
              role="switch"
              aria-checked={!isMuted}
              onClick={() => updateAudio({ mutedAll: !isMuted })}
              className="inline-flex items-center gap-2 min-h-[36px] px-1.5 rounded-xl cursor-pointer transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span
                className={`text-xs font-bold whitespace-nowrap ${
                  isMuted ? 'text-rose-700' : 'text-emerald-700'
                }`}
              >
                {isMuted ? 'Đang tắt' : 'Đang bật'}
              </span>
              <ToggleSwitchVisual checked={!isMuted} accent="emerald" />
            </button>
          </div>

          <div
            className={`rounded-2xl bg-slate-50 border border-slate-200/90 p-3.5 space-y-3 transition-opacity duration-150 ${
              isMuted ? 'opacity-60' : 'opacity-100'
            }`}
          >
            {/* Thanh âm lượng tổng */}
            <label className="block space-y-1.5">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 tabular-nums">
                <span>Âm lượng tổng</span>
                <span className={isMuted ? 'text-slate-500' : 'text-sky-700'}>
                  {isMuted ? '0% (Đã tắt)' : `${masterPercent}%`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                aria-label="Âm lượng tổng"
                value={isMuted ? 0 : masterPercent}
                onChange={(e) => {
                  const nextVol = Number(e.target.value) / 100;
                  updateAudio({
                    masterVolume: nextVol,
                    mutedAll: nextVol === 0,
                  });
                }}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </label>

            {/* 2 công tắc bật/tắt nhanh */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                role="switch"
                aria-checked={bgmActive}
                onClick={() =>
                  updateAudio({
                    bgmEnabled: !bgmActive,
                    mutedAll: false,
                  })
                }
                className={`min-h-[48px] rounded-xl border px-3 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  bgmActive
                    ? 'bg-white border-violet-300 text-slate-900'
                    : 'bg-white/80 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Music
                    className={`w-4 h-4 shrink-0 ${
                      bgmActive ? 'text-violet-600' : 'text-slate-400'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold leading-tight truncate">
                      Nhạc nền
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      {bgmActive ? 'Đang bật' : 'Đang tắt'}
                    </p>
                  </div>
                </div>
                <ToggleSwitchVisual checked={bgmActive} accent="violet" />
              </button>

              <button
                type="button"
                role="switch"
                aria-checked={sfxActive}
                onClick={() => {
                  const next = !sfxActive;
                  updateAudio({ sfxEnabled: next, mutedAll: false });
                  if (next) audioManager.play('correct', true);
                }}
                className={`min-h-[48px] rounded-xl border px-3 py-2 flex items-center justify-between gap-2.5 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  sfxActive
                    ? 'bg-white border-emerald-300 text-slate-900'
                    : 'bg-white/80 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Sparkles
                    className={`w-4 h-4 shrink-0 ${
                      sfxActive ? 'text-amber-500' : 'text-slate-400'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold leading-tight truncate">
                      Âm thanh hiệu ứng
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      {sfxActive ? 'Đang bật' : 'Đang tắt'}
                    </p>
                  </div>
                </div>
                <ToggleSwitchVisual checked={sfxActive} accent="emerald" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Hiển thị & Hiệu ứng */}
        <section className="space-y-2.5 pt-3.5 border-t border-slate-200/90">
          <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-sky-700" />
            <span>Hiển thị &amp; Hiệu ứng</span>
          </h3>

          <div className="grid grid-cols-3 gap-2">
            {qualityOptions.map((opt) => {
              const active = settings.graphicsQuality === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    audioManager.play('click');
                    setGraphicsQuality(opt.id);
                  }}
                  className={`rounded-xl px-3 py-2.5 border-2 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? 'bg-sky-50/90 border-sky-600 text-sky-950'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs sm:text-sm font-extrabold truncate">{opt.label}</p>
                    {active && <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-snug">
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.reduceMotion}
            onClick={() => setReduceMotion(!settings.reduceMotion)}
            className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-slate-300 px-3.5 py-2.5 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                Tắt hiệu ứng chuyển cảnh
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600 leading-snug">
                Giảm chuyển động, dịu mắt &amp; mượt hơn trên máy yếu
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-bold text-slate-600">
                {settings.reduceMotion ? 'Bật' : 'Tắt'}
              </span>
              <ToggleSwitchVisual checked={settings.reduceMotion} accent="sky" />
            </div>
          </button>
        </section>
      </div>
    </GameDialog>
  );
};
