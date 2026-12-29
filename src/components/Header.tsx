import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  Gamepad2,
  Lock,
  LogIn,
  LogOut,
  Map as MapIcon,
  Menu,
  RotateCcw,
  ShieldCheck,
  Target,
  User as UserIcon,
  X,
} from 'lucide-react';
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

const ROUTE_ICONS: Record<NavRoute, React.ComponentType<{ className?: string }>> = {
  map: MapIcon,
  catalog: BookOpen,
  quests: Target,
  minigames: Gamepad2,
  valley: RotateCcw,
  progress: Award,
  admin: ShieldCheck,
};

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
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  const isGuestViewer = isGuestMode && !isRegisteredMember;
  const accountLabel = isOwner
    ? user?.displayName || 'Chủ sở hữu'
    : enrollment?.studentName || user?.displayName || user?.email || 'Học sinh';

  const accountSubtitle = isOwner
    ? 'Tài khoản quản trị'
    : enrollment?.className
      ? `Lớp ${enrollment.className}`
      : user?.email || 'Học sinh';

  const accountInitial = (accountLabel.trim().charAt(0) || 'H').toUpperCase();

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
    ...(user && isOwner
      ? [{ id: 'admin' as const, label: 'Quản trị', access: 'allowed' as const }]
      : []),
  ];

  const navItems = rawNavItems.filter((item) => item.access !== 'hidden');

  // Auto-close menus whenever route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  }, [activeRoute]);

  // Close menus on Escape or outside click
  useEffect(() => {
    if (!mobileMenuOpen && !accountMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setAccountMenuOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (
        accountMenuOpen &&
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [accountMenuOpen, mobileMenuOpen]);

  const handleNavClick = (id: NavRoute) => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    onNavigate(id);
  };

  const isProfileActive = activeRoute === 'progress';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/95 shadow-xs pt-safe no-print">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            handleNavClick('map');
          }}
          className="font-display text-lg sm:text-xl lg:text-[22px] font-extrabold tracking-tight text-slate-950 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 focus-visible:ring-offset-2 rounded-lg"
        >
          Vương Quốc Tri Thức
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop lg+) */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm xl:text-[15px] font-bold text-slate-800"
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
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 focus-visible:ring-offset-2 rounded-lg tabular-nums ${
                  isActive
                    ? 'text-sky-800 font-extrabold'
                    : isLocked
                      ? 'text-slate-500 hover:text-amber-700'
                      : 'text-slate-700 hover:text-sky-700'
                }`}
              >
                <span>{item.label}</span>
                {isLocked && <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[19px] h-[3px] bg-sky-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action (Thành tích) + Compact Account Menu + Mobile/Tablet Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {progressAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => handleNavClick('progress')}
              title={
                progressAccess === 'locked_member_only'
                  ? 'Dành cho Học sinh đã đăng ký'
                  : undefined
              }
              className={`hidden lg:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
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

          {/* Desktop Account / Guest Popover (declutters top bar from multiple separate chips) */}
          {isGuestViewer ? (
            <button
              type="button"
              onClick={exitGuestMode}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors shrink-0 cursor-pointer whitespace-nowrap"
            >
              <LogIn className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Đăng nhập</span>
            </button>
          ) : user ? (
            <div ref={accountMenuRef} className="hidden lg:block relative">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((v) => !v)}
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
                title={accountLabel}
                className="inline-flex items-center gap-2 min-h-[40px] pl-1.5 pr-2.5 py-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors shrink-0 cursor-pointer"
              >
                <span className="w-7 h-7 rounded-lg bg-sky-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  {accountInitial}
                </span>
                <span className="max-w-[104px] xl:max-w-[132px] truncate">{accountLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-500 shrink-0 transition-transform ${
                    accountMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white shadow-xl p-2 space-y-1.5 z-50 animate-page-reveal"
                >
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-sm font-extrabold text-slate-950 truncate">{accountLabel}</p>
                    <p className="text-xs font-medium text-slate-500 truncate">{accountSubtitle}</p>
                  </div>

                  {progressAccess !== 'hidden' && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('progress')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <Award className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>Hồ sơ &amp; Thành tích</span>
                    </button>
                  )}

                  {isOwner && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('admin')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>Bảng Quản trị</span>
                    </button>
                  )}

                  <div className="px-1 pt-0.5">
                    <PWAInstallButton fullWidth />
                  </div>

                  <div className="pt-1 border-t border-slate-100">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void signOut();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-rose-700 hover:bg-rose-50 cursor-pointer transition-colors"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}

          {/* Mobile & Tablet (< lg) Compact Quick Account Action + Menu Button */}
          {isGuestViewer && (
            <button
              type="button"
              onClick={exitGuestMode}
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              <LogIn className="w-3.5 h-3.5 shrink-0" />
              <span>Đăng nhập</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng thực đơn' : 'Mở thực đơn'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 active:bg-slate-200 cursor-pointer transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer (< lg) with Backdrop Dismiss */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 top-14 bg-slate-950/35 backdrop-blur-[1px] z-30"
          />
          <div className="lg:hidden relative z-40 border-t border-slate-200 bg-white px-4 py-3.5 shadow-xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto space-y-3 animate-page-reveal">
            {/* Compact Account Summary Header inside Drawer */}
            {user && !isGuestViewer && (
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="w-9 h-9 rounded-xl bg-sky-600 text-white text-sm font-extrabold flex items-center justify-center shrink-0">
                  {accountInitial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold text-slate-950 truncate">{accountLabel}</p>
                  <p className="text-xs font-medium text-slate-500 truncate">{accountSubtitle}</p>
                </div>
                <UserIcon className="w-4 h-4 text-slate-400 shrink-0" />
              </div>
            )}

            {/* Navigation Grid (2-column on tablets sm+, clean list on narrow phones) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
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
                const Icon = ROUTE_ICONS[item.id];
                const isActive =
                  activeRoute === item.id ||
                  (item.id === 'catalog' &&
                    (activeRoute === 'practice' || activeRoute === 'summary'));
                const isLocked = item.access === 'locked_member_only';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full min-h-[46px] flex items-center justify-between gap-2 text-left px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-50 text-sky-800 border border-sky-200/80'
                        : isLocked
                          ? 'text-slate-500 hover:bg-amber-50'
                          : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-sky-600' : 'text-slate-500'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {isLocked && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 shrink-0">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Thành viên</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-1">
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
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold cursor-pointer"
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
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-900 hover:text-rose-700 text-sm font-bold cursor-pointer transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Đăng xuất tài khoản</span>
                </button>
              </div>
            ) : null}
          </div>
        </>
      )}
    </header>
  );
};
