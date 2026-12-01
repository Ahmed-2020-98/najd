/** Custom line icons for the four core values, drawn in the brand style. */
const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function ValueIcon({ index, className = "h-12 w-12" }: { index: number; className?: string }) {
  const accent = "text-cyan-deep";
  switch (index % 4) {
    case 0: // Safety: shield with check, held by a bracket
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path {...common} d="M24 5 39 11v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11Z" />
          <path {...common} className={accent} d="m17 24 5 5 9-10" />
          <path {...common} d="M5 30v8h8M43 30v8h-8" />
        </svg>
      );
    case 1: // Innovation: diamond core with orbit (from the logo) and spark
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path {...common} d="M24 8 40 24 24 40 8 24Z" />
          <path {...common} className={accent} d="M24 17 31 24 24 31 17 24Z" />
          <path {...common} d="M24 2v4M24 42v4M2 24h4M42 24h4" />
        </svg>
      );
    case 2: // Excellence: precision target / reticle
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle {...common} cx="24" cy="24" r="15" />
          <circle {...common} className={accent} cx="24" cy="24" r="5" />
          <path {...common} d="M24 3v8M24 37v8M3 24h8M37 24h8" />
        </svg>
      );
    default: // Integrity: two interlocking brackets
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path {...common} d="M18 10H8v28h10" />
          <path {...common} d="M30 10h10v28H30" />
          <path {...common} className={accent} d="M16 24h16M24 16v16" />
        </svg>
      );
  }
}
