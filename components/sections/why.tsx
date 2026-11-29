import Image from "next/image";
import { Reveal } from "../reveal";
import { SaudiMap } from "../saudi-map";
import { SectionHeading } from "../section-heading";

const reasons = [
  { title: "Safer & Smarter Operations", body: "We replace manual inspections with autonomous robotic systems to cut exposure to high-risk environments. Accurate, data-driven insights support better maintenance planning and asset integrity decisions." },
  { title: "Lower Costs & Greater Coverage", body: "No costly scaffolding, rope access, extended shutdowns or large crews. Our systems cover air, indoor, underground and underwater environments at a fraction of traditional cost." },
  { title: "Local Presence & Rapid Mobilization", body: "As a Saudi-based company we offer rapid mobilization, on-the-ground support and a deep understanding of local industry needs, delivering reliable results across the Kingdom and the region." },
];

export function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="10"
              eyebrow="Why Najd Robotics"
              title={
                <>
                  A Saudi partner, <span className="text-gradient">ready to deploy</span>
                </>
              }
              intro="Partner with a Saudi-based robotics company delivering safer, smarter and more efficient industrial inspection and surveying."
            />
            <div className="mt-10 space-y-4">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 100} className="flex gap-5 rounded-2xl border border-white/10 bg-ink-2 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 font-display font-bold text-cyan">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{r.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{r.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={150} className="relative">
            <div className="absolute inset-10 rounded-full bg-indigo/30 blur-3xl" />
            <SaudiMap className="relative h-auto w-full" />
          </Reveal>
        </div>
        <Reveal className="relative mt-20 overflow-hidden rounded-3xl border border-white/10">
          <Image
            src="/assets/img/w2-coverage.webp"
            alt="Robots covering four environments: a drone in the air, a caged drone indoors, a crawler underground and an ROV underwater"
            width={2000}
            height={1131}
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="h-auto w-full"
          />
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 bg-gradient-to-t from-ink to-transparent px-2 pb-4 pt-16 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-white sm:text-sm">
            {["Air", "Indoor", "Underground", "Underwater"].map((e) => (
              <span key={e}>{e}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
