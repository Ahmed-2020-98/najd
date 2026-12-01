import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { SaudiMap } from "@/components/saudi-map";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard, ChamferFrame } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";

export function Why({ c, locale }: SectionProps<"why">) {
  return (
    <section id="why" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading index="10" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
            <div className="mt-10 space-y-4">
              {c.reasons.map((r, i) => (
                <ChamferCard key={i} delay={i * 90}>
                  <div className="flex gap-5 p-6">
                    <span className="tabular inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line font-display text-lg font-bold text-indigo transition-colors duration-300 group-hover:border-indigo group-hover:bg-indigo group-hover:text-white">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{tr(r.title, locale)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{tr(r.body, locale)}</p>
                    </div>
                  </div>
                </ChamferCard>
              ))}
            </div>
          </div>
          <Reveal delay={150}>
            <SaudiMap locale={locale} className="h-auto w-full" />
          </Reveal>
        </div>
        <Reveal className="mt-20">
          <ChamferFrame size="chamfer-lg">
            <div className={flip(c.coverageImage)}>
              <Image src={c.coverageImage.src} alt={alt(c.coverageImage, locale)} width={2000} height={1131} sizes="(min-width: 1280px) 1216px, 100vw" className="h-auto w-full" />
            </div>
            {/* Labels follow the image's fixed left-to-right panel order. */}
            <div dir="ltr" className="grid grid-cols-4 border-t border-line bg-white text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink sm:text-sm">
              {c.environments.map((e, i) => (
                <span key={i} className={`group py-3 transition-colors duration-300 hover:bg-indigo-wash ${i > 0 ? "border-l border-line" : ""}`}>
                  <span className="tabular me-1.5 text-indigo transition-colors group-hover:text-cyan-deep">0{i + 1}</span>
                  {tr(e, locale)}
                </span>
              ))}
            </div>
          </ChamferFrame>
        </Reveal>
      </div>
    </section>
  );
}
