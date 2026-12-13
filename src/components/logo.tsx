export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Logo Concurso TI Piauí"
    >
      <defs>
        <linearGradient id="logo-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#233b9b" />
          <stop offset="100%" stopColor="#0f1d3a" />
        </linearGradient>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d99a" />
          <stop offset="100%" stopColor="#d8b46a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#logo-navy)" />
      <path
        d="M18 23.5 32 17l14 6.5L32 30z"
        fill="url(#logo-gold)"
      />
      <path
        d="M23 28.5v7.8c0 3.2 4 5.7 9 5.7s9-2.5 9-5.7v-7.8l-9 4.1z"
        fill="#fff"
        opacity=".95"
      />
      <path
        d="M46.5 25v10"
        stroke="#f3d99a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="46.5" cy="37.5" r="2.2" fill="#f3d99a" />
      <path
        d="M20 43h10M20 48h16"
        stroke="#9daeff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />
      <circle cx="48" cy="46" r="2" fill="#4f67e8" />
      <circle cx="56" cy="46" r="2" fill="#7587f7" opacity=".7" />
      <path d="M50 46h4" stroke="#7587f7" strokeWidth="1.4" opacity=".7" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-extrabold tracking-tight text-ink sm:text-base">
          Concurso TI <span className="text-brand">PI</span>
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          COPESE • Técnico em Informática
        </span>
      </span>
    </span>
  );
}
