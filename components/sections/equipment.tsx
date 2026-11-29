import Image from "next/image";
import { GeodesicCageLazy as GeodesicCage } from "../geodesic-cage-lazy";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const kit = [
  {
    name: "Flyability Elios 3",
    img: "/assets/products/elios3.webp",
    w: 453, h: 362,
    tags: ["LiDAR", "Thermal", "UT payload", "GPS-denied"],
    body: "Collision-tolerant indoor drone for confined-space visual inspection, 3D mapping and UT thickness measurement. Its UT payload takes remote ultrasonic readings with live A-scans and location-tagged data.",
  },
  {
    name: "DJI Matrice 400 & Matrice 4T",
    img: "/assets/products/matrice400.webp",
    w: 1000, h: 666,
    tags: ["Zenmuse L3 LiDAR", "H30T", "Sniffer4D"],
    body: "Industrial UAV platform for thermal and visual inspection, LiDAR mapping, 3D modeling, gas detection and surveying, with high-precision data for facilities, utilities, energy and construction.",
  },
  {
    name: "Deep Trekker Revolution NAV ROV",
    img: "/assets/products/rov.webp",
    w: 775, h: 484,
    tags: ["4K", "260° camera head", "Laser scaler", "Sonar"],
    body: "Underwater ROV for subsea inspection, surveying and asset monitoring. Real-time positioning, station keeping, auto-altitude and sensor fusion keep inspections precise in challenging water.",
  },
  {
    name: "EKOSCAN VENOM Crawler",
    img: "/assets/products/venom.webp",
    w: 1000, h: 973,
    tags: ["UT", "PAUT", "ET / ECA", "VT", "Laser"],
    body: "3-axis robotic crawler for automated UT thickness measurement and corrosion mapping. High-density, encoded scanning for wall-thickness, corrosion and weld inspection on tanks, pipelines and pressure vessels.",
  },
];

export function Equipment() {
  return (
    <section id="equipment" className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <GeodesicCage className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] opacity-50 sm:-right-24 lg:right-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Equipment & Technologies"
          title={
            <>
              The fleet behind <span className="text-gradient">every inspection</span>
            </>
          }
          intro="Cutting-edge robotic systems enable safer, smarter and more precise inspections in every environment."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {kit.map((k, i) => (
            <Reveal key={k.name} delay={(i % 2) * 120} className="group overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition hover:border-cyan/40">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src="/assets/img/e5-studio.webp" alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-bottom" />
                <Image
                  src={k.img}
                  alt={k.name}
                  width={k.w}
                  height={k.h}
                  sizes="(min-width: 768px) 35vw, 80vw"
                  className="absolute inset-x-0 top-1/2 mx-auto max-h-[78%] w-auto max-w-[78%] -translate-y-1/2 object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.55)] transition duration-700 group-hover:-translate-y-[54%] group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-bold text-white">{k.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-steel">{k.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {k.tags.map((t) => (
                    <li key={t} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 text-xs font-medium text-cyan">{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
