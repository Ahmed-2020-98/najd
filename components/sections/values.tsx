import Image from "next/image";
import { Reveal } from "../reveal";
import { SaduPattern } from "../brand";
import { SectionHeading } from "../section-heading";

const values = [
  { name: "Safety", icon: "v1-safety", body: "We prioritize the protection of people, assets, and operations in every task. Eliminating risk through robotics is at the heart of what we do." },
  { name: "Innovation", icon: "v2-innovation", body: "We keep pushing industry forward with cutting-edge robotics and emerging technologies, extending what autonomous systems can achieve." },
  { name: "Excellence", icon: "v3-excellence", body: "We uphold the highest standards of quality and reliability, so clients receive precise, dependable, and actionable results." },
  { name: "Integrity", icon: "v4-integrity", body: "We operate with honesty, professionalism, and trust with clients, partners, and the communities we serve across Saudi Arabia and beyond." },
];

export function Values() {
  return (
    <section id="values" className="relative overflow-hidden bg-mist py-28 sm:py-36">
      <SaduPattern id="sadu-values" opacity={0.12} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="light"
          index="02"
          eyebrow="Core Values"
          title="Principles behind every mission"
          intro="These principles guide every mission, every inspection, and every partnership we build."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal
              key={v.name}
              delay={i * 100}
              className="group relative overflow-hidden rounded-3xl bg-ink p-8 shadow-[0_30px_60px_-30px_rgba(6,10,28,0.6)] transition duration-500 hover:-translate-y-2"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo/40 blur-3xl transition group-hover:bg-cyan/30" />
              <Image src={`/assets/icons/${v.icon}.webp`} alt="" width={384} height={384} className="relative -ml-3 h-28 w-28 transition duration-500 group-hover:scale-110" />
              <h3 className="relative mt-4 font-display text-2xl font-bold text-white">{v.name}</h3>
              <p className="relative mt-3 text-[0.95rem] leading-relaxed text-steel">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
