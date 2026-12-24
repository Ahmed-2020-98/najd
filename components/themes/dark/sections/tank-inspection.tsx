import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { alt, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";
import { RichText } from "@/components/ui/rich-text";

export function TankInspection({ c, locale }: SectionProps<"tankInspection">) {
  return (
    <section id="tank-inspection" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading
            as="h1"
            index="05"
            eyebrow={tr(c.eyebrow, locale)}
            title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
            intro={tr(c.intro, locale)}
          />
          <Reveal eager delay={150} className="relative overflow-hidden rounded-3xl border border-white/10">
            <div className={flip(c.heroImage)}>
              <LeadImage src={c.heroImage.src} alt={alt(c.heroImage, locale)} width={2000} height={1131} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.methods.map((m, i) => (
            <Reveal key={i} delay={(i % 3) * 100} className="group flex gap-5 rounded-3xl border border-white/10 bg-ink-2 p-5 transition hover:border-cyan/40 sm:flex-col">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl sm:aspect-[16/10] sm:h-auto sm:w-full">
                <div className={`absolute inset-0 ${flip(m.image)}`}>
                  <Image src={m.image.src} alt={alt(m.image, locale)} fill sizes="(min-width: 640px) 30vw, 112px" className="object-cover transition duration-1000 group-hover:scale-105" />
                </div>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white sm:text-xl">{tr(m.title, locale)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-steel">{tr(m.body, locale)}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={200} className="relative overflow-hidden rounded-3xl border border-cyan/30 bg-gradient-to-br from-indigo/40 to-ink-2 p-5 sm:col-span-2 lg:col-span-1 rtl:bg-gradient-to-bl">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <div className={`absolute inset-0 ${flip(c.reports.image)}`}>
                <Image src={c.reports.image.src} alt={alt(c.reports.image, locale)} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
            </div>
            <h2 className="mt-5 font-display text-xl font-bold text-white">{tr(c.reports.title, locale)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              <RichText text={tr(c.reports.body, locale)} />
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
