/** Forward arrow that points the reading direction (mirrors in Arabic). */
export function Arrow({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0 transition rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
