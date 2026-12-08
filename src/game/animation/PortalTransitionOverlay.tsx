import React, { useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { SubjectId } from '../../types/curriculum';
import { audioManager } from '../audioManager';
import { useGameSettings } from '../gameSettingsContext';
import { getKingdomTheme } from '../kingdomThemes';
import { CharacterAvatar } from '../svg/CharacterAvatar';
import { PortalRingSvg } from '../svg/GameArtAssets';

export interface PortalDestination {
  kind: 'kingdom' | 'valley';
  subjectId?: SubjectId;
  title: string;
  subtitle: string;
}

interface PortalTransitionOverlayProps {
  destination: PortalDestination | null;
  onComplete: () => void;
}

/**
 * Short, smooth Sci-Fi Fantasy Portal Transition overlay when entering a
 * Kingdom or Thung lũng Rèn luyện from the World Adventure Map.
 * - Instantaneous bypass when `reduceMotion` is enabled.
 * - Skippable immediately on click/tap or Escape key.
 * - Auto-completes in ~460ms so navigation always stays snappy.
 */
export const PortalTransitionOverlay: React.FC<PortalTransitionOverlayProps> = ({
  destination,
  onComplete,
}) => {
  const { settings } = useGameSettings();

  useEffect(() => {
    if (!destination) return;

    if (settings.reduceMotion) {
      onComplete();
      return;
    }

    audioManager.play('portal');
    const timer = window.setTimeout(() => {
      onComplete();
    }, 480);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.clearTimeout(timer);
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [destination, onComplete, settings.reduceMotion]);

  if (!destination || settings.reduceMotion) return null;

  const theme = destination.subjectId ? getKingdomTheme(destination.subjectId) : null;
  const primaryHex = theme?.portalPrimaryHex ?? '#34D399';
  const secondaryHex = theme?.portalSecondaryHex ?? '#0284C7';
  const guideChar = theme?.guideCharacter ?? 'robot_helper';

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={onComplete}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm cursor-pointer animate-page-reveal"
    >
      <div className="relative flex flex-col items-center text-center max-w-md w-full">
        {/* Swirling Sci-Fi Fantasy Portal Ring */}
        <div className="relative w-52 h-52 flex items-center justify-center">
          <div className="absolute inset-0 animate-portal-rotate">
            <PortalRingSvg
              primaryHex={primaryHex}
              secondaryHex={secondaryHex}
              className="w-full h-full"
            />
          </div>
          <div className="relative z-10 w-28 h-28 rounded-full bg-white/95 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
            <CharacterAvatar
              character={guideChar}
              mood="greeting"
              size="sm"
              animated={false}
            />
          </div>
        </div>

        <div className="mt-4 space-y-1.5 text-white drop-shadow">
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-200 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Đang mở cổng dịch chuyển</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
            {destination.title}
          </h2>
          <p className="text-sm font-semibold text-sky-100">{destination.subtitle}</p>
        </div>

        <p className="mt-4 text-xs font-semibold text-slate-300">
          Chạm bất kỳ đâu để vào ngay
        </p>
      </div>
    </div>
  );
};
