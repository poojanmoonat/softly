export function HeroEmblem() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#A3202F] via-[#B42A3A] to-[#871724] px-6 py-6 select-none">
      {/* Sculpted organic blush & crimson curves */}
      <svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#F9CED5" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#C83E4F" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#871724" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="250" cy="250" r="215" fill="url(#heroGlow)" />
        <path
          d="M-40 390 C 80 290, 175 435, 320 355 C 420 300, 470 365, 540 315 L 540 540 L -40 540 Z"
          fill="#7D1420"
          opacity="0.45"
        />
        <path
          d="M-30 85 C 90 145, 160 28, 300 68 C 400 96, 450 20, 530 58 L 530 -30 L -30 -30 Z"
          fill="#F9CED5"
          opacity="0.14"
        />

        <circle
          cx="250"
          cy="250"
          r="162"
          fill="none"
          stroke="#FCE3E6"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="250"
          r="128"
          fill="none"
          stroke="#FCE3E6"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
      </svg>

      {/* Foreground Emblem: Botanical Droplet Crest + Brand Wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <svg
          viewBox="0 0 120 96"
          className="h-14 w-16 sm:h-16 sm:w-20 lg:h-20 lg:w-24"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="petalLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5F6" />
              <stop offset="55%" stopColor="#FAD5DC" />
              <stop offset="100%" stopColor="#EEB1BC" />
            </linearGradient>
            <linearGradient id="dropletGlass" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
              <stop offset="50%" stopColor="#FCE0E5" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#E69AA8" stopOpacity="0.68" />
            </linearGradient>
          </defs>
          <g transform="translate(60 52)">
            <path
              d="M0 -42 C 22 -26, 32 0, 0 24 C -32 0, -22 -26, 0 -42 Z"
              fill="url(#petalLight)"
              opacity="0.92"
            />
            <path
              d="M-11 -26 C -38 -22, -50 4, -18 24 C -4 12, -3 -8, -11 -26 Z"
              fill="#FCE3E6"
              opacity="0.42"
            />
            <path
              d="M11 -26 C 38 -22, 50 4, 18 24 C 4 12, 3 -8, 11 -26 Z"
              fill="#FCE3E6"
              opacity="0.42"
            />
            <path
              d="M0 -22 C 11 -10, 14 4, 0 15 C -14 4, -11 -10, 0 -22 Z"
              fill="url(#dropletGlass)"
            />
            <ellipse
              cx="-3.2"
              cy="-4"
              rx="2"
              ry="4.8"
              transform="rotate(-18 -3.2 -4)"
              fill="#FFFFFF"
              opacity="0.88"
            />
          </g>
        </svg>

        <span className="mt-2 text-[34px] leading-none font-bold tracking-[-0.04em] text-[#FFF7F8] sm:text-[40px] lg:text-[44px]">
          softly.
        </span>
        <span className="mt-2 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#FADADD]/90">
          Botanical Barrier Care
        </span>
      </div>
    </div>
  );
}
