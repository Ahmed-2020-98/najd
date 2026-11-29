import Image from "next/image";
import { CleaningDiagram } from "../cleaning-diagram";
import { CountUp } from "../count-up";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const features = [
  { title: "No-Man Entry Cleaning", body: "A 400 kg ATEX Zone 0 robot enters through a 600 mm manhole to cut, pump and clean sludge from crude, slop and white oil tanks. The operator stays safe in the control cabin. No scaffolding, rescue team or tank entry." },
  { title: "Built for Explosive Atmospheres", body: "Robot and cameras are EU ATEX Zone 0 certified (IIC, Category 1G). Three pan-tilt cameras with self-cleaning lenses give 360° visibility, even fully submerged in sludge." },
  { title: "Cuts, Pumps and Cleans, Autonomously", body: "A front cutter breaks down hard, compacted sludge. A two-line hydraulic design avoids the hose tangles of 10–16 line systems, and the onboard pump moves 10–12 m³/hr so several robots can work in parallel." },
  { title: "Fail-Safe Retrieval", body: "An automated fail-safe system retrieves the robot within minutes if it breaks down, so a stalled robot never becomes a rescue operation." },
];

export function TankCleaning() {
  return (
    <section id="tank-cleaning" className="relative isolate overflow-hidden bg-ink py-28 sm:py-36">
      <Image src="/assets/img/c2-sludge-tank.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              index="07"
              eyebrow="ATEX Zone 0 Tank Cleaning Robot"
              title={
                <>
                  Zero entry. <span className="bg-gradient-to-r from-amber to-cyan bg-clip-text text-transparent">Zero risk.</span>
                </>
              }
              intro="N-MER, Asia's first EU ATEX Zone 0 certified robot, cleans hazardous storage tanks without sending a single person inside."
            />
            <Reveal delay={150} className="mt-10 grid grid-cols-3 gap-4">
              {[
                { n: 45, l: "OPEX reduction" },
                { n: 40, l: "Downtime reduction" },
                { n: 0, l: "Life threat" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl p-5">
                  <p className="font-display text-4xl font-bold text-cyan sm:text-5xl">
                    <CountUp to={s.n} suffix="%" />
                  </p>
                  <p className="mt-1 text-sm text-steel">{s.l}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal delay={100} className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-amber/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-amber/30">
              <Image
                src="/assets/products/nmer-sunset.webp"
                alt="The N-MER ATEX Zone 0 tank cleaning robot with its golden sludge cutter"
                width={908}
                height={700}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-[2/1] h-auto w-full object-cover object-top"
              />
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
              <span className="rounded border border-amber/50 px-1.5 py-0.5 text-[0.65rem] font-bold text-amber">Ex</span>
              ISO 9001, 14001 &amp; 45001 certified
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="glass rounded-3xl p-7">
              <span className="font-display text-sm font-bold text-amber">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel">{f.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass mt-16 rounded-3xl p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-white">Multiple robots, one turnaround</h3>
            <p className="max-w-md text-sm text-steel">Onboard-pump technology lets several robots clean at the same time, cutting turnaround time drastically.</p>
          </div>
          <div className="-mx-2 overflow-x-auto px-2 pb-2"><div className="min-w-[640px]"><CleaningDiagram /></div></div>
        </Reveal>
      </div>
    </section>
  );
}
