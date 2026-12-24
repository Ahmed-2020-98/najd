import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { CleaningDiagram } from "@/components/cleaning-diagram";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/themes/dark/section-heading";
import { alt, flip } from "@/components/ui/cms-image";

export function TankCleaning({ c, locale }: SectionProps<"tankCleaning">) {
  return (
    <section id="tank-cleaning" className="relative isolate overflow-hidden bg-ink py-28 sm:py-36">
      <div className={`absolute inset-0 -z-20 ${flip(c.background)}`}>
        <Image src={c.background.src} alt="" fill sizes="100vw" className="object-cover opacity-60" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              as="h1"
              index="07"
              eyebrow={tr(c.eyebrow, locale)}
              title={
                <>
                  {tr(c.title, locale)}{" "}
                  <span className="bg-gradient-to-r from-amber to-cyan bg-clip-text text-transparent rtl:bg-gradient-to-l">{tr(c.titleAccent, locale)}</span>
                </>
              }
              intro={tr(c.intro, locale)}
            />
            <Reveal delay={150} className="mt-10 grid grid-cols-3 gap-4">
              {c.stats.map((s, i) => (
                <div key={i} className="glass rounded-2xl p-5">
                  <p className="font-display text-4xl font-bold text-cyan sm:text-5xl" dir="ltr">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-sm text-steel">{tr(s.label, locale)}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal eager delay={100} className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-amber/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-amber/30">
              <div className={flip(c.productImage)}>
                <Image
                  src={c.productImage.src}
                  alt={alt(c.productImage, locale)}
                  width={908}
                  height={700}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[2/1] h-auto w-full object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
              <span className="rounded border border-amber/50 px-1.5 py-0.5 text-[0.65rem] font-bold text-amber">Ex</span>
              {tr(c.certification, locale)}
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.features.map((f, i) => (
            <Reveal key={i} delay={i * 90} className="glass rounded-3xl p-7">
              <span className="font-display text-sm font-bold text-amber">0{i + 1}</span>
              <h2 className="mt-3 font-display text-lg font-bold text-white">{tr(f.title, locale)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-steel">{tr(f.body, locale)}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass mt-16 rounded-3xl p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-white">{tr(c.diagramTitle, locale)}</h2>
            <p className="max-w-md text-sm text-steel">{tr(c.diagramBody, locale)}</p>
          </div>
          <div role="region" aria-label={tr(c.diagramTitle, locale)} tabIndex={0} className="-mx-2 overflow-x-auto px-2 pb-2">
            <div className="min-w-[640px]">
              <CleaningDiagram locale={locale} idPrefix="d-cd" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
