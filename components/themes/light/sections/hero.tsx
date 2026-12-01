import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { href, tr } from "@/lib/i18n";
import { SaduPattern } from "@/components/brand";
import { PrimaryButton, TextLink } from "@/components/ui/buttons";
import { Reticle } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";

/** Navy accent band: headline on one side, the illustration in a chamfered frame on the other. */
export function Hero({ c, locale }: SectionProps<"hero">) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink pt-18">
      <SaduPattern id="sadu-hero" color="#6b7cc4" opacity={0.08} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-14 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:pb-20 lg:pt-20">
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-steel">
            <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 text-cyan" aria-hidden="true">
              <path d="M5 0 10 5 5 10 0 5Z" fill="currentColor" />
            </svg>
            {tr(c.badge, locale)}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl rtl:leading-[1.25]">
            {tr(c.title, locale)}
            <br />
            <span className="text-cyan">{tr(c.titleAccent, locale)}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-steel">{tr(c.body, locale)}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <PrimaryButton href={href("/contact", locale)} tone="dark">
              {tr(c.ctaPrimary, locale)}
            </PrimaryButton>
            <TextLink href={href("/services", locale)} tone="dark">
              {tr(c.ctaSecondary, locale)}
            </TextLink>
          </div>
        </div>
        <div className="group relative">
          <Reticle tone="dark" />
          <div className="chamfer chamfer-lg bg-white/15 p-px">
            <div className={`chamfer chamfer-lg relative aspect-[3/2] overflow-hidden bg-white`}>
              <div className={`absolute inset-0 ${flip(c.image)}`}>
                <Image src={c.image.src} alt={alt(c.image, locale)} fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <dl className="relative mx-auto grid max-w-7xl grid-cols-2 border-t border-white/10 px-5 sm:px-8 lg:grid-cols-4">
        {c.stats.map((s, i) => (
          <div key={i} className={`flex flex-col-reverse gap-1 py-7 pe-4 ${i > 0 ? "lg:border-s lg:border-white/10 lg:ps-6" : ""}`}>
            <dt className="text-sm leading-snug text-steel">{tr(s.label, locale)}</dt>
            <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
              <span className="me-2 align-middle text-xs font-semibold text-cyan tabular">0{i + 1}</span>
              {tr(s.value, locale)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
