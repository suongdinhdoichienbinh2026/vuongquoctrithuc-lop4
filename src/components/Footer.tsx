import React from 'react';
import { Lock } from 'lucide-react';
import { useSharedCurriculum } from '../firebase/sharedCurriculumContext';
import { resolveCatalogEntryAccess } from '../utils/accessControl';

interface FooterProps {
  onNavigate: (route: 'map' | 'quests' | 'minigames' | 'catalog' | 'valley' | 'progress' | 'admin') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { subjects, allUnfilteredSubjects, accessControl, viewerRole, getFeatureAccess } =
    useSharedCurriculum();

  const catalogAccess = resolveCatalogEntryAccess(
    accessControl,
    viewerRole,
    allUnfilteredSubjects.map((s) => s.id),
  );
  const questsAccess = getFeatureAccess('quests');
  const miniGamesAccess = getFeatureAccess('minigames');
  const valleyAccess = getFeatureAccess('valley');
  const progressAccess = getFeatureAccess('progress');

  return (
    <footer className="mt-16 border-t-2 border-slate-200/90 bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-700">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-center md:text-left">
          <span className="font-display text-base font-extrabold text-slate-950">
            Vương Quốc Tri Thức
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="font-bold text-slate-700">
            Created by Fb Sương Bạch
          </span>
        </div>

        <nav
          aria-label="Điều hướng chân trang"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Bản đồ {subjects.length} môn
          </button>
          {catalogAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-1 hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Bài học &amp; Bộ đề</span>
              {catalogAccess === 'locked_member_only' && (
                <Lock className="w-3 h-3 text-amber-600" />
              )}
            </button>
          )}
          {questsAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => onNavigate('quests')}
              className="inline-flex items-center gap-1 hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Nhiệm vụ</span>
              {questsAccess === 'locked_member_only' && (
                <Lock className="w-3 h-3 text-amber-600" />
              )}
            </button>
          )}
          {miniGamesAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => onNavigate('minigames')}
              className="inline-flex items-center gap-1 hover:text-indigo-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Mini Game</span>
              {miniGamesAccess === 'locked_member_only' && (
                <Lock className="w-3 h-3 text-amber-600" />
              )}
            </button>
          )}
          {valleyAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => onNavigate('valley')}
              className="inline-flex items-center gap-1 hover:text-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Thung lũng Rèn luyện</span>
              {valleyAccess === 'locked_member_only' && (
                <Lock className="w-3 h-3 text-amber-600" />
              )}
            </button>
          )}
          {progressAccess !== 'hidden' && (
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="inline-flex items-center gap-1 hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Thành tích</span>
              {progressAccess === 'locked_member_only' && (
                <Lock className="w-3 h-3 text-amber-600" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="text-xs font-medium text-slate-400 hover:text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            title="Chỉ dành riêng cho tài khoản Chủ sở hữu"
          >
            Chủ sở hữu
          </button>
        </nav>
      </div>
    </footer>
  );
};
