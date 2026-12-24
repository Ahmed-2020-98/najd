import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { BeforeAfter } from "@/components/themes/light/before-after";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard, ChamferFrame } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";
import { FieldGallery } from "@/components/themes/light/field-gallery";

export function Pipeline({ c, locale }: SectionProps<"pipeline">) {
  return (
    <section id="pipeline" className="relative bg-white pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" index="06" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
        <Reveal eager delay={100} className="mt-12">
          <ChamferFrame size="chamfer-lg" className="aspect-[21/8]">
            <div className={`absolute inset-0 ${flip(c.banner)}`}>
              <LeadImage theme="light" src={c.banner.src} alt={alt(c.banner, locale)} fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
            </div>
          </ChamferFrame>
        </Reveal>
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal eager>
            <BeforeAfter
              before={c.before.src}
              after={c.after.src}
              beforeAlt={alt(c.before, locale)}
              afterAlt={alt(c.after, locale)}
              beforeLabel={tr(c.beforeLabel, locale)}
              afterLabel={tr(c.afterLabel, locale)}
              ariaLabel={tr(c.sliderHint, locale)}
            />
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{tr(c.rehabTitle, locale)}</h2>
            <p className="mt-4 leading-relaxed text-muted">{tr(c.rehabBody, locale)}</p>
            <p className="mt-4 text-sm text-muted/80">{tr(c.sliderHint, locale)}</p>
          </Reveal>
        </div>
        {c.gallery && (
          <FieldGallery as="h2" eyebrow={tr(c.fieldEyebrow, locale)} title={tr(c.fieldTitle, locale)} body={tr(c.fieldBody, locale)} images={c.gallery} locale={locale} />
        )}
        <div className="dim-siblings mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.systems.map((s, i) => {
            const photo = s.image.src.includes("/img/") || s.image.src.includes("/illustrations/");
            return (
              <ChamferCard key={i} delay={i * 80} code={`P-0${i + 1}`} label={tr(s.sub, locale)}>
                <div className="relative aspect-square overflow-hidden border-b border-line bg-white">
                  <div className={`absolute inset-0 ${flip(s.image)}`}>
                    <Image src={s.image.src} alt={alt(s.image, locale)} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className={`${photo ? "object-cover" : "object-contain p-4"} transition duration-700 group-hover:scale-[1.03]`} />
                  </div>
                </div>
                <div className="flex-1 p-5">
                  <h2 className="font-display text-lg font-bold text-ink">{tr(s.title, locale)}</h2>
                  <dl className="mt-4 text-sm">
                    {s.specs.map((sp, j) => (
                      <div key={j} className="flex justify-between gap-3 border-t border-dashed border-line py-2">
                        <dt className="text-muted">{tr(sp.label, locale)}</dt>
                        <dd className="tabular text-end font-medium text-ink">{tr(sp.value, locale)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </ChamferCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
