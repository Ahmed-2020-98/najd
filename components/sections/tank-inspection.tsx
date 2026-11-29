import Image from "next/image";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const methods = [
  { title: "Water Tank Inspection", img: "/assets/products/water-tank.webp", alt: "Submersible crawler inspecting a water tank floor", body: "A submersible crawler enters through a standard 450 mm manway to inspect potable and process water tank floors. Tanks stay in service, supply isn't interrupted, and nobody has to enter." },
  { title: "Zone 0 Hydrocarbon & Petrochemical Tanks", img: "/assets/products/reports.webp", alt: "Technician preparing the ATEX-certified tank floor inspection robot", body: "We inspect floors of live hydrocarbon and petrochemical tanks with an ATEX and IECEx certified robot approved for Zones 0, 1 and 2. Safety interlocks and an operator station outside the hazardous area mean no exposure and no shutdown." },
  { title: "UT Thickness Mapping", img: "/assets/products/ut-crawler.webp", alt: "Crawler fitted with multiple ultrasonic sensors", body: "Multiple UT sensors measure remaining floor thickness, and every reading is mapped to its exact location, giving a clear picture of wall loss and corrosion without taking the tank out of operation." },
  { title: "Phased Array (PAUT)", img: "/assets/products/paut.webp", alt: "Tank inspection crawler with phased array probes", body: "For higher-resolution results, phased array UT detects and sizes corrosion and flaws across floor plates, giving you more detail for fitness-for-service decisions." },
  { title: "Pulsed Eddy Current (PECT)", img: "/assets/products/pect.webp", alt: "PECT-equipped crawler in the workshop", body: "Fast PEC screening of the tank floor identifies areas of concern before deciding where detailed inspection is needed. We select the method that fits your tank." },
];

export function TankInspection() {
  return (
    <section id="tank-inspection" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading
            index="05"
            eyebrow="Online Tank Bottom Inspection"
            title={
              <>
                Tank floors, <span className="text-gradient">mapped in service</span>
              </>
            }
            intro="In-service robotic tank floor inspection that combines multi-sensor UT, PAUT and PECT, with zero shutdown and no confined-space entry."
          />
          <Reveal delay={150} className="relative overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/assets/img/t1-tank-cutaway.webp"
              alt="Cutaway of a storage tank with an inspection crawler scanning the floor"
              width={2000}
              height={1131}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {methods.map((m, i) => (
            <Reveal key={m.title} delay={(i % 3) * 100} className="group flex gap-5 rounded-3xl border border-white/10 bg-ink-2 p-5 transition hover:border-cyan/40 sm:flex-col">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl sm:aspect-[16/10] sm:h-auto sm:w-full">
                <Image src={m.img} alt={m.alt} fill sizes="(min-width: 640px) 30vw, 112px" className="object-cover transition duration-1000 group-hover:scale-105" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{m.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={200} className="relative overflow-hidden rounded-3xl border border-cyan/30 bg-gradient-to-br from-indigo/40 to-ink-2 p-5 sm:col-span-2 lg:col-span-1">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image src="/assets/img/t2-floor-map.webp" alt="Tank floor thickness heat map with corrosion hot spots" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-white">Reports You Can Act On</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Live video, logged data and a full floor map, delivered as a clear report. Results support assessment to{" "}
              <strong className="text-cyan">API 653</strong> (and <strong className="text-cyan">AWWA D100 / M42</strong> for water tanks), so you can plan repairs and your next inspection interval with confidence.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
