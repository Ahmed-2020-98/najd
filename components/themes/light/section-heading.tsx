import { Reveal } from "@/components/reveal";

/**
 * Section title with a coded eyebrow ("01 — Vision & Mission"), like a technical manual.
 */
export function SectionHeading({
  as: Heading = "h2",
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
}: {
  /** "h1" for the heading that opens a page. */
  as?: "h1" | "h2";
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Reveal eager={Heading === "h1"} className={`relative max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${align === "center" ? "justify-center" : ""}`}>
        <span className={`tabular ${dark ? "text-cyan" : "text-indigo"}`}>{index}</span>
        <span className={`h-px w-8 ${dark ? "bg-white/30" : "bg-indigo/40"}`} />
        <span className={dark ? "text-steel" : "text-muted"}>{eyebrow}</span>
      </p>
      <Heading className={`font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl rtl:leading-[1.3] ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </Heading>
      {intro ? <p className={`mt-6 text-lg leading-relaxed ${dark ? "text-steel" : "text-muted"}`}>{intro}</p> : null}
    </Reveal>
  );
}

/** "Plain part + accent part" headline used across sections. */
export function Accent({ title, accent, tone = "light" }: { title: string; accent?: string; tone?: "light" | "dark" }) {
  return (
    <>
      {title} {accent ? <span className={tone === "dark" ? "text-cyan" : "text-indigo"}>{accent}</span> : null}
    </>
  );
}
