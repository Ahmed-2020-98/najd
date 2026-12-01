import Link from "next/link";
import { Arrow } from "./arrow";

/** Primary action: chamfered indigo button. */
export function PrimaryButton({ href, children, tone = "light" }: { href: string; children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={`btn-sheen chamfer chamfer-sm group inline-flex items-center gap-3 px-6 py-3.5 font-semibold transition ${
        tone === "dark" ? "bg-cyan text-ink hover:bg-white" : "bg-indigo text-white hover:bg-indigo-deep"
      }`}
    >
      {children}
      <Arrow className="h-4 w-4" />
    </Link>
  );
}

/** Secondary action: underlined text link with an arrow. */
export function TextLink({ href, children, tone = "light" }: { href: string; children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={`link-draw group inline-flex items-center gap-2 border-b-2 pb-1 font-semibold transition ${
        tone === "dark" ? "border-white/30 text-white hover:border-cyan" : "border-indigo/20 text-ink hover:text-indigo"
      }`}
    >
      {children}
      <Arrow className="h-4 w-4" />
    </Link>
  );
}
