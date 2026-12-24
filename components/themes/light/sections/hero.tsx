import type { SectionProps } from "@/lib/content";
import { href, tr } from "@/lib/i18n";
import { PrimaryButton, TextLink } from "@/components/ui/buttons";
import { alt, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";

/**
 * Light hero: engineering grid paper, oversized headline, and the illustration
 * framed like a datasheet plate with the logo diamond behind it.
 */
export function Hero({ c, locale }: SectionProps<"hero">) {
  return (
    <section id="top" className="blueprint relative isolate overflow-hidden border-b border-line pt-18">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <div>
          <p className="rise mb-7 inline-flex items-center gap-3 border border-line bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-deep" style={{ "--d": "0ms" } as React.CSSProperties}>
            <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 text-cyan-deep" aria-hidden="true">
              <path d="M5 0 10 5 5 10 0 5Z" fill="currentColor" />
            </svg>
            {tr(c.badge, locale)}
          </p>
          <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-7xl rtl:leading-[1.25]">
            <span className="rise block" style={{ "--d": "90ms" } as React.CSSProperties}>
              {tr(c.title, locale)}
            </span>
            <span className="rise block text-indigo" style={{ "--d": "180ms" } as React.CSSProperties}>
              {tr(c.titleAccent, locale)}
            </span>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted" style={{ "--d": "280ms" } as React.CSSProperties}>
            {tr(c.body, locale)}
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-6" style={{ "--d": "380ms" } as React.CSSProperties}>
            <PrimaryButton href={href("/contact", locale)}>{tr(c.ctaPrimary, locale)}</PrimaryButton>
            <TextLink href={href("/services", locale)}>{tr(c.ctaSecondary, locale)}</TextLink>
          </div>
        </div>

        <div className="draw-in relative mx-auto w-full max-w-2xl" style={{ "--d": "200ms" } as React.CSSProperties}>
          <div className="relative ms-3 mt-3">
            {/* Indigo plate offset behind the illustration, like a mounted datasheet. */}
            <div className="chamfer chamfer-lg absolute inset-0 -translate-x-3 -translate-y-3 bg-indigo rtl:translate-x-3" aria-hidden="true" />
            <div className="chamfer chamfer-lg relative bg-ink p-px">
              <div className="chamfer chamfer-lg relative aspect-[3/2] overflow-hidden bg-white">
                <div className={`absolute inset-0 ${flip(c.image)}`}>
                  <LeadImage theme="light" src={c.image.src} alt={alt(c.image, locale)} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </div>
            </div>
            {/* Spec tag pinned to the plate, like an equipment label. */}
            <div className="absolute -bottom-5 start-6 flex items-center gap-3 border border-line bg-white px-4 py-2.5 shadow-[6px_6px_0_rgb(75_94_170/0.15)] rtl:shadow-[-6px_6px_0_rgb(75_94_170/0.15)]">
              <span className="tabular text-xs font-semibold text-indigo">{tr(c.stats[0]?.value ?? { en: "" }, locale)}</span>
              <span className="h-4 w-px bg-line" />
              <span className="text-xs font-medium text-ink">{tr(c.stats[0]?.label ?? { en: "" }, locale)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-line bg-white/80">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {c.stats.map((s, i) => (
            <div
              key={i}
              className={`group relative flex flex-col gap-1.5 py-7 pe-4 transition-colors duration-300 hover:bg-white ${i % 2 === 1 ? "border-s border-line ps-5" : ""} ${i > 0 ? "lg:border-s lg:border-line lg:ps-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-indigo transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" aria-hidden="true" />
              <dt className="order-2 text-sm leading-snug text-muted">{tr(s.label, locale)}</dt>
              <dd className="order-1 flex items-baseline gap-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                <span className="tabular text-xs font-semibold text-cyan-deep transition-colors group-hover:text-indigo">0{i + 1}</span>
                {tr(s.value, locale)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
