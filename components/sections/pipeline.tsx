import Image from "next/image";
import { BeforeAfter } from "../before-after";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const systems = [
  {
    title: "PAN TILT Push Camera",
    sub: "Pipeline endoscope",
    img: "/assets/products/push-camera.webp",
    specs: [["Pipe range", "DN100 – 600 mm"], ["Push cable", "150 m fiberglass rod"], ["Camera", "360° rotating HD + 6 LEDs"], ["Protection", "IP68 + 13\" controller"]],
  },
  {
    title: "Laser Diameter & CCTV Crawler",
    sub: "6-wheel drive HD PTZ",
    img: "/assets/products/laser-crawler.webp",
    specs: [["Pipe range", "DN200 – endless"], ["Tether", "300 m+ motorized reel"], ["Optics", "360° pan / 270° tilt, 10× zoom"], ["Chassis", "6WD + motorized lift"]],
  },
  {
    title: "500 m Underwater Borescope",
    sub: "Deep wells & shafts",
    img: "/assets/products/borescope-500.webp",
    specs: [["Depth", "500 m, Ø8 mm cable"], ["Optics", "360° dual-view HD"], ["Rating", "50 bar waterproof"], ["Control", "13\" IPS DVR"]],
  },
  {
    title: "UV-Light CIPP Rehabilitation",
    sub: "Trenchless, no excavation",
    img: "/assets/img/p4-uv-cipp.webp",
    specs: [["Method", "Cured-in-place pipe"], ["Curing", "Switchable-power UV chain"], ["Monitoring", "Air & liner temperature"], ["Use", "Structural pipe repair"]],
  },
];

export function Pipeline() {
  return (
    <section id="pipeline" className="relative overflow-hidden bg-ink-2 pb-28 sm:pb-36">
      <div className="relative h-[300px] sm:h-[420px]">
        <Image src="/assets/img/p1-pipe-hero.webp" alt="View down a steel pipe lit by crawler LEDs with a cyan laser ring" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink-2" />
      </div>
      <div className="relative mx-auto -mt-24 max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Internal Pipeline Inspection & Trenchless Rehabilitation"
          title={
            <>
              See inside every line. <span className="text-gradient">Repair without digging.</span>
            </>
          }
          intro="High-definition CCTV diagnostics and trenchless rehabilitation for 4–72 inch laterals, mainlines and boreholes up to 500 m deep, using push cameras, robotic crawlers, deep-well borescopes and UV-light curing."
        />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <BeforeAfter
              before="/assets/img/p2a-pipe-before.webp"
              after="/assets/img/p2b-pipe-after.webp"
              beforeAlt="Corroded pipe interior with roots and deposits"
              afterAlt="The same pipe after a smooth cured-in-place liner was installed"
            />
          </Reveal>
          <Reveal delay={120}>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Structural repair, zero excavation</h3>
            <p className="mt-4 leading-relaxed text-steel">
              Our UV-light CIPP system cures a new structural liner inside the existing pipe. Roads, landscaping and operations
              above ground stay untouched, and integrated sensors monitor air and liner temperature throughout the cure.
            </p>
            <p className="mt-4 text-sm text-white/50">Drag the slider to compare.</p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {systems.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink transition hover:border-cyan/40">
              <div className="relative aspect-square overflow-hidden bg-white">
                <Image src={s.img} alt={s.title} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className={`${s.img.includes("/img/") ? "object-cover" : "object-contain p-4"} transition duration-1000 group-hover:scale-105`} />
              </div>
              <div className="flex-1 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{s.sub}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{s.title}</h3>
                <dl className="mt-4 space-y-2 text-sm">
                  {s.specs.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-b border-white/5 pb-2">
                      <dt className="text-steel">{k}</dt>
                      <dd className="text-right font-medium text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
