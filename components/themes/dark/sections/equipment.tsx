import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { GeodesicCageLazy as GeodesicCage } from "@/components/geodesic-cage-lazy";
import { Chips } from "@/components/themes/dark/image-card";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";

export function Equipment({ c, locale }: SectionProps<"equipment">) {
  return (
    <section id="equipment" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <GeodesicCage theme="dark" className="pointer-events-none absolute -end-40 top-10 h-[560px] w-[560px] opacity-50 sm:-end-24 lg:end-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          index="08"
          eyebrow={tr(c.eyebrow, locale)}
          title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
          intro={tr(c.intro, locale)}
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {c.items.map((k, i) => (
            <Reveal key={i} delay={(i % 2) * 120} className="group overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition hover:border-cyan/40">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src="/assets/img/e5-studio.webp" alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-bottom" />
                <Image
                  src={k.image.src}
                  alt={k.name}
                  width={k.image.width ?? 1000}
                  height={k.image.height ?? 700}
                  sizes="(min-width: 768px) 35vw, 80vw"
                  className="absolute inset-x-0 top-1/2 mx-auto max-h-[78%] w-auto max-w-[78%] -translate-y-1/2 object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.55)] transition duration-700 group-hover:-translate-y-[54%] group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h2 className="font-display text-2xl font-bold text-white" dir="ltr">{k.name}</h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-steel">{tr(k.body, locale)}</p>
                <Chips items={k.tags.map((x) => tr(x, locale))} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
