import Image from "next/image";

const stats = [
  { value: "Zone 0", label: "ATEX-certified robotics" },
  { value: "0%", label: "Life threat with zero-entry cleaning" },
  { value: "4", label: "Environments: air, indoor, underground, underwater" },
  { value: "KSA", label: "Saudi-based, rapid mobilization" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <Image
        src="/assets/img/h2-hero.webp"
        alt="An inspection drone in a protective cage lighting up the steel wall inside a storage tank"
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="grid-lines absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_right,black,transparent_60%)]" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-16 pt-32 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Saudi industrial robotics
          </p>
          <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Safer. Smarter.
            <br />
            <span className="text-gradient">Precise.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            We send robots and drones into hazardous tanks, vessels and pipelines so your people don&apos;t have to. You get
            inspection-grade data with zero entry and no shutdown.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-cyan px-7 py-3.5 font-semibold text-ink shadow-[0_0_40px_-8px_rgba(41,200,255,0.8)] transition hover:bg-white"
            >
              Request an inspection
            </a>
            <a
              href="#services"
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan hover:text-cyan"
            >
              Explore capabilities
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-ink/60 backdrop-blur-md">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="py-6 pr-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{s.value}</dd>
              <dd className="mt-1 text-sm leading-snug text-steel">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
