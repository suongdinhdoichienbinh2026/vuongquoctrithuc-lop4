import { AppRoute, NavRoute } from '../components/Header';
import { AccessResolution } from './accessControl';

export interface MobileBottomTabItem {
  id: NavRoute;
  label: string;
  access: AccessResolution;
  badgeCount?: number;
}

export interface BuildMobileBottomTabsParams {
  catalogAccess: AccessResolution;
  valleyAccess: AccessResolution;
  questsAccess: AccessResolution;
  miniGamesAccess: AccessResolution;
  progressAccess: AccessResolution;
  pendingWrongCount: number;
  claimableQuestCount: number;
}

/**
 * Pure helper computing up to 5 thumb-zone tabs for mobile/tablet bottom navigation.
 * Respects role/feature access control (0 server reads/writes).
 */
export function buildMobileBottomTabs(
  params: BuildMobileBottomTabsParams,
): MobileBottomTabItem[] {
  const {
    catalogAccess,
    valleyAccess,
    questsAccess,
    miniGamesAccess,
    progressAccess,
    pendingWrongCount,
    claimableQuestCount,
  } = params;

  const candidates: MobileBottomTabItem[] = [
    { id: 'map', label: 'Bản đồ', access: 'allowed' },
    { id: 'catalog', label: 'Bài học', access: catalogAccess },
    {
      id: 'valley',
      label: 'Ôn sai',
      access: valleyAccess,
      badgeCount: valleyAccess === 'allowed' && pendingWrongCount > 0 ? pendingWrongCount : 0,
    },
    {
      id: 'quests',
      label: 'Nhiệm vụ',
      access: questsAccess,
      badgeCount: questsAccess === 'allowed' && claimableQuestCount > 0 ? claimableQuestCount : 0,
    },
    { id: 'progress', label: 'Thành tích', access: progressAccess },
  ];

  const visible = candidates.filter((item) => item.access !== 'hidden');

  // If fewer than 5 primary tabs are visible and Mini Games is available, include Mini Game for quick access
  if (visible.length < 5 && miniGamesAccess !== 'hidden') {
    const insertIdx = Math.max(1, visible.length - 1);
    visible.splice(insertIdx, 0, {
      id: 'minigames',
      label: 'Trò chơi',
      access: miniGamesAccess,
    });
  }

  return visible.slice(0, 5);
}

/**
 * Hides the mobile bottom tab bar during focused practice/mock exams and admin views
 * so students have distraction-free full vertical height.
 */
export function shouldShowMobileBottomNav(activeRoute: AppRoute): boolean {
  return activeRoute !== 'practice' && activeRoute !== 'admin';
}

export function isMobileTabActive(tabId: NavRoute, activeRoute: AppRoute): boolean {
  if (activeRoute === tabId) return true;
  if (tabId === 'catalog' && (activeRoute === 'practice' || activeRoute === 'summary')) {
    return true;
  }
  return false;
}
