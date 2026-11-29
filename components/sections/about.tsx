import Image from "next/image";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const cards = [
  {
    tag: "Our Vision",
    img: "/assets/img/a1-vision.webp",
    alt: "A Saudi petrochemical complex at night with drones tracing light trails above it",
    title: "Saudi Arabia as a global hub for robotics",
    body: [
      "To position Saudi Arabia as a global hub for advanced robotics and industrial innovation, driving the future of autonomous systems, intelligent inspection, and data-driven operations across key industries.",
      "We envision a world where machines navigate hazardous environments, protecting human lives while delivering unmatched precision and efficiency.",
    ],
  },
  {
    tag: "Our Mission",
    img: "/assets/img/a2-mission.webp",
    alt: "An engineer in a safe control cabin operating a robot inside a hazardous tank",
    title: "Protect people. Optimize assets.",
    body: [
      "To protect people, optimize assets, and unlock new possibilities through cutting-edge robotics and data-driven solutions.",
      "Najd Robotics is committed to delivering safer, smarter, and more autonomous inspection, cleaning and surveying services, giving industries the technology and expertise they need to thrive.",
    ],
  },
];

export function About() {
  return (
    <section id="about" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <SectionHeading
          index="01"
          eyebrow="Vision & Mission"
          title={
            <>
              Robots go in. <span className="text-gradient">People stay safe.</span>
            </>
          }
          intro="Najd Robotics is a Saudi-based robotics company. We deliver industrial inspection, tank cleaning and geospatial surveying with autonomous systems built for confined, hazardous and hard-to-reach spaces."
        />
        <Reveal delay={150} className="relative mx-auto w-56 sm:w-72 lg:w-80">
          <div className="absolute inset-8 rounded-full bg-cyan/25 blur-3xl" />
          <Image
            src="/assets/img/h3-emblem.webp"
            alt="Najd Robotics emblem"
            width={1000}
            height={1000}
            sizes="(min-width: 1024px) 320px, 288px"
            className="relative animate-float drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          />
        </Reveal>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.tag} delay={i * 120} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-top transition duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" />
                <span className="absolute left-6 top-6 rounded-full bg-ink/70 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan backdrop-blur">
                  {c.tag}
                </span>
              </div>
              <div className="relative -mt-12 p-8 pt-0">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{c.title}</h3>
                {c.body.map((p) => (
                  <p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-steel">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
