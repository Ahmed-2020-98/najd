import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { SaduPattern } from "@/components/brand";
import { CleaningDiagram } from "@/components/cleaning-diagram";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard, Reticle } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";

/** Second navy accent band: the flagship N-MER robot. */
export function TankCleaning({ c, locale }: SectionProps<"tankCleaning">) {
  return (
    <section id="tank-cleaning" className="relative isolate overflow-hidden bg-ink pb-24 pt-32 sm:pb-32 sm:pt-40">
      <SaduPattern id="sadu-cleaning" color="#6b7cc4" opacity={0.07} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading as="h1" tone="dark" index="07" eyebrow={tr(c.eyebrow, locale)} title={<Accent tone="dark" title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
            <Reveal delay={150} className="mt-10 grid grid-cols-3 border-y border-white/10">
              {c.stats.map((s, i) => (
                <div key={i} className={`py-5 ${i > 0 ? "border-s border-white/10 ps-4" : ""}`}>
                  <p className="font-display text-4xl font-bold text-cyan sm:text-5xl" dir="ltr">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-sm text-steel">{tr(s.label, locale)}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal eager delay={100} className="group relative">
            <Reticle tone="dark" />
            <div className="chamfer chamfer-lg bg-white/15 p-px">
              <div className={`chamfer chamfer-lg overflow-hidden ${flip(c.productImage)}`}>
                <Image src={c.productImage.src} alt={alt(c.productImage, locale)} width={908} height={700} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[2/1] h-auto w-full object-cover object-top" />
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-steel">
              <span className="border border-amber/60 px-1.5 py-0.5 text-[0.65rem] font-bold text-amber">Ex</span>
              {tr(c.certification, locale)}
            </p>
          </Reveal>
        </div>

        <div className="dim-siblings mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.features.map((f, i) => (
            <ChamferCard key={i} delay={i * 80} tone="dark" code={`C-0${i + 1}`}>
              <div className="p-6">
                <h2 className="font-display text-lg font-bold text-white">{tr(f.title, locale)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-steel">{tr(f.body, locale)}</p>
              </div>
            </ChamferCard>
          ))}
        </div>

        <ChamferCard tone="dark" className="mt-12" code={`C-0${c.features.length + 1}`} label={tr(c.diagramTitle, locale)}>
          <div className="p-6 sm:p-10">
            <p className="mb-6 max-w-xl text-sm text-steel">{tr(c.diagramBody, locale)}</p>
            <div role="region" aria-label={tr(c.diagramTitle, locale)} tabIndex={0} className="-mx-2 overflow-x-auto px-2 pb-2">
              <div className="min-w-[640px]">
                <CleaningDiagram locale={locale} />
              </div>
            </div>
          </div>
        </ChamferCard>
      </div>
    </section>
  );
}
