import React from 'react';

export type ChestStatus = 'locked' | 'available' | 'completed';

interface ChestIllustrationProps {
  chestId: number;
  status: ChestStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const ChestIllustration: React.FC<ChestIllustrationProps> = ({
  chestId,
  status,
  size = 'md',
}) => {
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';
  const isAvailable = status === 'available';

  const dimensions =
    size === 'lg' ? 'w-28 h-28' : size === 'sm' ? 'w-16 h-16' : 'w-22 h-22 sm:w-24 sm:h-24';

  // Unique thematic crest per chest
  const renderCrest = () => {
    switch (chestId) {
      case 1:
        // Crescent Moon & Mosque Lantern (الصلاة وقيام الليل)
        return (
          <g transform="translate(50, 27)">
            <circle cx="0" cy="0" r="10.5" fill="#0A1628" stroke="#F4D675" strokeWidth="1.5" />
            <path
              d="M2 -6 A6 6 0 1 0 2 6 A4.5 4.5 0 1 1 2 -6 Z"
              fill="#F4D675"
            />
            <circle cx="4.5" cy="-1.5" r="1.3" fill="#4FD1C5" />
          </g>
        );
      case 2:
        // Golden Scales of Truth (الدعاء والحق والباطل)
        return (
          <g transform="translate(50, 27)">
            <circle cx="0" cy="0" r="10.5" fill="#0A1628" stroke="#F4D675" strokeWidth="1.5" />
            <line x1="0" y1="-6" x2="0" y2="5" stroke="#F4D675" strokeWidth="1.5" />
            <line x1="-6" y1="-3" x2="6" y2="-3" stroke="#F4D675" strokeWidth="1.5" />
            <path d="M-6 -3 L-8 2 L-4 2 Z" fill="#4FD1C5" />
            <path d="M6 -3 L4 2 L8 2 Z" fill="#4FD1C5" />
          </g>
        );
      case 3:
        // Illuminated Open Mushaf (القرآن الكريم)
        return (
          <g transform="translate(50, 27)">
            <circle cx="0" cy="0" r="10.5" fill="#0A1628" stroke="#F4D675" strokeWidth="1.5" />
            <path
              d="M-6 -3 Q-3 -5 0 -3 Q3 -5 6 -3 L6 4 Q3 2 0 4 Q-3 2 -6 4 Z"
              fill="#FBF6EB"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
            <line x1="0" y1="-3" x2="0" y2="4" stroke="#2A9D8F" strokeWidth="1.2" />
          </g>
        );
      case 4:
        // Olive Leaf & Compass (طبيعة الإنسان والعمل)
        return (
          <g transform="translate(50, 27)">
            <circle cx="0" cy="0" r="10.5" fill="#0A1628" stroke="#F4D675" strokeWidth="1.5" />
            <path
              d="M0 -6 L2.2 -1.8 L6.5 0 L2.2 1.8 L0 6 L-2.2 1.8 L-6.5 0 L-2.2 -1.8 Z"
              fill="#F4D675"
            />
            <circle cx="0" cy="0" r="2" fill="#2A9D8F" />
          </g>
        );
      default:
        // Celestial Astrolabe Star (الروح وعلم الله ورحمته)
        return (
          <g transform="translate(50, 27)">
            <circle cx="0" cy="0" r="10.5" fill="#0A1628" stroke="#F4D675" strokeWidth="1.5" />
            <polygon
              points="0,-6.5 1.8,-2 6.5,-2 2.8,1 4.2,5.8 0,3 -4.2,5.8 -2.8,1 -6.5,-2 -1.8,-2"
              fill="#4FD1C5"
              stroke="#F4D675"
              strokeWidth="0.9"
            />
          </g>
        );
    }
  };

  // Distinct lid/trim tint per chest so each looks hand-crafted
  const trimPalettes: Record<number, { body: string; dark: string; accent: string }> = {
    1: { body: '#B8860B', dark: '#5C3D0E', accent: '#2A9D8F' },
    2: { body: '#C69214', dark: '#6B4212', accent: '#38B2AC' },
    3: { body: '#D4AF37', dark: '#4A3210', accent: '#2A9D8F' },
    4: { body: '#B8860B', dark: '#543912', accent: '#4FD1C5' },
    5: { body: '#D4AF37', dark: '#3F2A10', accent: '#4FD1C5' },
  };
  const palette = trimPalettes[chestId] || trimPalettes[1];

  return (
    <div className={`relative inline-flex items-center justify-center ${dimensions} select-none`}>
      {/* Ambient aura when available or completed */}
      {!isLocked && (
        <div
          className={`absolute inset-1 rounded-full blur-xl transition-opacity duration-300 ${
            isAvailable
              ? 'bg-[#D4AF37]/45 opacity-90'
              : 'bg-[#2A9D8F]/35 opacity-75'
          }`}
          aria-hidden="true"
        />
      )}

      <svg
        viewBox="0 0 100 100"
        className={`relative z-10 w-full h-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.65)] transition-transform duration-300 ${
          isLocked ? 'grayscale opacity-70' : 'hover:scale-105'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`goldGrad-${chestId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCE79C" />
            <stop offset="50%" stopColor={palette.body} />
            <stop offset="100%" stopColor="#8B6508" />
          </linearGradient>
          <linearGradient id={`woodGrad-${chestId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5C3A1B" />
            <stop offset="100%" stopColor="#2B190A" />
          </linearGradient>
          <radialGradient id={`treasureGlow-${chestId}`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFF7CC" stopOpacity="1" />
            <stop offset="60%" stopColor="#F4D675" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="50" cy="88" rx="34" ry="6" fill="rgba(4, 10, 22, 0.55)" />

        {/* Radiant interior glow when completed (lid raised) */}
        {isCompleted && (
          <g>
            <ellipse cx="50" cy="52" rx="30" ry="18" fill={`url(#treasureGlow-${chestId})`} />
            <circle cx="38" cy="46" r="2.2" fill="#FFF7CC" />
            <circle cx="62" cy="45" r="1.8" fill="#4FD1C5" />
            <circle cx="50" cy="42" r="2.6" fill="#F4D675" />
          </g>
        )}

        {/* Chest Base */}
        <path
          d="M18 52 L82 52 L79 82 Q78 86 73 86 L27 86 Q22 86 21 82 Z"
          fill={`url(#woodGrad-${chestId})`}
          stroke={`url(#goldGrad-${chestId})`}
          strokeWidth="3"
        />

        {/* Decorative gold straps on base */}
        <rect x="28" y="52" width="6" height="33" rx="1" fill={`url(#goldGrad-${chestId})`} />
        <rect x="66" y="52" width="6" height="33" rx="1" fill={`url(#goldGrad-${chestId})`} />

        {/* Turquoise gemstones on base */}
        <circle cx="31" cy="75" r="2.2" fill={palette.accent} />
        <circle cx="69" cy="75" r="2.2" fill={palette.accent} />

        {/* Chest Lid (slightly lifted when completed) */}
        <g transform={isCompleted ? 'translate(0, -10) rotate(-6 20 52)' : ''}>
          <path
            d="M16 52 Q16 24 50 24 Q84 24 84 52 Z"
            fill={`url(#woodGrad-${chestId})`}
            stroke={`url(#goldGrad-${chestId})`}
            strokeWidth="3"
          />
          {/* Lid Gold Straps */}
          <path
            d="M28 52 Q28 29 34 27 L34 52 Z"
            fill={`url(#goldGrad-${chestId})`}
          />
          <path
            d="M66 52 L66 27 Q72 29 72 52 Z"
            fill={`url(#goldGrad-${chestId})`}
          />
          {/* Unique Thematic Emblem Crest on Lid */}
          {renderCrest()}
        </g>

        {/* Central Ornate Clasp / Lock */}
        <rect
          x="43"
          y="48"
          width="14"
          height="16"
          rx="4"
          fill={`url(#goldGrad-${chestId})`}
          stroke="#4A3210"
          strokeWidth="1.2"
        />
        {isLocked ? (
          // Padlock keyhole
          <g>
            <circle cx="50" cy="54" r="2.3" fill="#0A1628" />
            <path d="M48.8 55.5 L51.2 55.5 L51.6 60.5 L48.4 60.5 Z" fill="#0A1628" />
          </g>
        ) : isCompleted ? (
          // Glowing turquoise star seal
          <polygon
            points="50,51 51.6,54.4 55.2,54.8 52.4,57.2 53.2,60.8 50,58.8 46.8,60.8 47.6,57.2 44.8,54.8 48.4,54.4"
            fill="#2A9D8F"
          />
        ) : (
          // Glowing golden keyhole
          <g>
            <circle cx="50" cy="54" r="2.2" fill="#FFF7CC" />
            <path d="M49 55.5 L51 55.5 L51.4 60 L48.6 60 Z" fill="#FFF7CC" />
          </g>
        )}

        {/* Sparkling stars on available / completed chests */}
        {isAvailable && (
          <g fill="#F4D675">
            <polygon points="84,18 85.5,22 89.5,23.5 85.5,25 84,29 82.5,25 78.5,23.5 82.5,22" />
            <polygon points="15,24 16,26.5 18.5,27.5 16,28.5 15,31 14,28.5 11.5,27.5 14,26.5" />
          </g>
        )}
      </svg>
    </div>
  );
};
