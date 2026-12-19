import { useState } from 'react';

interface SearchMascotsProps {
  isFocused: boolean;
  isCelebrating: boolean;
}

function PipMascot({ reacted }: { reacted: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full overflow-visible drop-shadow-[0_3px_6px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="pip-body-grad" cx="35%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#525B70" />
          <stop offset="32%" stopColor="#232834" />
          <stop offset="72%" stopColor="#0E1117" />
          <stop offset="100%" stopColor="#040508" />
        </radialGradient>
        <radialGradient id="pip-limb-grad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#414859" />
          <stop offset="100%" stopColor="#090B10" />
        </radialGradient>
        <linearGradient id="pip-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#818CF8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Antenna */}
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="6.5"
        stroke="#272D3B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="6"
        r={reacted ? 4.2 : 3.4}
        fill={reacted ? '#60A5FA' : '#3B82F6'}
        className="transition-all duration-200"
      />
      <circle cx="30.8" cy="4.8" r="1.1" fill="#EFF6FF" opacity="0.9" />

      {/* Stubby arms */}
      <ellipse
        cx="11"
        cy={reacted ? 35 : 39}
        rx="4.6"
        ry="6.6"
        transform={reacted ? 'rotate(-36 11 35)' : 'rotate(24 11 39)'}
        fill="url(#pip-limb-grad)"
        className="transition-all duration-200"
      />
      <ellipse
        cx="53"
        cy={reacted ? 35 : 39}
        rx="4.6"
        ry="6.6"
        transform={reacted ? 'rotate(36 53 35)' : 'rotate(-24 53 39)'}
        fill="url(#pip-limb-grad)"
        className="transition-all duration-200"
      />

      {/* Feet */}
      <ellipse cx="24" cy="54.5" rx="6.2" ry="3.8" fill="#0B0E14" />
      <ellipse cx="40" cy="54.5" rx="6.2" ry="3.8" fill="#0B0E14" />

      {/* Glossy black 3D body */}
      <path
        d="M 12 34 C 12 19 20 13 32 13 C 44 13 52 19 52 34 C 52 47 45 53 32 53 C 19 53 12 47 12 34 Z"
        fill="url(#pip-body-grad)"
        stroke="url(#pip-rim)"
        strokeWidth="1.25"
      />

      {/* Glossy forehead highlight */}
      <ellipse
        cx="25"
        cy="21"
        rx="9.5"
        ry="4.2"
        transform="rotate(-18 25 21)"
        fill="#FFFFFF"
        opacity="0.3"
      />
      <circle cx="42" cy="20" r="1.8" fill="#E0F2FE" opacity="0.32" />

      {/* Eyes */}
      <g className="mascot-eyes">
        {reacted ? (
          <>
            <path
              d="M 20.5 34 Q 24.5 29.5 28.5 34"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M 35.5 34 Q 39.5 29.5 43.5 34"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <ellipse cx="24.5" cy="33" rx="4.3" ry="5.5" fill="#FFFFFF" />
            <circle cx="25.6" cy="31.5" r="1.35" fill="#0F172A" opacity="0.16" />
            <ellipse cx="39.5" cy="33" rx="4.3" ry="5.5" fill="#FFFFFF" />
            <circle cx="40.6" cy="31.5" r="1.35" fill="#0F172A" opacity="0.16" />
          </>
        )}
      </g>

      {/* Friendly smile */}
      <path
        d={reacted ? 'M 26.5 41.5 Q 32 47.5 37.5 41.5' : 'M 28.2 42 Q 32 45.2 35.8 42'}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
}

function BopMascot({ reacted }: { reacted: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full overflow-visible drop-shadow-[0_3px_6px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bop-body-grad" cx="62%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#586178" />
          <stop offset="30%" stopColor="#202530" />
          <stop offset="72%" stopColor="#0D1016" />
          <stop offset="100%" stopColor="#040507" />
        </radialGradient>
        <linearGradient id="bop-rim" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Rounded mini bot ears */}
      <path
        d="M 16 21 L 12 11 C 14.5 9.5 19.5 11.5 22.5 16.5 Z"
        fill="#1B1F2A"
        stroke="url(#bop-rim)"
        strokeWidth="1"
      />
      <path
        d="M 48 21 L 52 11 C 49.5 9.5 44.5 11.5 41.5 16.5 Z"
        fill="#1B1F2A"
        stroke="url(#bop-rim)"
        strokeWidth="1"
      />

      {/* Tiny side arms */}
      <ellipse
        cx="11.5"
        cy={reacted ? 35 : 40}
        rx="4.4"
        ry="5.8"
        transform={reacted ? 'rotate(-32 11.5 35)' : 'rotate(18 11.5 40)'}
        fill="#10131A"
        className="transition-all duration-200"
      />
      <ellipse
        cx="52.5"
        cy={reacted ? 35 : 40}
        rx="4.4"
        ry="5.8"
        transform={reacted ? 'rotate(32 52.5 35)' : 'rotate(-18 52.5 40)'}
        fill="#10131A"
        className="transition-all duration-200"
      />

      {/* Feet */}
      <ellipse cx="25" cy="54" rx="5.8" ry="3.5" fill="#0A0C12" />
      <ellipse cx="39" cy="54" rx="5.8" ry="3.5" fill="#0A0C12" />

      {/* Glossy rounded-square 3D shell */}
      <rect
        x="13"
        y="15"
        width="38"
        height="37"
        rx="16"
        fill="url(#bop-body-grad)"
        stroke="url(#bop-rim)"
        strokeWidth="1.25"
      />

      {/* Glossy reflections */}
      <ellipse
        cx="41"
        cy="22"
        rx="8.5"
        ry="3.8"
        transform="rotate(20 41 22)"
        fill="#FFFFFF"
        opacity="0.28"
      />
      <circle cx="21" cy="22.5" r="2.2" fill="#E0E7FF" opacity="0.26" />

      {/* Eyes */}
      <g className="mascot-eyes mascot-eyes-delay-1">
        {reacted ? (
          <>
            <circle cx="24.5" cy="33" r="4.6" fill="#FFFFFF" />
            <circle cx="39.5" cy="33" r="4.6" fill="#FFFFFF" />
            <circle cx="25.5" cy="32" r="1.4" fill="#3B82F6" opacity="0.35" />
            <circle cx="40.5" cy="32" r="1.4" fill="#3B82F6" opacity="0.35" />
          </>
        ) : (
          <>
            <rect x="20" y="28.5" width="8" height="9.2" rx="4" fill="#FFFFFF" />
            <rect x="36" y="28.5" width="8" height="9.2" rx="4" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Playful smile */}
      <path
        d={reacted ? 'M 26 42.5 Q 32 48.5 38 42.5' : 'M 28.5 42.5 Q 32 45 35.8 41.8'}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PeekMascot({ reacted }: { reacted: boolean }) {
  return (
    <svg
      viewBox="0 0 72 52"
      className="h-full w-full overflow-visible drop-shadow-[0_3px_6px_rgba(15,23,42,0.15)] dark:drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="peek-body-grad" cx="42%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#5B647A" />
          <stop offset="32%" stopColor="#202633" />
          <stop offset="76%" stopColor="#0D1017" />
          <stop offset="100%" stopColor="#040508" />
        </radialGradient>
        <linearGradient id="peek-rim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#C7D2FE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Tiny twin nubs */}
      <circle cx="24" cy="10" r="4" fill="#1E2330" stroke="#93C5FD" strokeWidth="0.9" strokeOpacity="0.6" />
      <circle cx="48" cy="10" r="4" fill="#1E2330" stroke="#93C5FD" strokeWidth="0.9" strokeOpacity="0.6" />

      {/* Wide glossy dome */}
      <path
        d="M 12 48 C 12 24 20 10 36 10 C 52 10 60 24 60 48 Z"
        fill="url(#peek-body-grad)"
        stroke="url(#peek-rim)"
        strokeWidth="1.25"
      />

      {/* Specular shine */}
      <ellipse
        cx="28"
        cy="19"
        rx="10"
        ry="3.6"
        transform="rotate(-14 28 19)"
        fill="#FFFFFF"
        opacity="0.32"
      />

      {/* Expressive eyes */}
      <g className="mascot-eyes mascot-eyes-delay-2">
        {reacted ? (
          <>
            <path
              d="M 22 30 Q 26.5 25 31 30"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <path
              d="M 41 30 Q 45.5 25 50 30"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <ellipse cx="26.5" cy="29.5" rx="4.4" ry="5.1" fill="#FFFFFF" />
            <ellipse cx="45.5" cy="29.5" rx="4.4" ry="5.1" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Cute grin */}
      <path
        d={reacted ? 'M 30 37 Q 36 42.5 42 37' : 'M 31.5 37.5 Q 36 40.5 40.5 37.5'}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.05"
        strokeLinecap="round"
      />

      {/* Tiny peeking paws gripping the search bar rim */}
      <ellipse cx="18" cy="46" rx="5.2" ry="3.6" fill="#171B25" stroke="url(#peek-rim)" strokeWidth="0.9" />
      <ellipse cx="54" cy="46" rx="5.2" ry="3.6" fill="#171B25" stroke="url(#peek-rim)" strokeWidth="0.9" />
    </svg>
  );
}

export function SearchMascots({ isFocused, isCelebrating }: SearchMascotsProps) {
  const [hovered, setHovered] = useState<'left' | 'right' | 'top' | null>(null);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-full z-0 h-14 sm:h-15 overflow-x-clip select-none"
    >
      {/* Mascot 1: Left side patrol */}
      <div
        className={`absolute bottom-0 left-1 sm:left-2.5 transition-transform duration-300 ease-out ${
          isFocused ? '-translate-x-2 opacity-75' : 'translate-x-0 opacity-95'
        }`}
      >
        <div className="mascot-patrol-left">
          <div
            onMouseEnter={() => setHovered('left')}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setHovered((h) => (h === 'left' ? null : 'left'))}
            className="pointer-events-auto relative h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 cursor-pointer"
          >
            <div
              className={`h-full w-full transition-transform duration-200 ${
                hovered === 'left' ? '-translate-y-1 scale-110 rotate-[-5deg]' : ''
              } ${isCelebrating ? 'mascot-celebrate' : 'mascot-bob-left'}`}
            >
              <PipMascot reacted={hovered === 'left' || isCelebrating} />
            </div>
            <div className="mascot-shadow mx-auto -mt-1 h-1 w-5 rounded-full bg-slate-900/25 dark:bg-black/45" />
          </div>
        </div>
      </div>

      {/* Mascot 3: Top-center occasional peeker */}
      <div
        className={`absolute bottom-[-5px] left-1/2 -translate-x-1/2 transition-transform duration-300 ease-out ${
          isFocused ? 'translate-y-2 opacity-60' : 'translate-y-0 opacity-95'
        }`}
      >
        <div className="mascot-peek-center">
          <div
            onMouseEnter={() => setHovered('top')}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setHovered((h) => (h === 'top' ? null : 'top'))}
            className="pointer-events-auto h-7 w-10 sm:h-8 sm:w-11 md:h-9 md:w-12 cursor-pointer"
          >
            <div
              className={`h-full w-full transition-transform duration-200 ${
                hovered === 'top' ? '-translate-y-1 scale-105' : ''
              } ${isCelebrating ? 'mascot-celebrate' : 'mascot-float-top'}`}
            >
              <PeekMascot reacted={hovered === 'top' || isCelebrating} />
            </div>
          </div>
        </div>
      </div>

      {/* Mascot 2: Right side patrol */}
      <div
        className={`absolute bottom-0 right-1 sm:right-2.5 transition-transform duration-300 ease-out ${
          isFocused ? 'translate-x-2 opacity-75' : 'translate-x-0 opacity-95'
        }`}
      >
        <div className="mascot-patrol-right">
          <div
            onMouseEnter={() => setHovered('right')}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setHovered((h) => (h === 'right' ? null : 'right'))}
            className="pointer-events-auto relative h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 cursor-pointer"
          >
            <div
              className={`h-full w-full transition-transform duration-200 ${
                hovered === 'right' ? '-translate-y-1 scale-110 rotate-[5deg]' : ''
              } ${isCelebrating ? 'mascot-celebrate' : 'mascot-bob-right'}`}
            >
              <BopMascot reacted={hovered === 'right' || isCelebrating} />
            </div>
            <div className="mascot-shadow mx-auto -mt-1 h-1 w-5 rounded-full bg-slate-900/25 dark:bg-black/45" />
          </div>
        </div>
      </div>
    </div>
  );
}
