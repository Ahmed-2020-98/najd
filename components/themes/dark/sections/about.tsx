import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { alt, flip } from "@/components/ui/cms-image";

export function About({ c, locale }: SectionProps<"about">) {
  return (
    <section id="about" className="relative bg-ink py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <SectionHeading
            as="h1"
            index="01"
            eyebrow={tr(c.eyebrow, locale)}
            title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
            intro={tr(c.intro, locale)}
          />
          <Reveal eager delay={150} className="relative mx-auto w-56 sm:w-72 lg:w-80">
            <div className="absolute inset-8 rounded-full bg-cyan/25 blur-3xl" />
            <Image
              src="/assets/img/h3-emblem.webp"
              alt={locale === "ar" ? "شعار نجد للروبوتات" : "Najd Robotics emblem"}
              width={1000}
              height={1000}
              sizes="(min-width: 1024px) 320px, 288px"
              className="relative animate-float drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            />
          </Reveal>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {c.cards.map((card, i) => (
            <Reveal key={i} delay={i * 120} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2">
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className={`absolute inset-0 ${flip(card.image)}`}>
                  <Image
                    src={card.image.src}
                    alt={alt(card.image, locale)}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover object-top transition duration-1000 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" />
                <span className="absolute start-6 top-6 rounded-full bg-ink/70 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan backdrop-blur">
                  {tr(card.tag, locale)}
                </span>
              </div>
              <div className="relative -mt-12 p-8 pt-0">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{tr(card.title, locale)}</h2>
                {card.paragraphs.map((p, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-steel">
                    {tr(p, locale)}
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
