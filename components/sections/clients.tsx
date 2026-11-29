import Image from "next/image";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const logos = [
  { name: "Aramco", file: "aramco", w: 570, h: 190 },
  { name: "Zamil Shipyards", file: "zamil", w: 460, h: 195 },
  { name: "SOGEC — Specialized Oil & Gas Engineering Co.", file: "sogec", w: 340, h: 160 },
  { name: "RTCC", file: "rtcc", w: 565, h: 265 },
  { name: "Diriyah Company", file: "diriyah", w: 340, h: 335 },
  { name: "Jacobs", file: "jacobs", w: 530, h: 145 },
];

export function Clients() {
  return (
    <section id="clients" className="relative bg-mist py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading tone="light" align="center" index="11" eyebrow="Trusted By" title="Leaders across energy, industry and infrastructure" />
        <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((l, i) => (
            <Reveal as="li" key={l.file} delay={i * 70} className="group flex aspect-[3/2] items-center justify-center rounded-2xl bg-white p-6 shadow-[0_20px_40px_-30px_rgba(6,10,28,0.5)] transition hover:-translate-y-1">
              <Image
                src={`/assets/logos/${l.file}.webp`}
                alt={l.name}
                width={l.w}
                height={l.h}
                sizes="200px"
                className="max-h-20 w-auto object-contain opacity-80 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
