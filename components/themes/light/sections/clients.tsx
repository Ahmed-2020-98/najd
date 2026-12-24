import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/themes/light/section-heading";

export function Clients({ c, locale }: SectionProps<"clients">) {
  return (
    <section id="clients" className="relative border-y border-line bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading align="center" index="03" eyebrow={tr(c.eyebrow, locale)} title={tr(c.title, locale)} />
        <ul className="mt-14 grid grid-cols-2 border-s border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {c.logos.map((l, i) => (
            <Reveal as="li" key={i} delay={i * 60} className="group flex aspect-[3/2] min-h-0 items-center justify-center border-b border-e border-line bg-white p-6 transition duration-300 hover:bg-indigo-wash hover:shadow-[inset_0_0_0_1px_var(--color-indigo)]">
              <Image
                src={l.image.src}
                alt={tr(l.name, locale)}
                width={l.image.width ?? 400}
                height={l.image.height ?? 200}
                sizes="200px"
                className="max-h-16 w-auto object-contain opacity-70 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
