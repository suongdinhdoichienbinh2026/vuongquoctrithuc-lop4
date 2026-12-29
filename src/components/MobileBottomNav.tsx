import React from 'react';
import {
  Award,
  BookOpen,
  Gamepad2,
  Lock,
  Map as MapIcon,
  RotateCcw,
  Target,
} from 'lucide-react';
import { useSharedCurriculum } from '../firebase/sharedCurriculumContext';
import { resolveCatalogEntryAccess } from '../utils/accessControl';
import {
  buildMobileBottomTabs,
  isMobileTabActive,
  shouldShowMobileBottomNav,
} from '../utils/mobileNavHelper';
import { AppRoute, NavRoute } from './Header';

interface MobileBottomNavProps {
  activeRoute: AppRoute;
  pendingWrongCount?: number;
  claimableQuestCount?: number;
  onNavigate: (route: NavRoute) => void;
}

const TAB_ICONS: Record<NavRoute, React.ComponentType<{ className?: string }>> = {
  map: MapIcon,
  catalog: BookOpen,
  valley: RotateCcw,
  quests: Target,
  minigames: Gamepad2,
  progress: Award,
  admin: Award,
};

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeRoute,
  pendingWrongCount = 0,
  claimableQuestCount = 0,
  onNavigate,
}) => {
  const { accessControl, viewerRole, allUnfilteredSubjects, getFeatureAccess } =
    useSharedCurriculum();

  if (!shouldShowMobileBottomNav(activeRoute)) {
    return null;
  }

  const catalogAccess = resolveCatalogEntryAccess(
    accessControl,
    viewerRole,
    allUnfilteredSubjects.map((s) => s.id),
  );

  const tabs = buildMobileBottomTabs({
    catalogAccess,
    valleyAccess: getFeatureAccess('valley'),
    questsAccess: getFeatureAccess('quests'),
    miniGamesAccess: getFeatureAccess('minigames'),
    progressAccess: getFeatureAccess('progress'),
    pendingWrongCount,
    claimableQuestCount,
  });

  if (tabs.length < 2) return null;

  return (
    <nav
      aria-label="Điều hướng nhanh di động"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/95 shadow-[0_-4px_20px_-10px_rgba(15,23,42,0.14)] pb-safe no-print"
    >
      <div
        className="max-w-xl mx-auto grid items-stretch h-[58px] px-1"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
      >
        {tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const active = isMobileTabActive(tab.id, activeRoute);
          const isLocked = tab.access === 'locked_member_only';
          const badge = tab.badgeCount ?? 0;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] px-1 rounded-xl transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                active
                  ? 'text-sky-700'
                  : isLocked
                    ? 'text-slate-400 active:bg-amber-50/70'
                    : 'text-slate-600 hover:text-slate-900 active:bg-slate-100/80'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-b-full bg-sky-600"
                />
              )}

              <span className="relative inline-flex items-center justify-center">
                <Icon
                  className={`w-[21px] h-[21px] transition-transform ${
                    active ? 'scale-105 stroke-[2.4]' : 'stroke-[2]'
                  }`}
                />
                {isLocked ? (
                  <Lock className="w-3 h-3 text-amber-600 absolute -top-1 -right-2 bg-white rounded-full p-[1px]" />
                ) : badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold leading-none flex items-center justify-center tabular-nums shadow-xs">
                    {badge > 99 ? '99+' : badge}
                  </span>
                ) : null}
              </span>

              <span
                className={`text-[11px] leading-tight whitespace-nowrap truncate max-w-full ${
                  active ? 'font-extrabold text-sky-800' : 'font-semibold'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
