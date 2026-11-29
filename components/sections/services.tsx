import Image from "next/image";
import { ImageCard } from "../image-card";
import { Reveal } from "../reveal";

export function Services() {
  return (
    <section id="services" className="relative bg-ink pb-28 sm:pb-36">
      <div className="relative h-[460px] overflow-hidden sm:h-[540px]">
        <Image
          src="/assets/img/s1-banner.webp"
          alt="Open pressure-vessel manway with a heavy bolted steel flange"
          fill
          sizes="100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-end px-5 sm:px-8">
          <Reveal className="relative max-w-xl">
            <span aria-hidden="true" className="absolute -top-16 left-0 font-display text-[8rem] font-bold leading-none text-white/[0.05] sm:-top-24 sm:text-[10rem]">03</span>
            <p className="relative mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
              <span className="h-px w-8 bg-cyan" /> Industrial Inspection Services
            </p>
            <h2 className="relative font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Asset integrity, <span className="text-gradient">inside and out</span>
            </h2>
            <p className="relative mt-6 text-lg leading-relaxed text-white/75">
              Comprehensive inspection and asset integrity solutions across oil &amp; gas, petrochemical, utility, marine and
              infrastructure industries.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mx-auto -mt-20 grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-3">
        <ImageCard
          img="/assets/img/s2-ndt.webp"
          alt="Ultrasonic probe on a weld seam with a holographic A-scan waveform"
          title="Robotic NDT & Testing"
          body="Precise, reliable defect detection across all asset types using advanced robotic NDT methods."
          chips={["VT", "UT", "PAUT", "TOFD", "ET", "ECA"]}
        />
        <ImageCard
          delay={100}
          img="/assets/img/s3-asset-integrity.webp"
          alt="Corroded tank wall with a thickness heat map overlay"
          title="Asset Integrity"
          body="Corrosion monitoring, tank & vessel inspection and piping integrity for long-term operational reliability. Our engineers assess structural health and recommend proactive maintenance to minimize risk and downtime."
        />
        <ImageCard
          delay={200}
          img="/assets/img/s4-shutdown.webp"
          alt="Inspection team walking into a refinery unit during a maintenance shutdown"
          title="Shutdown & Turnaround"
          body="Rapid-response inspection teams for planned maintenance windows. We maximize efficiency, reduce outage duration and keep you fully compliant with safety and quality standards."
        />
      </div>
    </section>
  );
}
