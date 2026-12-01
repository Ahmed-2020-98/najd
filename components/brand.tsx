type MarkProps = { className?: string; mono?: boolean };

/** Najd Robotics diamond mark, redrawn as SVG from the brand logo. */
export function NajdMark({ className, mono }: MarkProps) {
  const frame = mono ? "currentColor" : "#4b5eaa";
  const core = mono ? "currentColor" : "#29c8ff";
  const bracket = "10,35 28,17 34,23";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill={frame}
        fillRule="evenodd"
        d="M50 22 78 50 50 78 22 50Z M50 33 67 50 50 67 33 50Z"
      />
      <path fill={core} d="M50 38 62 50 50 62 38 50Z" />
      <g fill="none" stroke={frame} strokeWidth="7" strokeLinejoin="miter">
        <polyline points={bracket} />
        <polyline points={bracket} transform="matrix(-1 0 0 1 100 0)" />
        <polyline points={bracket} transform="matrix(1 0 0 -1 0 100)" />
        <polyline points={bracket} transform="matrix(-1 0 0 -1 100 100)" />
      </g>
      <g fill={core}>
        <path d="M26 30 31 35 26 40 21 35Z" transform="translate(4 0)" />
        <path d="M26 30 31 35 26 40 21 35Z" transform="matrix(-1 0 0 1 96 0)" />
        <path d="M26 30 31 35 26 40 21 35Z" transform="matrix(1 0 0 -1 4 100)" />
        <path d="M26 30 31 35 26 40 21 35Z" transform="matrix(-1 0 0 -1 96 100)" />
      </g>
    </svg>
  );
}

export function NajdLogo({ className = "", locale = "en", tone = "light" }: { className?: string; locale?: "en" | "ar"; tone?: "light" | "dark" }) {
  const text = tone === "dark" ? "text-white" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <NajdMark className={`h-9 w-9 shrink-0 ${tone === "dark" ? "[&_path:first-child]:fill-[#6b7cc4] [&_g:first-of-type]:stroke-[#6b7cc4]" : ""}`} />
      {locale === "ar" ? (
        <span className={`font-display text-base font-bold leading-tight ${text}`}>
          نجد
          <br />
          للروبوتات
        </span>
      ) : (
        <span className={`font-display text-[0.95rem] font-bold uppercase leading-[0.95] tracking-[0.06em] ${text}`}>
          Najd
          <br />
          Robotics
        </span>
      )}
    </span>
  );
}

/** Sadu-inspired diamond lattice used as a subtle section texture. */
export function SaduPattern({ id, className = "", color = "#4b5eaa", opacity = 0.18 }: { id: string; className?: string; color?: string; opacity?: number }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="1.5">
            <path d="M28 6 50 28 28 50 6 28Z" />
            <path d="M28 16 40 28 28 40 16 28Z" />
          </g>
          <path d="M28 24 32 28 28 32 24 28Z" fill={color} fillOpacity={opacity * 1.6} />
          <path d="M0 0 4 4 0 8 -4 4Z M56 0 60 4 56 8 52 4Z M0 48 4 52 0 56 -4 52Z M56 48 60 52 56 56 52 52Z" fill={color} fillOpacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
