import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/themes/dark/section-heading";

export function Clients({ c, locale }: SectionProps<"clients">) {
  return (
    <section id="clients" className="relative bg-mist py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading tone="light" align="center" index="11" eyebrow={tr(c.eyebrow, locale)} title={tr(c.title, locale)} />
        <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {c.logos.map((l, i) => (
            <Reveal as="li" key={i} delay={i * 70} className="group flex aspect-[3/2] min-h-0 items-center justify-center rounded-2xl bg-white p-6 shadow-[0_20px_40px_-30px_rgba(6,10,28,0.5)] transition hover:-translate-y-1">
              <Image
                src={l.image.src}
                alt={tr(l.name, locale)}
                width={l.image.width ?? 400}
                height={l.image.height ?? 200}
                sizes="200px"
                className="max-h-14 w-auto sm:max-h-20 object-contain opacity-80 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
