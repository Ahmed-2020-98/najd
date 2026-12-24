import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { BeforeAfter } from "@/components/themes/dark/before-after";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { alt, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";
import { FieldGallery } from "@/components/themes/dark/field-gallery";

export function Pipeline({ c, locale }: SectionProps<"pipeline">) {
  return (
    <section id="pipeline" className="relative overflow-hidden bg-ink-2 pb-28 sm:pb-36">
      <div className="relative h-[300px] sm:h-[420px]">
        <div className={`absolute inset-0 ${flip(c.banner)}`}>
          <LeadImage theme="dark" src={c.banner.src} alt={alt(c.banner, locale)} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink-2" />
      </div>
      <div className="relative mx-auto -mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          index="06"
          eyebrow={tr(c.eyebrow, locale)}
          title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
          intro={tr(c.intro, locale)}
        />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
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
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{tr(c.rehabTitle, locale)}</h2>
            <p className="mt-4 leading-relaxed text-steel">{tr(c.rehabBody, locale)}</p>
            <p className="mt-4 text-sm text-white/50">{tr(c.sliderHint, locale)}</p>
          </Reveal>
        </div>
        {c.gallery && (
          <FieldGallery as="h2" eyebrow={tr(c.fieldEyebrow, locale)} title={tr(c.fieldTitle, locale)} body={tr(c.fieldBody, locale)} images={c.gallery} locale={locale} />
        )}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.systems.map((s, i) => {
            const photo = s.image.src.includes("/img/");
            return (
              <Reveal key={i} delay={i * 90} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink transition hover:border-cyan/40">
                <div className="relative aspect-square overflow-hidden bg-white">
                  <div className={`absolute inset-0 ${flip(s.image)}`}>
                    <Image src={s.image.src} alt={alt(s.image, locale)} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className={`${photo ? "object-cover" : "object-contain p-4"} transition duration-1000 group-hover:scale-105`} />
                  </div>
                </div>
                <div className="flex-1 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{tr(s.sub, locale)}</p>
                  <h2 className="mt-2 font-display text-lg font-bold text-white">{tr(s.title, locale)}</h2>
                  <dl className="mt-4 space-y-2 text-sm">
                    {s.specs.map((sp, j) => (
                      <div key={j} className="flex justify-between gap-3 border-b border-white/5 pb-2">
                        <dt className="text-steel">{tr(sp.label, locale)}</dt>
                        <dd className="text-end font-medium text-white">{tr(sp.value, locale)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
