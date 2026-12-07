export function ProjectVisual({ project, className = '' }) {
  const { themeVariant, accentColor, number, title } = project;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#101012] border border-white/12 select-none ${className}`}
    >
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      {/* Top archival bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">
        <span>ARCHIVE // {number}</span>
        <span style={{ color: accentColor }}>{project.year}</span>
      </div>

      {/* Theme-specific bespoke editorial illustration */}
      <div className="relative z-10 w-full h-[calc(100%-40px)] flex items-center justify-center p-5">
        {themeVariant === 'crimson-archive' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            <rect x="20" y="18" width="280" height="164" rx="8" fill="#16161A" stroke="rgba(255,255,255,0.14)" />
            <circle cx="95" cy="100" r="46" fill="none" stroke={accentColor} strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="95" cy="100" r="28" fill="rgba(225,29,72,0.15)" stroke={accentColor} strokeWidth="1.5" />
            <path d="M95 82 V118 M77 100 H113" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="165" y="42" width="112" height="22" rx="4" fill="rgba(255,255,255,0.06)" />
            <rect x="165" y="76" width="84" height="10" rx="3" fill="rgba(255,255,255,0.22)" />
            <rect x="165" y="96" width="102" height="10" rx="3" fill="rgba(255,255,255,0.12)" />
            <path
              d="M165 142 L185 142 L195 124 L208 156 L220 132 L232 142 L276 142"
              fill="none"
              stroke={accentColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {themeVariant === 'cobalt-atlas' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            <path d="M24 150 Q90 40 160 110 T296 55" fill="none" stroke={accentColor} strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="48" cy="128" r="7" fill={accentColor} />
            <circle cx="160" cy="110" r="9" fill="#080808" stroke="#fff" strokeWidth="2" />
            <circle cx="272" cy="64" r="7" fill={accentColor} />
            <rect x="30" y="24" width="110" height="46" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
            <line x1="44" y1="42" x2="112" y2="42" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
            <line x1="44" y1="54" x2="90" y2="54" stroke={accentColor} strokeWidth="2" />
            <rect x="188" y="128" width="104" height="48" rx="6" fill="rgba(59,130,246,0.14)" stroke={accentColor} strokeOpacity="0.5" />
            <line x1="202" y1="146" x2="270" y2="146" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
            <line x1="202" y1="158" x2="246" y2="158" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
          </svg>
        )}

        {themeVariant === 'atmospheric-grid' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            <circle cx="160" cy="86" r="42" fill="rgba(14,165,233,0.16)" stroke={accentColor} strokeWidth="1.5" />
            <circle cx="160" cy="86" r="24" fill="rgba(255,255,255,0.08)" />
            <path d="M40 144 Q100 120 160 144 T280 144" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            <path d="M40 162 Q100 138 160 162 T280 162" fill="none" stroke={accentColor} strokeWidth="1.5" />
            <line x1="160" y1="24" x2="160" y2="36" stroke="#fff" strokeOpacity="0.4" />
            <line x1="160" y1="136" x2="160" y2="148" stroke="#fff" strokeOpacity="0.4" />
            <line x1="98" y1="86" x2="110" y2="86" stroke="#fff" strokeOpacity="0.4" />
            <line x1="210" y1="86" x2="222" y2="86" stroke="#fff" strokeOpacity="0.4" />
          </svg>
        )}

        {themeVariant === 'telemetry-spec' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            {[42, 74, 106, 138, 170, 202, 234, 266].map((x, idx) => {
              const heights = [58, 92, 70, 118, 84, 132, 98, 64];
              const h = heights[idx];
              return (
                <rect
                  key={x}
                  x={x}
                  y={166 - h}
                  width="18"
                  height={h}
                  rx="3"
                  fill={idx === 5 ? accentColor : 'rgba(255,255,255,0.14)'}
                />
              );
            })}
            <path
              d="M48 122 L82 88 L114 104 L146 58 L178 82 L210 42 L242 74 L274 106"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
            />
            <circle cx="210" cy="42" r="5" fill={accentColor} stroke="#fff" strokeWidth="1.5" />
          </svg>
        )}

        {themeVariant === 'sonic-monolith' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            <circle cx="110" cy="100" r="56" fill="#141416" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <circle cx="110" cy="100" r="36" fill="none" stroke="rgba(255,255,255,0.1)" />
            <circle cx="110" cy="100" r="14" fill={accentColor} />
            {[0, 1, 2, 3, 4, 5, 6].map((bar) => {
              const bh = [32, 68, 48, 88, 56, 74, 38][bar];
              return (
                <rect
                  key={bar}
                  x={192 + bar * 14}
                  y={100 - bh / 2}
                  width="7"
                  height={bh}
                  rx="3.5"
                  fill={bar === 3 ? accentColor : 'rgba(255,255,255,0.28)'}
                />
              );
            })}
          </svg>
        )}

        {themeVariant === 'amber-dossier' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            <circle cx="160" cy="100" r="64" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
            <circle cx="160" cy="100" r="42" fill="rgba(245,158,11,0.14)" stroke={accentColor} strokeWidth="1.5" />
            <circle cx="160" cy="58" r="8" fill="#fff" />
            <circle cx="118" cy="128" r="8" fill={accentColor} />
            <circle cx="202" cy="128" r="8" fill={accentColor} />
            <line x1="160" y1="66" x2="124" y2="122" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            <line x1="160" y1="66" x2="196" y2="122" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            <line x1="126" y1="128" x2="194" y2="128" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          </svg>
        )}

        {themeVariant === 'lavender-index' && (
          <svg viewBox="0 0 320 200" className="w-full h-full">
            <rect x="44" y="34" width="232" height="32" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
            <rect x="44" y="82" width="232" height="32" rx="6" fill="rgba(196,181,253,0.16)" stroke={accentColor} />
            <rect x="44" y="130" width="232" height="32" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
            <circle cx="66" cy="50" r="5" fill="rgba(255,255,255,0.4)" />
            <circle cx="66" cy="98" r="5" fill={accentColor} />
            <circle cx="66" cy="146" r="5" fill="rgba(255,255,255,0.4)" />
            <line x1="86" y1="50" x2="196" y2="50" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="86" y1="98" x2="232" y2="98" stroke="#fff" strokeOpacity="0.85" strokeWidth="2" />
            <line x1="86" y1="146" x2="172" y2="146" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
          </svg>
        )}
      </div>

      {/* Subtle watermark title */}
      <div className="pointer-events-none absolute bottom-3 right-4 font-serif italic text-lg text-white/18">
        {title}
      </div>
    </div>
  );
}

export function SkillPanelArtwork({ theme, accent, number }) {
  const palettes = {
    'crimson-ink': 'from-[#2A1215] via-[#170E10] to-[#0B0B0D]',
    'amber-studio': 'from-[#2B1B0E] via-[#16100B] to-[#0B0B0D]',
    'emerald-horizon': 'from-[#0D261D] via-[#0B1713] to-[#0B0B0D]',
    'monochrome-sketch': 'from-[#262629] via-[#141416] to-[#0B0B0D]',
    'cyan-blueprint': 'from-[#0E2433] via-[#0B151E] to-[#0B0B0D]',
    'violet-nocturne': 'from-[#1E1633] via-[#120E1D] to-[#0B0B0D]',
    'rose-terminal': 'from-[#2D1221] via-[#170C13] to-[#0B0B0D]',
    'gold-lattice': 'from-[#29200D] via-[#16120B] to-[#0B0B0D]',
    'lavender-editorial': 'from-[#1D1A2F] via-[#11101B] to-[#0B0B0D]',
  };

  const gradient = palettes[theme] || palettes['lavender-editorial'];

  return (
    <div className={`relative w-full h-full bg-gradient-to-b ${gradient} overflow-hidden`}>
      {/* Artistic geometric/editorial composition */}
      <svg
        viewBox="0 0 200 420"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-80"
      >
        <defs>
          <pattern id={`grid-${number}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="200" height="420" fill={`url(#grid-${number})`} />

        {/* Distinct sculptural shapes per chapter */}
        <circle cx="100" cy="120" r="64" fill={accent} fillOpacity="0.14" />
        <circle cx="100" cy="120" r="44" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="1" />
        <path
          d={`M 20 ${190 + (parseInt(number, 10) % 3) * 25} Q 100 ${130 + (parseInt(number, 10) % 4) * 20} 180 ${220}`}
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
        />
        <rect
          x="32"
          y="250"
          width="136"
          height="1"
          fill="rgba(255,255,255,0.2)"
        />
        <text
          x="100"
          y="330"
          textAnchor="middle"
          fill="rgba(255,255,255,0.08)"
          fontSize="84"
          fontFamily="Georgia, serif"
          fontStyle="italic"
        >
          {number}
        </text>
      </svg>
    </div>
  );
}
