import React, { useState } from 'react';
import { GraduationCap, Lock, Trophy } from 'lucide-react';
import { StudyMode, SubjectId, SubjectMeta } from '../../types/curriculum';
import { AccessResolution } from '../../utils/accessControl';
import { SUBJECT_BANNER_URLS } from '../../data/subjects';
import { audioManager } from '../../game/audioManager';

interface SubjectBannerCardProps {
  subject: SubjectMeta;
  examsCount: number;
  topicsCount: number;
  lessonsCount: number;
  questionsCount: number;
  progressPercent: number;
  completedTurns: number;
  studyMode: StudyMode;
  semesterScopeLabel?: string;
  adminDurationOverride?: number;
  mockExamAccess?: AccessResolution;
  onRequireMember?: (label: string) => void;
  onChangeStudyMode: (mode: StudyMode) => void;
}

const BANNER_THEME_BY_SUBJECT: Record<
  string,
  {
    scrimClass: string;
    kickerClass: string;
    barClass: string;
    fallbackGradient: string;
    modePanelClass: string;
    modeLabelClass: string;
    practiceActiveClass: string;
    mockActiveClass: string;
  }
> = {
  toan: {
    scrimClass:
      'bg-gradient-to-r from-[#08203E]/92 via-[#0B2D52]/68 to-[#0B2D52]/22',
    kickerClass: 'text-sky-200',
    barClass: 'bg-gradient-to-r from-sky-300 via-cyan-300 to-amber-300',
    fallbackGradient: 'from-[#0B2D52] via-[#0369A1] to-[#1D4ED8]',
    modePanelClass:
      'bg-[#071D38]/76 border-sky-300/35 shadow-[0_8px_28px_rgba(3,18,38,0.45)]',
    modeLabelClass: 'text-sky-100',
    practiceActiveClass: 'bg-sky-400 text-slate-950 shadow-sm',
    mockActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
  },
  tieng_viet: {
    scrimClass:
      'bg-gradient-to-r from-[#2D1408]/92 via-[#3F1E0D]/68 to-[#3F1E0D]/20',
    kickerClass: 'text-amber-200',
    barClass: 'bg-gradient-to-r from-amber-300 via-yellow-300 to-rose-300',
    fallbackGradient: 'from-[#3F1E0D] via-[#B45309] to-[#D97706]',
    modePanelClass:
      'bg-[#281107]/78 border-amber-300/35 shadow-[0_8px_28px_rgba(30,12,4,0.48)]',
    modeLabelClass: 'text-amber-100',
    practiceActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
    mockActiveClass: 'bg-rose-600 text-white shadow-sm',
  },
  tieng_anh: {
    scrimClass:
      'bg-gradient-to-r from-[#11153A]/92 via-[#192056]/62 to-[#192056]/18',
    kickerClass: 'text-indigo-200',
    barClass: 'bg-gradient-to-r from-sky-300 via-indigo-300 to-amber-300',
    fallbackGradient: 'from-[#192056] via-[#4338CA] to-[#2563EB]',
    modePanelClass:
      'bg-[#10153C]/78 border-indigo-300/35 shadow-[0_8px_28px_rgba(10,13,44,0.48)]',
    modeLabelClass: 'text-indigo-100',
    practiceActiveClass: 'bg-indigo-500 text-white shadow-sm',
    mockActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
  },
  khoa_hoc: {
    scrimClass:
      'bg-gradient-to-r from-[#062B22]/92 via-[#0A3D31]/65 to-[#0A3D31]/18',
    kickerClass: 'text-emerald-200',
    barClass: 'bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300',
    fallbackGradient: 'from-[#064E3B] via-[#059669] to-[#0D9488]',
    modePanelClass:
      'bg-[#05261E]/78 border-emerald-300/35 shadow-[0_8px_28px_rgba(3,28,22,0.48)]',
    modeLabelClass: 'text-emerald-100',
    practiceActiveClass: 'bg-emerald-400 text-slate-950 shadow-sm',
    mockActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
  },
  lich_su_dia_li: {
    scrimClass:
      'bg-gradient-to-r from-[#2E1306]/92 via-[#4A200B]/64 to-[#4A200B]/18',
    kickerClass: 'text-amber-200',
    barClass: 'bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200',
    fallbackGradient: 'from-[#4A200B] via-[#C2410C] to-[#D97706]',
    modePanelClass:
      'bg-[#2C1206]/78 border-orange-300/35 shadow-[0_8px_28px_rgba(36,14,4,0.48)]',
    modeLabelClass: 'text-amber-100',
    practiceActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
    mockActiveClass: 'bg-red-600 text-white shadow-sm',
  },
  cong_nghe: {
    scrimClass:
      'bg-gradient-to-r from-[#072C2E]/92 via-[#0C4044]/64 to-[#0C4044]/18',
    kickerClass: 'text-teal-200',
    barClass: 'bg-gradient-to-r from-teal-300 via-emerald-300 to-amber-300',
    fallbackGradient: 'from-[#0F3D40] via-[#0D9488] to-[#EA580C]',
    modePanelClass:
      'bg-[#07292C]/78 border-teal-300/35 shadow-[0_8px_28px_rgba(4,30,32,0.48)]',
    modeLabelClass: 'text-teal-100',
    practiceActiveClass: 'bg-teal-400 text-slate-950 shadow-sm',
    mockActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
  },
  toan_violympic: {
    scrimClass:
      'bg-gradient-to-r from-[#3B0A1F]/88 via-[#58102D]/58 to-[#58102D]/14',
    kickerClass: 'text-amber-200',
    barClass: 'bg-gradient-to-r from-amber-300 via-yellow-300 to-rose-300',
    fallbackGradient: 'from-[#4C0519] via-[#9F1239] to-[#B45309]',
    modePanelClass:
      'bg-[#36081B]/78 border-rose-300/35 shadow-[0_8px_28px_rgba(44,4,20,0.48)]',
    modeLabelClass: 'text-rose-100',
    practiceActiveClass: 'bg-rose-400 text-slate-950 shadow-sm',
    mockActiveClass: 'bg-amber-400 text-slate-950 shadow-sm',
  },
};

/**
 * Custom 3D-styled Championship Math Arena SVG graphic for Toán Violympic,
 * harmonized with the sunlit 3D CGI subject banners (no floating islands).
 */
const ViolympicArenaBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 1200 420"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    className="w-full h-full object-cover"
  >
    <defs>
      <linearGradient id="vioSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3B0721" />
        <stop offset="48%" stopColor="#881337" />
        <stop offset="82%" stopColor="#BE123C" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
      <radialGradient id="vioGlow" cx="62%" cy="46%" r="48%">
        <stop offset="0%" stopColor="#FDE047" stopOpacity="0.48" />
        <stop offset="45%" stopColor="#FB7185" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#4C0519" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="vioGold" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="45%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="vioGoldLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="55%" stopColor="#FCD34D" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="vioPrism" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="vioFloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4C0519" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#1E0511" stopOpacity="0.96" />
      </linearGradient>
    </defs>

    {/* Background gradient + arena spotlight glow */}
    <rect width="1200" height="420" fill="url(#vioSky)" />
    <rect width="1200" height="420" fill="url(#vioGlow)" />

    {/* Arena light beams */}
    <polygon points="560,0 710,0 640,420 430,420" fill="#FDE68A" opacity="0.09" />
    <polygon points="760,0 910,0 790,420 620,420" fill="#FDA4AF" opacity="0.08" />

    {/* Architectural stadium arches in soft perspective */}
    <g stroke="#FDE68A" strokeOpacity="0.16" fill="none" strokeWidth="2">
      <path d="M 380 320 A 260 220 0 0 1 900 320" />
      <path d="M 440 320 A 200 170 0 0 1 840 320" />
      <path d="M 500 320 A 140 120 0 0 1 780 320" />
    </g>

    {/* Perspective arena speed track floor */}
    <path d="M 240 305 L 1200 305 L 1200 420 L 140 420 Z" fill="url(#vioFloor)" />
    <g stroke="#FBBF24" strokeOpacity="0.24" strokeWidth="1.5">
      <line x1="260" y1="335" x2="1200" y2="335" />
      <line x1="220" y1="372" x2="1200" y2="372" />
      <line x1="500" y1="305" x2="360" y2="420" />
      <line x1="635" y1="305" x2="635" y2="420" />
      <line x1="770" y1="305" x2="910" y2="420" />
    </g>

    {/* Pedestal & Golden Violympic Championship Trophy (center-right visual anchor) */}
    <g transform="translate(645, 76)">
      {/* Soft radial aura behind trophy */}
      <circle cx="0" cy="108" r="102" fill="#FDE047" opacity="0.15" />
      <circle cx="0" cy="108" r="70" fill="#FEF08A" opacity="0.18" />

      {/* Pedestal */}
      <ellipse cx="0" cy="240" rx="92" ry="18" fill="#1F0410" opacity="0.65" />
      <path d="M -68 214 L 68 214 L 82 238 L -82 238 Z" fill="url(#vioGold)" />
      <rect x="-56" y="198" width="112" height="18" rx="6" fill="#7C2D12" stroke="#FCD34D" strokeWidth="2" />

      {/* Trophy handles */}
      <path
        d="M -46 66 C -92 66 -94 128 -44 134"
        fill="none"
        stroke="url(#vioGoldLight)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 46 66 C 92 66 94 128 44 134"
        fill="none"
        stroke="url(#vioGoldLight)"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Trophy cup body */}
      <path
        d="M -54 44 L 54 44 L 44 124 C 38 158 18 172 0 174 C -18 172 -38 158 -44 124 Z"
        fill="url(#vioGold)"
      />
      <path
        d="M -40 50 L -14 50 L -20 124 C -22 146 -12 158 -4 164 C -20 158 -33 144 -37 122 Z"
        fill="#FEF9C3"
        opacity="0.55"
      />
      {/* Rim */}
      <ellipse cx="0" cy="44" rx="56" ry="11" fill="url(#vioGoldLight)" />
      {/* Stem */}
      <rect x="-13" y="168" width="26" height="30" rx="5" fill="url(#vioGold)" />

      {/* Center star emblem on cup */}
      <polygon
        points="0,78 9,97 30,99 14,113 18,133 0,122 -18,133 -14,113 -30,99 -9,97"
        fill="#FFFBEB"
      />
    </g>

    {/* 3D Faceted Crystal Polyhedron (left of trophy) */}
    <g transform="translate(500, 198)">
      <polygon points="0,-46 42,-10 26,42 -26,42 -42,-10" fill="url(#vioPrism)" />
      <polygon points="0,-46 42,-10 0,8" fill="#E0F2FE" opacity="0.6" />
      <polygon points="0,-46 -42,-10 0,8" fill="#38BDF8" opacity="0.5" />
      <polygon points="0,8 42,-10 26,42" fill="#0284C7" opacity="0.55" />
      <polygon points="0,8 -42,-10 -26,42" fill="#1E40AF" opacity="0.55" />
    </g>

    {/* Golden Stopwatch / Speed Ring (right of trophy) */}
    <g transform="translate(792, 184)">
      <circle cx="0" cy="0" r="46" fill="#2A0A1B" fillOpacity="0.65" stroke="url(#vioGoldLight)" strokeWidth="7" />
      <circle cx="0" cy="0" r="34" fill="none" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="5 5" />
      <line x1="0" y1="0" x2="0" y2="-22" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="0" x2="18" y2="10" stroke="#FB7185" strokeWidth="4" strokeLinecap="round" />
      <circle cx="0" cy="0" r="4.5" fill="#FFFBEB" />
      <rect x="-10" y="-58" width="20" height="9" rx="3" fill="url(#vioGoldLight)" />
    </g>

    {/* Subtle floating math sparkles & geometric stars */}
    <g fill="#FEF08A" opacity="0.72">
      <circle cx="465" cy="96" r="4" />
      <circle cx="552" cy="64" r="3" />
      <circle cx="745" cy="82" r="4.5" />
      <circle cx="842" cy="116" r="3.5" />
      <circle cx="578" cy="272" r="3" />
      <circle cx="732" cy="276" r="3.5" />
    </g>
  </svg>
);

export const SubjectBannerCard: React.FC<SubjectBannerCardProps> = ({
  subject,
  examsCount,
  topicsCount,
  lessonsCount,
  questionsCount,
  progressPercent,
  completedTurns,
  studyMode,
  semesterScopeLabel,
  adminDurationOverride,
  mockExamAccess = 'allowed',
  onRequireMember,
  onChangeStudyMode,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const bannerUrl = SUBJECT_BANNER_URLS[subject.id as SubjectId];
  const palette =
    BANNER_THEME_BY_SUBJECT[subject.id] ?? BANNER_THEME_BY_SUBJECT.toan;
  const isMockMode = mockExamAccess === 'allowed' && studyMode === 'mock_exam';

  // Reset image fallback state when switching subject
  React.useEffect(() => {
    setImgFailed(false);
  }, [subject.id]);

  return (
    <section
      aria-label={`Tổng quan môn ${subject.name}`}
      className="relative rounded-3xl overflow-hidden shadow-md border border-slate-300/80 min-h-[136px] sm:min-h-[168px]"
    >
      {/* Full-bleed Panoramic Subject Graphic Backdrop */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${palette.fallbackGradient}`}
        aria-hidden="true"
      >
        {subject.id === 'toan_violympic' ? (
          <ViolympicArenaBackdrop />
        ) : bannerUrl && !imgFailed ? (
          <img
            src={bannerUrl}
            alt={`Banner minh họa môn ${subject.name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : null}
      </div>

      {/* Measured Contrast Scrim — ensures WCAG AA/AAA text clarity on the left while keeping the 3D scene vivid */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${palette.scrimClass}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/20 lg:hidden"
      />

      {/* Compact Foreground Content Layout */}
      <div className="relative z-10 px-4 py-3.5 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4 min-h-[136px] sm:min-h-[168px]">
        {/* Left Zone: Subject Identity & Concise Progress */}
        <div className="min-w-0 max-w-xl space-y-2.5 sm:space-y-3">
          <div className="space-y-0.5 sm:space-y-1">
            <p
              className={`text-xs font-extrabold tracking-wide ${palette.kickerClass} drop-shadow-xs leading-snug line-clamp-1`}
            >
              {subject.tagline}
            </p>
            <h1 className="font-display text-xl sm:text-3xl font-extrabold text-white leading-tight tracking-tight drop-shadow-sm">
              Môn {subject.name}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-white/90 tabular-nums">
              {semesterScopeLabel ? `${semesterScopeLabel} · ` : ''}
              {questionsCount} câu hỏi · {completedTurns} lượt hoàn thành
            </p>
          </div>

          {/* High-Contrast Progress Bar */}
          <div className="max-w-sm space-y-1">
            <div className="flex items-center justify-between gap-3 text-xs font-bold text-white/95 tabular-nums">
              <span>Tiến độ môn học</span>
              <span className="font-mono">{progressPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/25 overflow-hidden backdrop-blur-xs">
              <div
                className={`h-full rounded-full transition-all duration-500 ${palette.barClass}`}
                style={{ width: `${Math.max(progressPercent, progressPercent > 0 ? 4 : 0)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Zone: Subject-Harmonized Smoked Glass Study Mode Panel */}
        <div
          className={`lg:w-[292px] shrink-0 rounded-2xl backdrop-blur-md border ring-1 ring-white/10 p-3 sm:p-3.5 space-y-2 transition-colors duration-200 ${palette.modePanelClass}`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className={`text-xs font-extrabold tracking-wide ${palette.modeLabelClass}`}>
              Chế độ làm bài
            </p>
            {isMockMode && adminDurationOverride && (
              <span className="font-mono text-xs font-bold text-amber-200 tabular-nums">
                {adminDurationOverride} phút
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label="Chọn chế độ làm bài"
            className={`grid gap-1.5 p-1 bg-black/35 rounded-xl border border-white/15 ${
              mockExamAccess === 'hidden' ? 'grid-cols-1' : 'grid-cols-2'
            }`}
          >
            <button
              type="button"
              aria-pressed={!isMockMode}
              onClick={() => {
                audioManager.play('click');
                onChangeStudyMode('practice');
              }}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                !isMockMode
                  ? palette.practiceActiveClass
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Luyện tập</span>
            </button>
            {mockExamAccess !== 'hidden' && (
              <button
                type="button"
                aria-pressed={isMockMode}
                onClick={() => {
                  audioManager.play('click');
                  if (mockExamAccess === 'locked_member_only') {
                    onRequireMember?.('Chế độ Đấu trường Thi thử bấm giờ');
                    return;
                  }
                  onChangeStudyMode('mock_exam');
                }}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  mockExamAccess === 'locked_member_only'
                    ? 'text-amber-200/90 hover:text-amber-100 hover:bg-white/10'
                    : isMockMode
                      ? palette.mockActiveClass
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {mockExamAccess === 'locked_member_only' ? (
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Trophy className="w-4 h-4 shrink-0" />
                )}
                <span>Thi thử</span>
              </button>
            )}
          </div>

          <p className="text-[11px] sm:text-xs font-medium text-white/90 leading-snug">
            {!isMockMode ? (
              'Không bấm giờ · Xem lời giải 3 bước ngay từng câu.'
            ) : (
              <>
                Đếm ngược{adminDurationOverride ? ` (${adminDurationOverride} phút)` : ''} · Ẩn đáp án đến khi nộp bài.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
};
