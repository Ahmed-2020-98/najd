import { Reveal } from "@/components/reveal";

export function SectionHeading({
  as: Heading = "h2",
  index,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: {
  /** "h1" for the heading that opens a page. */
  as?: "h1" | "h2";
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <Reveal eager={Heading === "h1"} className={`relative max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 font-display text-[7rem] font-bold leading-none tracking-tighter sm:-top-20 sm:text-[9rem] ${
          align === "center" ? "left-1/2 -translate-x-1/2" : "-start-2"
        } ${light ? "text-indigo/[0.07]" : "text-white/[0.04]"}`}
      >
        {index}
      </span>
      <p className={`relative mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-indigo" : "text-cyan"}`}>
        <span className={`h-px w-8 ${light ? "bg-indigo" : "bg-cyan"}`} />
        {eyebrow}
      </p>
      <Heading className={`relative font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${light ? "text-ink" : "text-white"}`}>
        {title}
      </Heading>
      {intro ? (
        <p className={`relative mt-6 text-lg leading-relaxed ${light ? "text-slate-600" : "text-steel"}`}>{intro}</p>
      ) : null}
    </Reveal>
  );
}

/** "Plain part <accent part>" headline used across sections. */
export function Accent({ title, accent }: { title: string; accent?: string }) {
  return (
    <>
      {title} {accent ? <span className="text-gradient">{accent}</span> : null}
    </>
  );
}
