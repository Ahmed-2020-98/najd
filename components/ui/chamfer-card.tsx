import { Reveal } from "../reveal";

/**
 * Brand card: chamfered corners (from the logo's diamond brackets), a 1px line
 * border, a datasheet header with a code, and inspection "reticle" brackets
 * that lock onto the card on hover.
 */
export function ChamferCard({
  children,
  code,
  label,
  tone = "light",
  delay = 0,
  className = "",
  bodyClassName = "",
  as,
}: {
  children: React.ReactNode;
  code?: string;
  label?: string;
  tone?: "light" | "paper" | "dark";
  delay?: number;
  className?: string;
  bodyClassName?: string;
  as?: React.ElementType;
}) {
  const border = tone === "dark" ? "bg-white/12" : "bg-line";
  const fill = tone === "dark" ? "bg-ink-2" : tone === "paper" ? "bg-paper" : "bg-white";
  return (
    <Reveal as={as} delay={delay} className={`lift group relative ${className}`}>
      <Reticle tone={tone} />
      <div className={`chamfer h-full p-px ${border}`}>
        <div className={`chamfer flex h-full flex-col ${fill} ${bodyClassName}`}>
          {code ? <DataHead code={code} label={label} tone={tone} /> : null}
          {children}
        </div>
      </div>
    </Reveal>
  );
}

export function DataHead({ code, label, tone = "light" }: { code: string; label?: string; tone?: "light" | "paper" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className={`flex items-center justify-between gap-3 border-b px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${dark ? "border-white/10 text-steel" : "border-line text-muted"}`}>
      <span className={`tabular shrink-0 whitespace-nowrap transition-colors duration-300 ${dark ? "text-cyan" : "text-indigo group-hover:text-cyan-deep"}`}>{code}</span>
      {label ? <span className="min-w-0 truncate">{label}</span> : <DiamondDot dark={dark} />}
    </div>
  );
}

function DiamondDot({ dark }: { dark: boolean }) {
  return (
    <svg viewBox="0 0 10 10" className={`h-2.5 w-2.5 ${dark ? "text-cyan" : "text-cyan-deep"}`} aria-hidden="true">
      <path d="M5 0 10 5 5 10 0 5Z" fill="currentColor" />
    </svg>
  );
}

/** Two L-brackets on the uncut corners, like a camera locking onto a target. */
export function Reticle({ tone = "light" }: { tone?: "light" | "paper" | "dark" }) {
  const color = tone === "dark" ? "text-cyan" : "text-indigo";
  const base = `pointer-events-none absolute z-10 h-4 w-4 opacity-0 transition duration-300 group-hover:opacity-100 ${color}`;
  return (
    <>
      <svg viewBox="0 0 16 16" aria-hidden="true" className={`${base} -end-2 -top-2 translate-x-1 -translate-y-1 rtl:-translate-x-1 rtl:-scale-x-100 group-hover:translate-x-0 group-hover:translate-y-0`}>
        <path d="M2 2h12v12" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <svg viewBox="0 0 16 16" aria-hidden="true" className={`${base} -bottom-2 -start-2 -translate-x-1 translate-y-1 rtl:translate-x-1 rtl:-scale-x-100 group-hover:translate-x-0 group-hover:translate-y-0`}>
        <path d="M14 14H2V2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </>
  );
}

/** Image frame with the same chamfered outline, for photos and illustrations. */
export function ChamferFrame({ children, className = "", size = "" }: { children: React.ReactNode; className?: string; size?: "" | "chamfer-sm" | "chamfer-lg" }) {
  return (
    <div className={`chamfer ${size} bg-line p-px ${className}`}>
      <div className={`chamfer ${size} relative h-full overflow-hidden bg-paper`}>{children}</div>
    </div>
  );
}

/** Thin strip of the Najdi Sadu diamond pattern used as a section divider. */
export function SaduStrip({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`h-3 w-full ${className}`} style={{
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='12'%3E%3Cpath d='M6 1 11 6 6 11 1 6Z' fill='none' stroke='%234b5eaa' stroke-width='1.2'/%3E%3Cpath d='M18 4 20 6 18 8 16 6Z' fill='%2329c8ff'/%3E%3C/svg%3E\")",
      backgroundSize: "24px 12px",
    }} />
  );
}
