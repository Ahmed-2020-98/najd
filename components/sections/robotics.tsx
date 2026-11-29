import Image from "next/image";
import { ImageCard } from "../image-card";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function Robotics() {
  return (
    <section id="robotics" className="relative overflow-hidden bg-ink-2 py-28 sm:py-36">
      <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Robotic & Drone Inspection"
          title={
            <>
              Into the spaces <span className="text-gradient">people shouldn&apos;t enter</span>
            </>
          }
          intro="Advanced robotic and drone systems deliver safe, precise inspections in confined, hazardous and hard-to-reach environments across industrial sectors."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <ImageCard
            aspect="aspect-[16/10]"
            img="/assets/img/r1-confined-space.webp"
            alt="Caged drone lighting a rusted boiler wall"
            title="Confined Space Drone Inspection"
            body="Cage-protected drones fly inside tanks, vessels, boilers and other confined spaces to perform Visual Testing and UT thickness measurements, with no scaffolding, rope access or personnel entry."
            chips={["VT", "UT thickness", "No scaffolding"]}
          />
          <ImageCard
            delay={100}
            aspect="aspect-[16/10]"
            img="/assets/img/r2-gas-radiation.webp"
            alt="Drone surrounded by a visualized gas plume in an industrial corridor"
            title="Confined Space Gas & Radiation Detection"
            body="Drones equipped with flammable and toxic gas sensors and radiation detectors monitor hazardous, inaccessible environments, reducing personnel exposure and enabling safer inspections."
            chips={["Flammable gas", "Toxic gas", "Radiation"]}
          />
          <ImageCard
            aspect="aspect-[16/10]"
            img="/assets/img/r3-ogi.webp"
            alt="Optical gas imaging view of a tank farm revealing a vapor leak"
            title="Hydrocarbon Gas Detection & OGI"
            body="Optical Gas Imaging cameras and Sniffer4D multi-gas payloads on aerial drones and ground robots visualize and quantify invisible leaks in real time. We map gas distribution, track emissions and monitor air quality across tanks, pipelines and facilities, with zero operational downtime."
            chips={["OGI", "Sniffer4D", "Emission mapping"]}
          />
          <Reveal delay={100} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition duration-500 hover:border-cyan/40">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src="/assets/img/e5-studio.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-bottom" />
              <Image
                src="/assets/products/venom.webp"
                alt="EKOSCAN VENOM 3-axis magnetic crawler with multi-probe arm"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-contain p-8 drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)] transition duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="p-7">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">Online Pipeline, Tank & Vessel Inspection with EKOSCAN VENOM</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-steel">
                A steerable 3-axis magnetic crawler for in-service NDT of live pipelines (all sizes), tanks and pressure vessels.
                Heavy-duty magnetic wheels and multi-probe arms run automated corrosion mapping and weld inspection. It replaces manual
                scanning, rope access and scaffolding, with zero shutdown.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {["UT", "PAUT", "ET / ECA", "Live assets"].map((c) => (
                  <li key={c} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 text-xs font-medium text-cyan">{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
