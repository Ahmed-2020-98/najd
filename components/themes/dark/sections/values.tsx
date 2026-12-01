import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { SaduPattern } from "@/components/brand";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/themes/dark/section-heading";

export function Values({ c, locale }: SectionProps<"values">) {
  return (
    <section id="values" className="relative overflow-hidden bg-mist py-28 sm:py-36">
      <SaduPattern id="d-sadu-values" opacity={0.12} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading tone="light" index="02" eyebrow={tr(c.eyebrow, locale)} title={tr(c.title, locale)} intro={tr(c.intro, locale)} />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((v, i) => (
            <Reveal
              key={i}
              delay={i * 100}
              className="group relative overflow-hidden rounded-3xl bg-ink p-8 shadow-[0_30px_60px_-30px_rgba(6,10,28,0.6)] transition duration-500 hover:-translate-y-2"
            >
              <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-indigo/40 blur-3xl transition group-hover:bg-cyan/30" />
              <Image src={v.icon.src} alt="" width={384} height={384} className="relative -ms-3 h-28 w-28 transition duration-500 group-hover:scale-110" />
              <h3 className="relative mt-4 font-display text-2xl font-bold text-white">{tr(v.name, locale)}</h3>
              <p className="relative mt-3 text-[0.95rem] leading-relaxed text-steel">{tr(v.body, locale)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
