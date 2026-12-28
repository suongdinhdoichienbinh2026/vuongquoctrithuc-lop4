import React, { useState } from 'react';
import { Award, Lock, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../firebase/authContext';
import { useSharedCurriculum } from '../firebase/sharedCurriculumContext';
import { AccessResolution, resolveCatalogEntryAccess } from '../utils/accessControl';
import { PWAInstallButton } from './PWAInstallButton';

export type AppRoute =
  | 'map'
  | 'quests'
  | 'minigames'
  | 'catalog'
  | 'valley'
  | 'progress'
  | 'admin'
  | 'practice'
  | 'summary';

export type NavRoute = 'map' | 'quests' | 'minigames' | 'catalog' | 'valley' | 'progress' | 'admin';

interface HeaderProps {
  activeRoute: AppRoute;
  pendingWrongCount?: number;
  claimableQuestCount?: number;
  onNavigate: (route: NavRoute) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  pendingWrongCount = 0,
  claimableQuestCount = 0,
  onNavigate,
}) => {
  const { user, enrollment, isOwner, isGuestMode, isRegisteredMember, signOut, exitGuestMode } =
    useAuth();
  const { accessControl, viewerRole, allUnfilteredSubjects, getFeatureAccess } =
    useSharedCurriculum();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isGuestViewer = isGuestMode && !isRegisteredMember;
  const accountLabel = isOwner
    ? user?.displayName || 'Chủ sở hữu'
    : enrollment?.studentName || user?.displayName || user?.email || 'Học sinh';

  const catalogAccess = resolveCatalogEntryAccess(
    accessControl,
    viewerRole,
    allUnfilteredSubjects.map((s) => s.id),
  );
  const questsAccess = getFeatureAccess('quests');
  const miniGamesAccess = getFeatureAccess('minigames');
  const valleyAccess = getFeatureAccess('valley');
  const progressAccess = getFeatureAccess('progress');

  const rawNavItems: { id: NavRoute; label: string; access: AccessResolution }[] = [
    { id: 'map', label: 'Bản đồ', access: 'allowed' },
    { id: 'catalog', label: 'Bài học', access: catalogAccess },
    {
      id: 'quests',
      label:
        questsAccess === 'allowed' && claimableQuestCount > 0
          ? `Nhiệm vụ (${claimableQuestCount})`
          : 'Nhiệm vụ',
      access: questsAccess,
    },
    { id: 'minigames', label: 'Mini Game', access: miniGamesAccess },
    {
      id: 'valley',
      label:
        valleyAccess === 'allowed' && pendingWrongCount > 0
          ? `Ôn câu sai (${pendingWrongCount})`
          : 'Ôn câu sai',
      access: valleyAccess,
    },
    ...(user && isOwner ? [{ id: 'admin' as const, label: 'Quản trị', access: 'allowed' as const }] : []),
  ];

  const navItems = rawNavItems.filter((item) => item.access !== 'hidden');

  const handleNavClick = (id: NavRoute) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const isProfileActive = activeRoute === 'progress';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            handleNavClick('map');
          }}
          className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 focus-visible:ring-offset-2 rounded-lg"
        >
          Vương Quốc Tri Thức
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-4 lg:gap-5 xl:gap-7 text-sm lg:text-[15px] font-bold text-slate-800"
        >
          {navItems.map((item) => {
            const isActive =
              activeRoute === item.id ||
              (item.id === 'catalog' && (activeRoute === 'practice' || activeRoute === 'summary'));
            const isLocked = item.access === 'locked_member_only';
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleNavClick(item.id);
                }}
                title={isLocked ? 'Dành cho Học sinh đã đăng ký' : undefined}
                className={`relative py-1 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 focus-visible:ring-offset-2 rounded-lg ${
                  isActive
                    ? 'text-sky-800 font-extrabold'
                    : isLocked
                      ? 'text-slate-500 hover:text-amber-700'
                      : 'text-slate-800 hover:text-sky-700'
                }`}
              >
                <span>{item.label}</span>
                {isLocked && <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[20px] sm:-bottom-[22px] h-1 bg-sky-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Balanced Primary Action (Hồ sơ Thành tích) + Install PWA + Account / Guest + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden xl:inline-flex">
            <PWAInstallButton compact />
          </div>
          {progressAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => handleNavClick('progress')}
              title={
                progressAccess === 'locked_member_only'
                  ? 'Dành cho Học sinh đã đăng ký'
                  : undefined
              }
              className={`hidden md:inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-[15px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                progressAccess === 'locked_member_only'
                  ? 'bg-slate-100 hover:bg-amber-50 text-slate-700 border border-slate-300'
                  : isProfileActive
                    ? 'bg-sky-700 text-white game-btn-primary'
                    : 'bg-sky-600 hover:bg-sky-500 text-white game-btn-primary'
              }`}
            >
              {progressAccess === 'locked_member_only' ? (
                <Lock className="w-4 h-4 text-amber-600 shrink-0" />
              ) : (
                <Award className="w-4 h-4 shrink-0" />
              )}
              <span>Thành tích</span>
            </button>
          )}

          {isGuestViewer ? (
            <div className="hidden md:inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-xl bg-amber-50 border border-amber-300/90 shrink-0">
              <span className="text-xs font-extrabold text-amber-900 whitespace-nowrap">
                Khách
              </span>
              <button
                type="button"
                onClick={exitGuestMode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Đăng nhập</span>
              </button>
            </div>
          ) : user ? (
            <div className="hidden md:inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-xl bg-slate-100 border border-slate-200/90 shrink-0">
              <span
                className="text-xs font-bold text-slate-700 max-w-[100px] xl:max-w-[132px] truncate"
                title={accountLabel}
              >
                {accountLabel}
              </span>
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 transition-colors shrink-0 cursor-pointer border border-slate-200"
                title={`Đăng xuất (${accountLabel})`}
                aria-label="Đăng xuất tài khoản"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Đóng thực đơn' : 'Mở thực đơn'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-2 border-slate-300 text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-slate-200 bg-white px-4 py-3.5 space-y-1.5">
          {[
            ...navItems,
            ...(progressAccess !== 'hidden'
              ? [
                  {
                    id: 'progress' as const,
                    label: 'Hồ sơ & Thành tích',
                    access: progressAccess,
                  },
                ]
              : []),
          ].map((item) => {
            const isActive =
              activeRoute === item.id ||
              (item.id === 'catalog' && (activeRoute === 'practice' || activeRoute === 'summary'));
            const isLocked = item.access === 'locked_member_only';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between gap-2 text-left px-4 py-3 rounded-xl text-base font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-sky-50 text-sky-800'
                    : isLocked
                      ? 'text-slate-500 hover:bg-amber-50'
                      : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                {isLocked && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Thành viên</span>
                  </span>
                )}
              </button>
            );
          })}
          <div className="pt-2">
            <PWAInstallButton fullWidth />
          </div>
          {isGuestViewer ? (
            <div className="pt-2.5 border-t border-slate-200 space-y-2">
              <p className="text-xs font-semibold text-amber-800 px-1">
                Đang học thử ở chế độ Khách
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  exitGuestMode();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-base font-bold cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng nhập tài khoản học sinh</span>
              </button>
            </div>
          ) : user ? (
            <div className="pt-2.5 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  void signOut();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 text-slate-900 text-base font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất ({accountLabel})</span>
              </button>
            </div>
          ) : null}
        </div>
      )}
    </header>
  );
};
