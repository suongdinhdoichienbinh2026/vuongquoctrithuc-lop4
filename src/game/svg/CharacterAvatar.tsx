import React, { useId, useState, useEffect } from 'react';
import {
  WARRIOR_BOY_AVATAR_URL,
  WARRIOR_GIRL_AVATAR_URL,
} from '../../data/subjects';

export type CharacterId =
  | 'warrior_boy'
  | 'warrior_girl'
  | 'robot_helper'
  | 'math_wizard'
  | 'knowledge_librarian'
  | 'young_scientist'
  | 'explorer'
  | 'creative_engineer';

export type CharacterMood =
  | 'idle'
  | 'greeting'
  | 'thinking'
  | 'happy'
  | 'encouraging'
  | 'correct'
  | 'try_again'
  | 'victory'
  | 'celebration';

export interface CharacterAvatarProps {
  character: CharacterId;
  mood?: CharacterMood;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  /** Layered customization slots unlocked via Reward Stars or Level milestones */
  outfitVariant?: 'default' | 'royal' | 'explorer_gold';
  accessorySlot?: 'none' | 'star_crown' | 'halo_crystal' | 'sci_fi_visor';
  petSlot?: 'none' | 'mini_spark' | 'mini_owl';
  animated?: boolean;
}

export const CHARACTER_META: Record<
  CharacterId,
  { name: string; role: string; primaryHex: string; secondaryHex: string; accentHex: string }
> = {
  warrior_boy: {
    name: 'Chiến binh Minh',
    role: 'Chiến binh Tri thức',
    primaryHex: '#0284C7',
    secondaryHex: '#4F46E5',
    accentHex: '#FACC15',
  },
  warrior_girl: {
    name: 'Chiến binh An',
    role: 'Chiến binh Tri thức',
    primaryHex: '#7C3AED',
    secondaryHex: '#EC4899',
    accentHex: '#FDE047',
  },
  robot_helper: {
    name: 'Robo-Pi',
    role: 'Robot Trợ lý Học tập',
    primaryHex: '#0EA5E9',
    secondaryHex: '#6366F1',
    accentHex: '#34D399',
  },
  math_wizard: {
    name: 'Pháp sư Số Học',
    role: 'Người dẫn đường Vương quốc Toán học',
    primaryHex: '#2563EB',
    secondaryHex: '#7C3AED',
    accentHex: '#FACC15',
  },
  knowledge_librarian: {
    name: 'Thủ thư Tri Thức',
    role: 'Người dẫn đường Vương quốc Ngôn từ',
    primaryHex: '#9333EA',
    secondaryHex: '#EC4899',
    accentHex: '#FDE68A',
  },
  young_scientist: {
    name: 'Nhà Khoa Học Nhí',
    role: 'Người dẫn đường Phòng thí nghiệm Khoa học',
    primaryHex: '#059669',
    secondaryHex: '#0284C7',
    accentHex: '#67E8F9',
  },
  explorer: {
    name: 'Nhà Thám Hiểm',
    role: 'Người dẫn đường Vương quốc Khám phá',
    primaryHex: '#D97706',
    secondaryHex: '#15803D',
    accentHex: '#FDE047',
  },
  creative_engineer: {
    name: 'Kỹ sư Sáng Tạo',
    role: 'Người dẫn đường Vương quốc Sáng tạo',
    primaryHex: '#EA580C',
    secondaryHex: '#0284C7',
    accentHex: '#FACC15',
  },
};

const SIZE_CLASS: Record<NonNullable<CharacterAvatarProps['size']>, string> = {
  xs: 'w-11 h-11',
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
  xl: 'w-44 h-44',
};

/**
 * High-Craft Multi-Layered 2.5D/3D Cartoon Vector SVG Character Engine.
 * Features linear & radial gradients, cel-shading, ambient occlusion, rim lighting,
 * specular eye highlights, soft outlines, and 9 expressive non-punitive moods.
 */
export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  character,
  mood = 'idle',
  size = 'md',
  className = '',
  outfitVariant = 'default',
  accessorySlot = 'none',
  petSlot = 'none',
  animated = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    setPortraitFailed(false);
  }, [character]);

  const meta = CHARACTER_META[character];
  const outfitPrimary =
    outfitVariant === 'royal'
      ? '#7C3AED'
      : outfitVariant === 'explorer_gold'
        ? '#D97706'
        : meta.primaryHex;
  const outfitSecondary =
    outfitVariant === 'royal'
      ? '#4C1D95'
      : outfitVariant === 'explorer_gold'
        ? '#92400E'
        : meta.secondaryHex;

  const isRobot = character === 'robot_helper';
  const isWarrior3D =
    (character === 'warrior_boy' || character === 'warrior_girl') &&
    !portraitFailed;
  const isCelebrating = mood === 'celebration' || mood === 'victory';
  const isPositive =
    mood === 'happy' || mood === 'correct' || mood === 'victory' || mood === 'celebration';
  const isThinking = mood === 'thinking';
  const isGentleEncourage = mood === 'encouraging' || mood === 'try_again';

  const animClass = !animated
    ? ''
    : isCelebrating
      ? 'animate-character-celebrate'
      : 'animate-character-idle';

  if (isWarrior3D) {
    const portraitUrl =
      character === 'warrior_girl'
        ? WARRIOR_GIRL_AVATAR_URL
        : WARRIOR_BOY_AVATAR_URL;

    const ringClass =
      outfitVariant === 'royal'
        ? 'ring-2 ring-violet-500 shadow-[0_4px_14px_-2px_rgba(124,58,237,0.45)]'
        : outfitVariant === 'explorer_gold'
          ? 'ring-2 ring-amber-400 shadow-[0_4px_14px_-2px_rgba(217,119,6,0.45)]'
          : character === 'warrior_girl'
            ? 'ring-2 ring-violet-300/90 shadow-sm'
            : 'ring-2 ring-sky-300/90 shadow-sm';

    const showBadges = size !== 'xs';

    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-2xl overflow-hidden bg-sky-100 border-2 border-white ${ringClass} ${SIZE_CLASS[size]} ${animClass} ${className} select-none`}
        role="img"
        aria-label={meta.name}
      >
        <img
          src={portraitUrl}
          alt={meta.name}
          referrerPolicy="no-referrer"
          onError={() => setPortraitFailed(true)}
          className="w-full h-full object-cover object-top"
        />

        {/* Subtle Outfit Shimmer Tint */}
        {outfitVariant === 'royal' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-transparent to-amber-300/20"
          />
        )}
        {outfitVariant === 'explorer_gold' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-amber-500/20 via-transparent to-yellow-200/25"
          />
        )}

        {/* Equipped Accessory Micro-Emblem */}
        {showBadges && accessorySlot !== 'none' && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-950/75 border border-amber-300/90 flex items-center justify-center shadow-xs"
          >
            {accessorySlot === 'star_crown' && (
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                <path
                  d="M2.5 11.5L4 5.5L8 8.2L12 5.5L13.5 11.5H2.5Z"
                  fill="#FACC15"
                  stroke="#FEF08A"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {accessorySlot === 'halo_crystal' && (
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                <polygon
                  points="8,2 12,8 8,14 4,8"
                  fill="#38BDF8"
                  stroke="#E0F2FE"
                  strokeWidth="1.2"
                />
              </svg>
            )}
            {accessorySlot === 'sci_fi_visor' && (
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                <rect
                  x="2"
                  y="5.5"
                  width="12"
                  height="5"
                  rx="2.5"
                  fill="#38BDF8"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              </svg>
            )}
          </span>
        )}

        {/* Equipped Pet Micro-Emblem */}
        {showBadges && petSlot !== 'none' && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1 w-5 h-5 rounded-full bg-slate-950/75 border border-emerald-300/90 flex items-center justify-center shadow-xs"
          >
            {petSlot === 'mini_spark' ? (
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                <circle cx="8" cy="8" r="4.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                <ellipse cx="8" cy="8.5" rx="4.5" ry="5" fill="#10B981" stroke="#D1FAE5" strokeWidth="1" />
                <circle cx="6.5" cy="7.5" r="1.1" fill="#FFFFFF" />
                <circle cx="9.5" cy="7.5" r="1.1" fill="#FFFFFF" />
              </svg>
            )}
          </span>
        )}

        {/* Celebratory Star Sparkle */}
        {showBadges && (isCelebrating || mood === 'correct') && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1 w-4 h-4 flex items-center justify-center animate-star-twinkle"
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4" fill="#FACC15">
              <path d="M8 1L9.8 6.2L15 8L9.8 9.8L8 15L6.2 9.8L1 8L6.2 6.2L8 1Z" />
            </svg>
          </span>
        )}
      </div>
    );
  }

  // Skin tone & hair palette per human character
  const hairPalette: Record<Exclude<CharacterId, 'robot_helper'>, [string, string]> = {
    warrior_boy: ['#312E81', '#1E1B4B'],
    warrior_girl: ['#581C87', '#3B0764'],
    math_wizard: ['#E2E8F0', '#94A3B8'],
    knowledge_librarian: ['#6B21A8', '#3B0764'],
    young_scientist: ['#0F766E', '#134E4A'],
    explorer: ['#78350F', '#451A03'],
    creative_engineer: ['#7C2D12', '#431407'],
  };

  const renderMoodAura = () => {
    if (isCelebrating || mood === 'correct') {
      return (
        <g aria-hidden="true">
          <path
            d="M24 38 L27 30 L30 38 L38 41 L30 44 L27 52 L24 44 L16 41 Z"
            fill="#FACC15"
            className="animate-star-twinkle"
          />
          <path
            d="M150 32 L152.5 25 L155 32 L162 34.5 L155 37 L152.5 44 L150 37 L143 34.5 Z"
            fill="#38BDF8"
            className="animate-star-twinkle"
          />
          {isCelebrating && (
            <>
              <circle cx="38" cy="24" r="4" fill="#EC4899" />
              <circle cx="144" cy="56" r="3.5" fill="#34D399" />
              <circle cx="90" cy="12" r="4.5" fill="#FACC15" />
            </>
          )}
        </g>
      );
    }
    if (isThinking) {
      return (
        <g aria-hidden="true">
          <circle cx="144" cy="48" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="154" cy="36" r="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="164" cy="22" r="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <text x="164" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284C7">
            ?
          </text>
        </g>
      );
    }
    if (isGentleEncourage) {
      return (
        <g aria-hidden="true">
          <path
            d="M148 34 C148 29 154 27 157 31 C160 27 166 29 166 34 C166 40 157 45 157 45 C157 45 148 40 148 34 Z"
            fill="#FB7185"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </g>
      );
    }
    return null;
  };

  const renderFacialExpression = (cxLeft: number, cxRight: number, eyeY: number, mouthY: number) => {
    // Expressive eyes with layered iris, specular highlight & soft brows (NEVER mocking!)
    const eyes = isPositive ? (
      <g>
        {/* Happy curved glowing eyes */}
        <path
          d={`M${cxLeft - 8} ${eyeY + 2} Q${cxLeft} ${eyeY - 8} ${cxLeft + 8} ${eyeY + 2}`}
          stroke="#1E293B"
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M${cxRight - 8} ${eyeY + 2} Q${cxRight} ${eyeY - 8} ${cxRight + 8} ${eyeY + 2}`}
          stroke="#1E293B"
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    ) : (
      <g>
        {/* Detailed 3D glossy cartoon eyes */}
        {[cxLeft, cxRight].map((cx, idx) => (
          <g key={idx}>
            <ellipse cx={cx} cy={eyeY} rx="7.2" ry="8.4" fill="#0F172A" />
            <ellipse cx={cx} cy={eyeY + 1.5} rx="5.2" ry="5.8" fill="#1E3A8A" />
            <circle cx={cx - 2.3} cy={eyeY - 2.8} r="2.6" fill="#FFFFFF" />
            <circle cx={cx + 2.2} cy={eyeY + 2.4} r="1.2" fill="#BAE6FD" />
          </g>
        ))}
        {/* Soft brows */}
        {isThinking ? (
          <>
            <path d={`M${cxLeft - 8} ${eyeY - 11} Q${cxLeft} ${eyeY - 14} ${cxLeft + 7} ${eyeY - 11}`} stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <path d={`M${cxRight - 7} ${eyeY - 13} Q${cxRight} ${eyeY - 17} ${cxRight + 8} ${eyeY - 12}`} stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d={`M${cxLeft - 8} ${eyeY - 12} Q${cxLeft} ${eyeY - 15} ${cxLeft + 7} ${eyeY - 12}`} stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
            <path d={`M${cxRight - 7} ${eyeY - 12} Q${cxRight} ${eyeY - 15} ${cxRight + 8} ${eyeY - 12}`} stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
      </g>
    );

    const mouth = isCelebrating ? (
      <g>
        <path
          d={`M76 ${mouthY - 2} Q90 ${mouthY + 16} 104 ${mouthY - 2} Z`}
          fill="#E11D48"
          stroke="#881337"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d={`M81 ${mouthY + 1} Q90 ${mouthY + 5} 99 ${mouthY + 1}`} stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    ) : isPositive || mood === 'greeting' ? (
      <path
        d={`M79 ${mouthY} Q90 ${mouthY + 11} 101 ${mouthY}`}
        stroke="#9F1239"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    ) : isThinking ? (
      <path
        d={`M84 ${mouthY + 2} Q91 ${mouthY - 1} 97 ${mouthY + 2}`}
        stroke="#64748B"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    ) : isGentleEncourage ? (
      <path
        d={`M81 ${mouthY + 1} Q90 ${mouthY + 8} 99 ${mouthY + 1}`}
        stroke="#B45309"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    ) : (
      <path
        d={`M81 ${mouthY} Q90 ${mouthY + 8} 99 ${mouthY}`}
        stroke="#9F1239"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    );

    return (
      <g>
        {/* Warm Rosy Cheeks */}
        <ellipse cx={cxLeft - 9} cy={eyeY + 11} rx="6.5" ry="3.8" fill="#FB7185" opacity="0.34" />
        <ellipse cx={cxRight + 9} cy={eyeY + 11} rx="6.5" ry="3.8" fill="#FB7185" opacity="0.34" />
        {eyes}
        {mouth}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${SIZE_CLASS[size]} ${animClass} ${className} select-none`}
      role="img"
      aria-label={meta.name}
    >
      <defs>
        {/* Volumetric Backdrop Halo */}
        <radialGradient id={`av-halo-${uid}`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor={meta.primaryHex} stopOpacity="0.28" />
          <stop offset="68%" stopColor={meta.secondaryHex} stopOpacity="0.1" />
          <stop offset="100%" stopColor={meta.secondaryHex} stopOpacity="0" />
        </radialGradient>

        {/* Cel-shaded Skin Gradient */}
        <radialGradient id={`av-skin-${uid}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFF1E6" />
          <stop offset="60%" stopColor="#FED7AA" />
          <stop offset="100%" stopColor="#FDBA74" />
        </radialGradient>

        {/* Primary Outfit 3D Gradient */}
        <linearGradient id={`av-suit-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={outfitPrimary} />
          <stop offset="65%" stopColor={outfitSecondary} />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>

        {/* Metallic Gold Accent */}
        <linearGradient id={`av-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="48%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        {/* Robot Ceramic 3D Shell */}
        <radialGradient id={`av-shell-${uid}`} cx="32%" cy="25%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>

        {/* Visor Screen Gradient */}
        <linearGradient id={`av-visor-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>

      {/* Layer 0: Soft Volumetric Halo & Contact Shadow */}
      <circle cx="90" cy="96" r="76" fill={`url(#av-halo-${uid})`} />
      <ellipse cx="90" cy="184" rx="44" ry="9" fill="#0F172A" fillOpacity="0.18" />

      {isRobot ? (
        /* ==============================================================
           CHARACTER 3: ROBO-PI (3D SCI-FI LEARNING ASSISTANT ROBOT)
           ============================================================== */
        <g>
          {/* Floating Hover Thruster Glow */}
          <ellipse cx="90" cy="167" rx="18" ry="6" fill="#38BDF8" opacity="0.6" />
          <ellipse cx="90" cy="166" rx="10" ry="3.5" fill="#E0F2FE" />

          {/* Side Floating Hands */}
          <g transform={isCelebrating || mood === 'greeting' ? 'rotate(-24 44 128)' : ''}>
            <ellipse cx="40" cy="130" rx="12" ry="15" fill={`url(#av-shell-${uid})`} stroke="#475569" strokeWidth="2.2" />
            <circle cx="40" cy="130" r="5" fill="#38BDF8" />
          </g>
          <g transform={isCelebrating ? 'rotate(24 136 128)' : ''}>
            <ellipse cx="140" cy="130" rx="12" ry="15" fill={`url(#av-shell-${uid})`} stroke="#475569" strokeWidth="2.2" />
            <circle cx="140" cy="130" r="5" fill="#38BDF8" />
          </g>

          {/* Rounded 3D Torso */}
          <path
            d="M54 114 C54 102 126 102 126 114 L120 152 C117 163 105 168 90 168 C75 168 63 163 60 152 Z"
            fill={`url(#av-shell-${uid})`}
            stroke="#475569"
            strokeWidth="2.5"
          />
          {/* Chest Energy Core */}
          <rect x="70" y="122" width="40" height="24" rx="10" fill={`url(#av-suit-${uid})`} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="90" cy="134" r="7" fill="#34D399" />
          <circle cx="88" cy="132" r="2.5" fill="#FFFFFF" />

          {/* Antenna with Glowing Crystal Orb */}
          <line x1="90" y1="42" x2="90" y2="24" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="90" cy="20" r="8" fill="#34D399" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="87.5" cy="17.5" r="2.6" fill="#FFFFFF" />

          {/* Ear Thruster Pods */}
          <rect x="33" y="64" width="13" height="26" rx="6" fill={`url(#av-suit-${uid})`} stroke="#1E293B" strokeWidth="2" />
          <rect x="134" y="64" width="13" height="26" rx="6" fill={`url(#av-suit-${uid})`} stroke="#1E293B" strokeWidth="2" />

          {/* 3D Ceramic Head Shell */}
          <rect
            x="43"
            y="40"
            width="94"
            height="72"
            rx="32"
            fill={`url(#av-shell-${uid})`}
            stroke="#475569"
            strokeWidth="2.6"
          />
          {/* Specular Top Rim Light */}
          <path d="M62 47 C74 43 106 43 118 47" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.9" />

          {/* Glossy LED Face Visor */}
          <rect
            x="53"
            y="53"
            width="74"
            height="46"
            rx="20"
            fill={`url(#av-visor-${uid})`}
            stroke="#38BDF8"
            strokeWidth="2"
          />
          {/* Expressive Glowing Cyan LED Eyes */}
          {isPositive ? (
            <g>
              <path d="M67 76 Q74 66 81 76" stroke="#38BDF8" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M99 76 Q106 66 113 76" stroke="#38BDF8" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M82 86 Q90 93 98 86" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" />
            </g>
          ) : isThinking ? (
            <g>
              <circle cx="74" cy="74" r="6.5" fill="#38BDF8" />
              <circle cx="106" cy="72" r="5" fill="#38BDF8" />
              <line x1="84" y1="88" x2="96" y2="86" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <ellipse cx="74" cy="74" rx="6.5" ry="7.5" fill="#38BDF8" />
              <ellipse cx="106" cy="74" rx="6.5" ry="7.5" fill="#38BDF8" />
              <circle cx="72" cy="71" r="2.2" fill="#FFFFFF" />
              <circle cx="104" cy="71" r="2.2" fill="#FFFFFF" />
              <path d="M82 86 Q90 92 98 86" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
        </g>
      ) : (
        /* ==============================================================
           HUMAN HEROES & 5 KINGDOM GUIDES (7 DISTINCT LAYERED CHARACTERS)
           ============================================================== */
        <g>
          {/* Layer 1: Flowing Adventure Cape / Back Hair */}
          {(character === 'warrior_boy' ||
            character === 'warrior_girl' ||
            character === 'math_wizard' ||
            outfitVariant !== 'default') && (
            <path
              d="M44 114 C34 138 32 162 40 175 L140 175 C148 162 146 138 136 114 Z"
              fill={outfitVariant === 'royal' ? '#6D28D9' : outfitVariant === 'explorer_gold' ? '#B45309' : meta.secondaryHex}
              opacity="0.95"
              stroke={outfitVariant !== 'default' ? '#FACC15' : '#1E293B'}
              strokeWidth={outfitVariant !== 'default' ? '2.6' : '2'}
            />
          )}
          {(character === 'warrior_girl' || character === 'knowledge_librarian') && (
            <path
              d="M44 74 C38 98 40 124 52 134 H128 C140 124 142 98 136 74 Z"
              fill={hairPalette[character][1]}
            />
          )}

          {/* Layer 2: Sculpted Body / Tunic / Lab Coat / Armor */}
          <path
            d="M54 118 C54 106 126 106 126 118 L132 164 C132 172 124 176 116 176 H64 C56 176 48 172 48 164 Z"
            fill={character === 'young_scientist' ? '#F8FAFC' : `url(#av-suit-${uid})`}
            stroke="#1E293B"
            strokeWidth="2.4"
          />
          {/* Cel-shading right side shadow on torso */}
          <path
            d="M104 112 L126 118 L131 164 C131 171 124 175 116 175 H104 Z"
            fill="#0F172A"
            opacity="0.14"
          />

          {/* Outfit Details per Character */}
          {character === 'young_scientist' && (
            <>
              <path d="M77 112 L90 132 L103 112 Z" fill="#059669" />
              <line x1="90" y1="132" x2="90" y2="174" stroke="#CBD5E1" strokeWidth="2.4" />
              <rect x="102" y="138" width="16" height="14" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            </>
          )}
          {(character === 'warrior_boy' || character === 'warrior_girl') && (
            <>
              {/* Heroic Chest Armor Emblem */}
              <path d="M62 114 H118 L112 138 L90 148 L68 138 Z" fill="#FFFFFF" fillOpacity="0.18" />
              <path
                d="M90 120 L94 128 L103 129.2 L96.5 135 L98 143.5 L90 139.5 L82 143.5 L83.5 135 L77 129.2 L86 128 Z"
                fill={`url(#av-gold-${uid})`}
                stroke="#92400E"
                strokeWidth="1.2"
              />
              {/* Golden Belt */}
              <rect x="52" y="152" width="76" height="10" rx="4" fill={`url(#av-gold-${uid})`} />
            </>
          )}
          {character === 'math_wizard' && (
            <>
              <path d="M72 112 L90 144 L108 112" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="90" cy="144" r="7" fill="#38BDF8" stroke="#FEF08A" strokeWidth="2" />
            </>
          )}
          {character === 'knowledge_librarian' && (
            <>
              <path d="M70 112 L90 130 L110 112" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="90" cy="132" r="6" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.5" />
            </>
          )}
          {character === 'explorer' && (
            <>
              {/* Explorer Scarf & Cross-strap */}
              <path d="M66 110 Q90 126 114 110 L108 126 Q90 136 72 126 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.5" />
              <line x1="62" y1="116" x2="118" y2="170" stroke="#78350F" strokeWidth="6" />
              <circle cx="90" cy="143" r="8" fill={`url(#av-gold-${uid})`} stroke="#78350F" strokeWidth="1.8" />
            </>
          )}
          {character === 'creative_engineer' && (
            <>
              {/* Engineer Overalls & Gear Emblem */}
              <rect x="64" y="114" width="10" height="58" rx="4" fill="#0284C7" />
              <rect x="106" y="114" width="10" height="58" rx="4" fill="#0284C7" />
              <circle cx="90" cy="142" r="10" fill={`url(#av-gold-${uid})`} stroke="#92400E" strokeWidth="2" />
              <circle cx="90" cy="142" r="4" fill="#0284C7" />
            </>
          )}

          {/* Layer 3: Arms & Character Signature Props */}
          <g transform={isCelebrating || mood === 'greeting' ? 'rotate(-28 52 124)' : ''}>
            <path d="M54 120 C38 128 34 144 42 152" stroke={character === 'young_scientist' ? '#F8FAFC' : meta.primaryHex} strokeWidth="14" strokeLinecap="round" />
            <circle cx="42" cy="152" r="8.5" fill={`url(#av-skin-${uid})`} stroke="#9A3412" strokeWidth="1.6" />
          </g>
          <g transform={isCelebrating ? 'rotate(28 128 124)' : ''}>
            <path d="M126 120 C142 128 146 144 138 152" stroke={character === 'young_scientist' ? '#F8FAFC' : meta.primaryHex} strokeWidth="14" strokeLinecap="round" />
            <circle cx="138" cy="152" r="8.5" fill={`url(#av-skin-${uid})`} stroke="#9A3412" strokeWidth="1.6" />
          </g>

          {/* Signature Floating/Held Props per Kingdom Guide */}
          {character === 'math_wizard' && (
            <g>
              <line x1="146" y1="68" x2="140" y2="174" stroke="#92400E" strokeWidth="5.5" strokeLinecap="round" />
              <polygon points="147,50 156,64 146,76 136,64" fill="#38BDF8" stroke="#FEF08A" strokeWidth="2" />
            </g>
          )}
          {character === 'knowledge_librarian' && (
            <g className="animate-crystal-glow">
              <path d="M132 132 L152 126 L166 134 L146 141 Z" fill="#FDE68A" stroke="#9333EA" strokeWidth="2" />
              <path d="M132 132 L146 141 V148 L132 139 Z" fill="#C084FC" />
            </g>
          )}
          {character === 'young_scientist' && (
            <g>
              <path d="M142 126 H152 L158 148 C159 152 156 155 152 155 H142 C138 155 135 152 136 148 Z" fill="#34D399" stroke="#065F46" strokeWidth="2" />
              <circle cx="147" cy="144" r="3" fill="#FFFFFF" opacity="0.85" />
            </g>
          )}

          {/* Layer 4: Neck & 3D Cel-Shaded Head */}
          <rect x="81" y="102" width="18" height="14" rx="6" fill="#FDBA74" />
          {/* Ears */}
          <circle cx="48" cy="80" r="8" fill={`url(#av-skin-${uid})`} stroke="#C2410C" strokeWidth="1.5" />
          <circle cx="132" cy="80" r="8" fill={`url(#av-skin-${uid})`} stroke="#C2410C" strokeWidth="1.5" />
          {/* Head Sphere */}
          <ellipse
            cx="90"
            cy="76"
            rx="40"
            ry="38"
            fill={`url(#av-skin-${uid})`}
            stroke="#9A3412"
            strokeWidth="2.2"
          />
          {/* Subtle Rim Light on Left Cheek */}
          <path d="M55 68 C55 56 64 46 76 43" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

          {/* Layer 5: Facial Expression */}
          {renderFacialExpression(74, 106, 78, 94)}

          {/* Round Glasses for Librarian & Scientist */}
          {(character === 'knowledge_librarian' || character === 'young_scientist') && (
            <g>
              <circle cx="74" cy="78" r="12" fill="#FFFFFF" fillOpacity="0.16" stroke={character === 'young_scientist' ? '#0284C7' : '#7C3AED'} strokeWidth="2.8" />
              <circle cx="106" cy="78" r="12" fill="#FFFFFF" fillOpacity="0.16" stroke={character === 'young_scientist' ? '#0284C7' : '#7C3AED'} strokeWidth="2.8" />
              <line x1="86" y1="78" x2="94" y2="78" stroke={character === 'young_scientist' ? '#0284C7' : '#7C3AED'} strokeWidth="2.8" />
            </g>
          )}

          {/* Layer 6: Hair & Distinct Headgear */}
          <path
            d="M49 72 C48 44 68 34 90 34 C112 34 132 44 131 72 C122 56 106 54 90 55 C74 54 58 56 49 72 Z"
            fill={hairPalette[character][0]}
            stroke={hairPalette[character][1]}
            strokeWidth="2"
          />

          {/* Warrior Boy Sci-Fi Goggles on Forehead */}
          {character === 'warrior_boy' && (
            <g>
              <rect x="52" y="45" width="76" height="12" rx="6" fill="#1E293B" />
              <rect x="58" y="42" width="26" height="17" rx="8" fill="#38BDF8" stroke="#FACC15" strokeWidth="2.5" />
              <rect x="96" y="42" width="26" height="17" rx="8" fill="#38BDF8" stroke="#FACC15" strokeWidth="2.5" />
              <path d="M64 47 H74 M102 47 H112" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
            </g>
          )}

          {/* Warrior Girl Glowing Crystal Hair Bow */}
          {character === 'warrior_girl' && (
            <g>
              <path d="M90 38 L70 28 L74 44 Z" fill="#EC4899" stroke="#831843" strokeWidth="1.8" />
              <path d="M90 38 L110 28 L106 44 Z" fill="#EC4899" stroke="#831843" strokeWidth="1.8" />
              <polygon points="90,30 96,38 90,46 84,38" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />
            </g>
          )}

          {/* Math Wizard Pointed Star Hat */}
          {character === 'math_wizard' && (
            <g>
              <ellipse cx="90" cy="44" rx="54" ry="11" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2.2" />
              <path d="M58 43 L92 6 L122 43 Z" fill={`url(#av-suit-${uid})`} stroke="#1E3A8A" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M63 39 Q90 45 117 39" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="92" cy="24" r="4.5" fill="#FEF08A" />
            </g>
          )}

          {/* Explorer Adventure Safari Hat */}
          {character === 'explorer' && (
            <g>
              <ellipse cx="90" cy="45" rx="52" ry="10" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
              <path d="M58 44 C60 22 72 18 90 18 C108 18 120 22 122 44 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.2" />
              <path d="M60 39 Q90 44 120 39" stroke="#15803D" strokeWidth="5" />
            </g>
          )}

          {/* Creative Engineer Helmet with Headlamp */}
          {character === 'creative_engineer' && (
            <g>
              <path d="M48 50 C48 24 68 18 90 18 C112 18 132 24 132 50 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.2" />
              <rect x="44" y="46" width="92" height="8" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="1.8" />
              <circle cx="90" cy="36" r="9" fill="#FEF08A" stroke="#92400E" strokeWidth="2" />
              <circle cx="88" cy="34" r="3" fill="#FFFFFF" />
            </g>
          )}
        </g>
      )}

      {/* Layer 7: Unlocked Decorative Accessory Slot */}
      {accessorySlot === 'star_crown' && (
        <g>
          <path
            d="M64 30 L74 10 L90 20 L106 10 L116 30 Z"
            fill={`url(#av-gold-${uid})`}
            stroke="#92400E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="22" r="3.8" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="74" cy="11" r="2.6" fill="#FEF08A" />
          <circle cx="106" cy="11" r="2.6" fill="#FEF08A" />
        </g>
      )}
      {accessorySlot === 'halo_crystal' && (
        <g className="animate-crystal-glow">
          <ellipse
            cx="90"
            cy="19"
            rx="32"
            ry="7.5"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="4.5"
          />
          <ellipse
            cx="90"
            cy="19"
            rx="32"
            ry="7.5"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.8"
          />
          <polygon points="90,8 95,15 90,22 85,15" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.3" />
        </g>
      )}
      {accessorySlot === 'sci_fi_visor' && !isRobot && (
        <g>
          <path
            d="M55 72 C62 67 118 67 125 72 L122 86 C112 91 68 91 58 86 Z"
            fill="#38BDF8"
            fillOpacity="0.35"
            stroke="#0284C7"
            strokeWidth="2.6"
          />
          <path d="M64 75 H84" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        </g>
      )}

      {/* Layer 8: Unlocked Companion Pet Slot */}
      {petSlot === 'mini_spark' && (
        <g className="animate-crystal-glow">
          <circle cx="26" cy="100" r="13" fill="#38BDF8" fillOpacity="0.22" />
          <circle cx="26" cy="100" r="9.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="23" cy="99" r="1.9" fill="#0F172A" />
          <circle cx="29" cy="99" r="1.9" fill="#0F172A" />
          <path d="M23 103 Q26 105.5 29 103" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </g>
      )}
      {petSlot === 'mini_owl' && (
        <g className="animate-character-idle">
          {/* Cute Wise Mini Owl Companion */}
          <ellipse cx="26" cy="104" rx="13" ry="15" fill="#10B981" stroke="#065F46" strokeWidth="2" />
          <ellipse cx="26" cy="109" rx="8" ry="8" fill="#D1FAE5" />
          <path d="M16 93 L21 97 L15 100 Z" fill="#047857" />
          <path d="M36 93 L31 97 L37 100 Z" fill="#047857" />
          <circle cx="21.5" cy="100" r="4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.2" />
          <circle cx="30.5" cy="100" r="4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.2" />
          <circle cx="21.5" cy="100" r="1.8" fill="#0F172A" />
          <circle cx="30.5" cy="100" r="1.8" fill="#0F172A" />
          <polygon points="26,102 23.5,106 28.5,106" fill="#F59E0B" />
        </g>
      )}

      {/* Layer 9: Dynamic Mood FX Overlay */}
      {renderMoodAura()}
    </svg>
  );
};
