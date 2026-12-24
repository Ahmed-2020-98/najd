import Link from "next/link";
import type { SectionProps } from "@/lib/content";
import { href, tr } from "@/lib/i18n";
import { alt, darkSrc, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";

export function Hero({ c, locale }: SectionProps<"hero">) {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className={`absolute inset-0 -z-20 ${flip(c.image)}`}>
        <LeadImage theme="dark" src={darkSrc(c.image)} alt={alt(c.image, locale)} fill sizes="100vw" className="object-cover object-[70%_center]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/60 sm:to-ink/10 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="grid-lines absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_right,black,transparent_60%)] rtl:[mask-image:linear-gradient(to_left,black,transparent_60%)]" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-16 pt-32 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            {tr(c.badge, locale)}
          </p>
          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl rtl:leading-[1.2]">
            {tr(c.title, locale)}
            <br />
            <span className="text-gradient">{tr(c.titleAccent, locale)}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{tr(c.body, locale)}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={href("/contact", locale)}
              className="rounded-full bg-cyan px-7 py-3.5 font-semibold text-ink shadow-[0_0_40px_-8px_rgba(41,200,255,0.8)] transition hover:bg-white"
            >
              {tr(c.ctaPrimary, locale)}
            </Link>
            <Link
              href={href("/services", locale)}
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan hover:text-cyan"
            >
              {tr(c.ctaSecondary, locale)}
            </Link>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-ink/60 backdrop-blur-md">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
          {c.stats.map((s, i) => (
            <div key={i} className="flex flex-col-reverse justify-end py-6 pe-4">
              <dt className="mt-1 text-sm leading-snug text-steel">{tr(s.label, locale)}</dt>
              <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{tr(s.value, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
