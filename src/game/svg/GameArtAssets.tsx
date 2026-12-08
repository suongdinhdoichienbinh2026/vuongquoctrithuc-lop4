import React, { useId } from 'react';

interface SvgAssetProps {
  className?: string;
}

/**
 * 3D-shaded Golden Championship Trophy with volumetric metallic gradients,
 * rim lighting, specular sweep, beveled pedestal, and contact shadow.
 */
export const Trophy3DSvg: React.FC<SvgAssetProps> = ({ className = 'w-24 h-24' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 160 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`t-glow-${uid}`} cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`t-gold-${uid}`} x1="15%" y1="10%" x2="88%" y2="90%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="28%" stopColor="#FACC15" />
          <stop offset="65%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id={`t-gold-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="50%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`t-base-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`t-shine-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ambient Aura & Ground Contact Shadow */}
      <circle cx="80" cy="74" r="68" fill={`url(#t-glow-${uid})`} />
      <ellipse cx="80" cy="156" rx="46" ry="8" fill="#0F172A" fillOpacity="0.22" />

      {/* Left & Right Sculpted Handles */}
      <path
        d="M44 46 C22 46 18 76 34 88 C41 93 48 92 52 88"
        stroke={`url(#t-gold-${uid})`}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M44 46 C26 46 23 72 36 83"
        stroke="#FEF9C3"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M116 46 C138 46 142 76 126 88 C119 93 112 92 108 88"
        stroke={`url(#t-gold-${uid})`}
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Cup Stem & Collar */}
      <path d="M68 106 H92 L96 128 H64 L68 106 Z" fill={`url(#t-gold-${uid})`} />
      <ellipse cx="80" cy="112" rx="18" ry="6" fill={`url(#t-gold-rim-${uid})`} />
      <rect x="61" y="124" width="38" height="8" rx="4" fill={`url(#t-gold-rim-${uid})`} />

      {/* Beveled Dark Marble Pedestal */}
      <path d="M44 134 C44 130 48 128 52 128 H108 C112 128 116 130 116 134 L122 150 C123 153 120 156 116 156 H44 C40 156 37 153 38 150 L44 134 Z" fill={`url(#t-base-${uid})`} />
      <path d="M46 134 H114" stroke="#64748B" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <rect x="60" y="138" width="40" height="11" rx="4" fill={`url(#t-gold-rim-${uid})`} />

      {/* Main Volumetric Cup Body */}
      <path
        d="M41 34 H119 L112 80 C109 98 96 110 80 110 C64 110 51 98 48 80 L41 34 Z"
        fill={`url(#t-gold-${uid})`}
        stroke="#B45309"
        strokeWidth="2"
      />
      {/* Cel-shading right inner shadow */}
      <path
        d="M96 36 H117 L110 80 C108 94 98 105 84 108 C96 100 101 88 102 74 L96 36 Z"
        fill="#78350F"
        opacity="0.28"
      />
      {/* Specular Left Light Band */}
      <path
        d="M50 40 H63 L66 84 C67 92 71 98 76 102 C63 98 55 88 53 76 L50 40 Z"
        fill={`url(#t-shine-${uid})`}
        opacity="0.72"
      />
      {/* Top Rim Elliptical Lip */}
      <ellipse cx="80" cy="34" rx="41" ry="9" fill={`url(#t-gold-rim-${uid})`} stroke="#B45309" strokeWidth="1.5" />
      <ellipse cx="80" cy="34" rx="34" ry="5.5" fill="#92400E" opacity="0.65" />

      {/* Center Faceted Star Crest */}
      <path
        d="M80 51 L85.5 62.5 L98 64.2 L89 73 L91.2 85.5 L80 79.5 L68.8 85.5 L71 73 L62 64.2 L74.5 62.5 Z"
        fill="#FFFBEB"
        stroke="#B45309"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Sparkle Highlights */}
      <path d="M27 30 L30 22 L33 30 L41 33 L33 36 L30 44 L27 36 L19 33 Z" fill="#FEF08A" />
      <path d="M128 24 L130 18 L132 24 L138 26 L132 28 L130 34 L128 28 L122 26 Z" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * Interactive 3D Treasure Chest SVG — supports closed & open glowing states.
 */
export const TreasureChestSvg: React.FC<SvgAssetProps & { opened?: boolean }> = ({
  className = 'w-20 h-20',
  opened = false,
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 150 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ch-wood-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="55%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`ch-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id={`ch-beam-${uid}`} cx="50%" cy="68%" r="55%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="75" cy="116" rx="54" ry="9" fill="#0F172A" fillOpacity="0.2" />

      {opened && (
        <>
          <ellipse cx="75" cy="54" rx="58" ry="44" fill={`url(#ch-beam-${uid})`} />
          {/* Open Lid tilted back */}
          <path
            d="M28 48 C30 22 48 16 75 16 C102 16 120 22 122 48 L116 58 H34 L28 48 Z"
            fill={`url(#ch-wood-${uid})`}
            stroke="#451A03"
            strokeWidth="2.5"
          />
          <rect x="44" y="18" width="11" height="38" rx="3" fill={`url(#ch-gold-${uid})`} />
          <rect x="95" y="18" width="11" height="38" rx="3" fill={`url(#ch-gold-${uid})`} />
          {/* Glowing Crystals & Coins inside */}
          <polygon points="56,64 66,40 76,64" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.5" />
          <polygon points="72,64 83,35 94,64" fill="#FACC15" stroke="#FEF9C3" strokeWidth="1.5" />
          <polygon points="88,64 98,44 108,64" fill="#A855F7" stroke="#F3E8FF" strokeWidth="1.5" />
        </>
      )}

      {/* Lower Chest Box */}
      <rect
        x="24"
        y="60"
        width="102"
        height="52"
        rx="12"
        fill={`url(#ch-wood-${uid})`}
        stroke="#451A03"
        strokeWidth="2.5"
      />
      {/* Plank Shading */}
      <path d="M26 78 H124 M26 95 H124" stroke="#451A03" strokeWidth="2" opacity="0.45" />
      {/* Golden Corner Bands */}
      <rect x="24" y="60" width="14" height="52" rx="6" fill={`url(#ch-gold-${uid})`} />
      <rect x="112" y="60" width="14" height="52" rx="6" fill={`url(#ch-gold-${uid})`} />
      <rect x="24" y="60" width="102" height="10" rx="5" fill={`url(#ch-gold-${uid})`} />

      {!opened && (
        <>
          {/* Closed Domed Lid */}
          <path
            d="M24 62 C24 34 42 24 75 24 C108 24 126 34 126 62 Z"
            fill={`url(#ch-wood-${uid})`}
            stroke="#451A03"
            strokeWidth="2.5"
          />
          <path d="M36 37 C50 30 96 30 112 37" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          <path d="M40 28 H52 V62 H40 Z" fill={`url(#ch-gold-${uid})`} />
          <path d="M98 28 H110 V62 H98 Z" fill={`url(#ch-gold-${uid})`} />
        </>
      )}

      {/* Center Lock Plate with Crystal Gem */}
      <rect
        x="63"
        y="56"
        width="24"
        height="26"
        rx="6"
        fill={`url(#ch-gold-${uid})`}
        stroke="#78350F"
        strokeWidth="2"
      />
      <polygon points="75,62 81,69 75,76 69,69" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
    </svg>
  );
};

/**
 * Faceted Isometric Glowing Crystal SVG in kingdom palette colors.
 */
export const KnowledgeCrystalSvg: React.FC<
  SvgAssetProps & { color?: 'sky' | 'violet' | 'emerald' | 'amber' | 'rose' }
> = ({ className = 'w-10 h-10', color = 'sky' }) => {
  const uid = useId().replace(/:/g, '');
  const palettes = {
    sky: ['#E0F2FE', '#38BDF8', '#0284C7', '#0369A1'],
    violet: ['#F3E8FF', '#C084FC', '#7C3AED', '#5B21B6'],
    emerald: ['#D1FAE5', '#34D399', '#059669', '#047857'],
    amber: ['#FEF9C3', '#FBBF24', '#D97706', '#92400E'],
    rose: ['#FFE4E6', '#FB7185', '#E11D48', '#9F1239'],
  }[color];

  return (
    <svg
      viewBox="0 0 80 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`cr-g-${uid}`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor={palettes[1]} stopOpacity="0.55" />
          <stop offset="100%" stopColor={palettes[1]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="48" r="36" fill={`url(#cr-g-${uid})`} />
      <polygon points="40,8 64,34 54,84 26,84 16,34" fill={palettes[2]} stroke={palettes[3]} strokeWidth="2" strokeLinejoin="round" />
      <polygon points="40,8 40,56 16,34" fill={palettes[0]} opacity="0.92" />
      <polygon points="40,8 64,34 40,56" fill={palettes[1]} />
      <polygon points="16,34 40,56 26,84" fill={palettes[2]} opacity="0.88" />
      <polygon points="64,34 54,84 40,56" fill={palettes[3]} opacity="0.82" />
      <polygon points="40,56 54,84 26,84" fill={palettes[1]} opacity="0.6" />
      <path d="M35 20 L26 32" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
};

/**
 * Beveled 3D Floating Star SVG.
 */
export const FloatingStarSvg: React.FC<SvgAssetProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`st-g-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path
        d="M40 7 L49.8 27 L72 30.2 L56 45.8 L59.8 68 L40 57.5 L20.2 68 L24 45.8 L8 30.2 L30.2 27 Z"
        fill={`url(#st-g-${uid})`}
        stroke="#B45309"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 12 L46 28 L34 36 L22 31 L32 28 Z"
        fill="#FFFFFF"
        opacity="0.58"
      />
    </svg>
  );
};

/**
 * Multi-layered Achievement Shield Badge with metallic rim, ribbon & star.
 */
export const AchievementBadgeSvg: React.FC<
  SvgAssetProps & { tier?: 'gold' | 'sky' | 'emerald' | 'violet'; unlocked?: boolean }
> = ({ className = 'w-14 h-14', tier = 'gold', unlocked = true }) => {
  const uid = useId().replace(/:/g, '');
  const colors = !unlocked
    ? ['#E2E8F0', '#CBD5E1', '#94A3B8', '#64748B']
    : {
        gold: ['#FEF9C3', '#FACC15', '#D97706', '#92400E'],
        sky: ['#E0F2FE', '#38BDF8', '#0284C7', '#075985'],
        emerald: ['#D1FAE5', '#34D399', '#059669', '#065F46'],
        violet: ['#F3E8FF', '#C084FC', '#7C3AED', '#4C1D95'],
      }[tier];

  return (
    <svg
      viewBox="0 0 100 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bd-g-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="45%" stopColor={colors[1]} />
          <stop offset="100%" stopColor={colors[2]} />
        </linearGradient>
      </defs>
      {/* Ribbon tails */}
      <path d="M32 72 L24 104 L41 96 L48 106 L50 76 Z" fill={colors[3]} opacity="0.88" />
      <path d="M68 72 L76 104 L59 96 L52 106 L50 76 Z" fill={colors[2]} />
      {/* Beveled Shield Rim */}
      <path
        d="M50 8 L84 22 V52 C84 74 68 88 50 96 C32 88 16 74 16 52 V22 L50 8 Z"
        fill={`url(#bd-g-${uid})`}
        stroke={colors[3]}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M50 15 L77 26 V51 C77 69 64 81 50 88 C36 81 23 69 23 51 V26 L50 15 Z"
        fill="#FFFFFF"
        fillOpacity="0.16"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      {/* Star Emblem */}
      <path
        d="M50 28 L55.8 40 L69 41.8 L59.4 51.2 L61.7 64.4 L50 58.2 L38.3 64.4 L40.6 51.2 L31 41.8 L44.2 40 Z"
        fill={unlocked ? '#FFFFFF' : '#94A3B8'}
        stroke={colors[3]}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Sci-Fi Fantasy Glowing Portal Ring for Kingdom Transitions.
 */
export const PortalRingSvg: React.FC<
  SvgAssetProps & { primaryHex?: string; secondaryHex?: string }
> = ({ className = 'w-44 h-44', primaryHex = '#38BDF8', secondaryHex = '#A855F7' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`pr-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="35%" stopColor={primaryHex} stopOpacity="0.72" />
          <stop offset="72%" stopColor={secondaryHex} stopOpacity="0.35" />
          <stop offset="100%" stopColor={secondaryHex} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`pr-ring-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor={primaryHex} />
          <stop offset="100%" stopColor={secondaryHex} />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill={`url(#pr-core-${uid})`} />
      <circle
        cx="100"
        cy="100"
        r="76"
        stroke={`url(#pr-ring-${uid})`}
        strokeWidth="8"
        strokeDasharray="24 10"
        strokeLinecap="round"
      />
      <circle
        cx="100"
        cy="100"
        r="60"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="3"
        strokeDasharray="10 14"
        strokeLinecap="round"
      />
      <circle cx="100" cy="24" r="6" fill="#FEF08A" />
      <circle cx="176" cy="100" r="6" fill="#FFFFFF" />
      <circle cx="100" cy="176" r="6" fill="#FEF08A" />
      <circle cx="24" cy="100" r="6" fill="#FFFFFF" />
    </svg>
  );
};
