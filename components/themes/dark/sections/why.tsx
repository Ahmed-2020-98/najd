import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { SaudiMap } from "@/components/saudi-map";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { alt, flip } from "@/components/ui/cms-image";

export function Why({ c, locale }: SectionProps<"why">) {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="10"
              eyebrow={tr(c.eyebrow, locale)}
              title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
              intro={tr(c.intro, locale)}
            />
            <div className="mt-10 space-y-4">
              {c.reasons.map((r, i) => (
                <Reveal key={i} delay={i * 100} className="flex gap-5 rounded-2xl border border-white/10 bg-ink-2 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 font-display font-bold text-cyan">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{tr(r.title, locale)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{tr(r.body, locale)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={150} className="relative">
            <div className="absolute inset-10 rounded-full bg-indigo/30 blur-3xl" />
            <SaudiMap theme="dark" locale={locale} className="relative h-auto w-full" />
          </Reveal>
        </div>
        <Reveal className="relative mt-20 overflow-hidden rounded-3xl border border-white/10">
          <div className={flip(c.coverageImage)}>
            <Image src={c.coverageImage.src} alt={alt(c.coverageImage, locale)} width={2000} height={1131} sizes="(min-width: 1280px) 1216px, 100vw" className="h-auto w-full" />
          </div>
          {/* Labels follow the image's fixed left-to-right panel order. */}
          <div dir="ltr" className="absolute inset-x-0 bottom-0 grid grid-cols-4 bg-gradient-to-t from-ink to-transparent px-2 pb-4 pt-16 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-white sm:text-sm">
            {c.environments.map((e, i) => (
              <span key={i}>{tr(e, locale)}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
