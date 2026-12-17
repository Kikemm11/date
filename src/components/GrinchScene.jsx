function GrinchScene() {
  return (
    <svg
      viewBox="0 0 340 230"
      className="mx-auto h-auto w-full max-w-[13rem] sm:max-w-[16rem]"
      role="img"
      aria-label="El Grinch sosteniendo un Happy Meal junto a un arbol de Navidad"
    >
      <defs>
        <radialGradient id="scene-glow" cx="52%" cy="55%" r="62%">
          <stop offset="0%" stopColor="#3f9b6d" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#3f9b6d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6ac493" />
          <stop offset="100%" stopColor="#2f8b5d" />
        </linearGradient>
        <linearGradient id="hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ea5a5a" />
          <stop offset="100%" stopColor="#b51f2c" />
        </linearGradient>
      </defs>

      <ellipse cx="170" cy="125" rx="162" ry="110" fill="url(#scene-glow)" />

      <g fill="#ffffff" opacity="0.75">
        <circle cx="28" cy="26" r="2.5" />
        <circle cx="96" cy="18" r="1.8" />
        <circle cx="176" cy="26" r="2.2" />
        <circle cx="252" cy="20" r="1.6" />
        <circle cx="314" cy="40" r="2.4" />
        <circle cx="18" cy="150" r="1.8" />
        <circle cx="318" cy="170" r="2" />
      </g>

      <g transform="translate(34 50)">
        <rect x="28" y="150" width="14" height="24" rx="2" fill="#7a4a2b" />
        <path d="M35 0 L12 60 H58 Z" fill="#0e6b45" />
        <path d="M35 26 L6 100 H64 Z" fill="#128650" />
        <path d="M35 58 L0 138 H70 Z" fill="#0f7549" />
        <path
          d="M35 0 l3.2 7 7.6 0.8 -5.6 5.1 1.6 7.4 -6.8-3.8 -6.8 3.8 1.6-7.4 -5.6-5.1 7.6-0.8 z"
          fill="#f3c85a"
        />
        <circle cx="23" cy="66" r="3" fill="#e34b4b" />
        <circle cx="48" cy="90" r="3" fill="#f3c85a" />
        <circle cx="21" cy="114" r="3" fill="#e34b4b" />
        <circle cx="53" cy="126" r="3" fill="#f3c85a" />
      </g>

      <g transform="translate(132 26)">
        <path d="M14 172 C14 138 38 124 74 124 C110 124 134 140 134 172 Z" fill="url(#fur)" />
        <path
          d="M38 138 C24 146 22 164 34 172"
          stroke="#3f9b6d"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M74 14 C112 14 132 40 130 72 C128 104 106 124 74 124 C42 124 20 104 18 72 C16 40 36 14 74 14 Z"
          fill="url(#fur)"
        />
        <path d="M22 62 C4 52 4 84 24 82 Z" fill="#4ba774" />
        <path d="M126 62 C144 52 144 84 124 82 Z" fill="#4ba774" />

        <ellipse cx="47" cy="86" rx="11" ry="7" fill="#e58f8f" opacity="0.5" />
        <ellipse cx="101" cy="86" rx="11" ry="7" fill="#e58f8f" opacity="0.5" />

        <ellipse cx="54" cy="64" rx="11" ry="10" fill="#fffaf0" />
        <ellipse cx="94" cy="64" rx="11" ry="10" fill="#fffaf0" />
        <circle cx="57" cy="66" r="5" fill="#1b3328" />
        <circle cx="97" cy="66" r="5" fill="#1b3328" />
        <path d="M42 59 Q54 50 66 59 L66 66 Q54 60 42 66 Z" fill="#5db486" />
        <path d="M82 59 Q94 50 106 59 L106 66 Q94 60 82 66 Z" fill="#5db486" />

        <path d="M40 47 Q54 39 68 47" stroke="#276b49" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M80 47 Q94 39 108 47" stroke="#276b49" strokeWidth="7" strokeLinecap="round" fill="none" />

        <path d="M50 92 Q74 109 98 90" stroke="#1f5b3e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M57 97 Q74 105 91 95" stroke="#fff6e5" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        <path d="M34 30 Q40 -8 76 -4 Q108 0 116 32 Q76 20 34 30 Z" fill="url(#hat)" />
        <rect x="28" y="24" width="94" height="16" rx="8" fill="#fffaf0" />
        <circle cx="120" cy="14" r="11" fill="#fffaf0" />

        <g transform="translate(48 126)">
          <path d="M6 12 L58 12 L52 54 L12 54 Z" fill="#d63636" />
          <path d="M6 12 L58 12 L55 22 L9 22 Z" fill="#b52626" />
          <path d="M22 44 Q22 28 28 28 Q34 28 34 44" stroke="#f3c85a" strokeWidth="4" fill="none" />
          <path d="M34 44 Q34 28 40 28 Q46 28 46 44" stroke="#f3c85a" strokeWidth="4" fill="none" />
          <rect x="20" y="43" width="28" height="3" rx="1.5" fill="#f3c85a" />
        </g>
      </g>
    </svg>
  );
}

export default GrinchScene;
