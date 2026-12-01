import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard, ChamferFrame } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";
import { RichText } from "@/components/ui/rich-text";

export function TankInspection({ c, locale }: SectionProps<"tankInspection">) {
  return (
    <section id="tank-inspection" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading index="05" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
          <Reveal delay={150}>
            <ChamferFrame size="chamfer-lg" className="aspect-[16/9]">
              <div className={`absolute inset-0 ${flip(c.heroImage)}`}>
                <Image src={c.heroImage.src} alt={alt(c.heroImage, locale)} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </ChamferFrame>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.methods.map((m, i) => (
            <ChamferCard key={i} delay={(i % 3) * 90} code={`T-0${i + 1}`}>
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">
                <div className={`absolute inset-0 ${flip(m.image)}`}>
                  <Image src={m.image.src} alt={alt(m.image, locale)} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-ink">{tr(m.title, locale)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tr(m.body, locale)}</p>
              </div>
            </ChamferCard>
          ))}
          <ChamferCard delay={180} code={`T-0${c.methods.length + 1}`} tone="paper" className="sm:col-span-2 lg:col-span-1">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-white">
              <div className={`absolute inset-0 ${flip(c.reports.image)}`}>
                <Image src={c.reports.image.src} alt={alt(c.reports.image, locale)} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-bold text-ink">{tr(c.reports.title, locale)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted [&_strong]:text-indigo-deep">
                <RichText text={tr(c.reports.body, locale)} />
              </p>
            </div>
          </ChamferCard>
        </div>
      </div>
    </section>
  );
}
