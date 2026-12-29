import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AppRoute } from './Header';

interface ScrollToTopButtonProps {
  activeRoute: AppRoute;
  hasBottomNav?: boolean;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  activeRoute,
  hasBottomNav = false,
}) => {
  const [visible, setVisible] = useState(false);

  const isSuppressed = activeRoute === 'practice' || activeRoute === 'admin';

  useEffect(() => {
    if (isSuppressed) {
      setVisible(false);
      return;
    }

    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isSuppressed]);

  if (isSuppressed || !visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Cuộn lên đầu trang"
      title="Lên đầu trang"
      className={`fixed right-3.5 lg:right-6 z-30 w-11 h-11 rounded-full bg-white/95 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200/95 shadow-lg backdrop-blur-xs flex items-center justify-center cursor-pointer transition-all active:scale-95 no-print ${
        hasBottomNav ? 'bottom-[74px] lg:bottom-6' : 'bottom-5 lg:bottom-6'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
