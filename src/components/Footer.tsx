import React from 'react';
import { useSharedCurriculum } from '../firebase/sharedCurriculumContext';

interface FooterProps {
  onNavigate: (route: 'map' | 'quests' | 'minigames' | 'catalog' | 'valley' | 'progress' | 'admin') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { subjects } = useSharedCurriculum();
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
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Bài học &amp; Bộ đề
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quests')}
            className="hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Nhiệm vụ
          </button>
          <button
            type="button"
            onClick={() => onNavigate('minigames')}
            className="hover:text-indigo-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Mini Game
          </button>
          <button
            type="button"
            onClick={() => onNavigate('valley')}
            className="hover:text-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Thung lũng Rèn luyện
          </button>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="hover:text-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Thành tích
          </button>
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
