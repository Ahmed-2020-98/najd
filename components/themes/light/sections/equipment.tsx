import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { GeodesicCageLazy as GeodesicCage } from "@/components/geodesic-cage-lazy";
import { Chips } from "@/components/themes/light/image-card";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard } from "@/components/ui/chamfer-card";
import { productBackdrop } from "./services-overview";

export function Equipment({ c, locale }: SectionProps<"equipment">) {
  return (
    <section id="equipment" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <GeodesicCage className="pointer-events-none absolute -end-40 top-6 h-[520px] w-[520px] opacity-60 sm:-end-24 lg:end-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" index="08" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
        <div className="dim-siblings mt-14 grid gap-6 md:grid-cols-2">
          {c.items.map((k, i) => (
            <ChamferCard key={i} delay={(i % 2) * 110} code={`E-0${i + 1}`} label={k.name}>
              <div className={`relative aspect-[16/10] overflow-hidden border-b border-line ${productBackdrop}`}>
                <Image
                  src={k.image.src}
                  alt={k.name}
                  width={k.image.width ?? 1000}
                  height={k.image.height ?? 700}
                  sizes="(min-width: 768px) 35vw, 80vw"
                  className="absolute inset-x-0 top-1/2 mx-auto max-h-[76%] w-auto max-w-[76%] -translate-y-1/2 object-contain transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="font-display text-2xl font-bold text-ink" dir="ltr">{k.name}</h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{tr(k.body, locale)}</p>
                <Chips items={k.tags.map((x) => tr(x, locale))} />
              </div>
            </ChamferCard>
          ))}
        </div>
      </div>
    </section>
  );
}
