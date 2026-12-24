import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { ImageCard } from "@/components/themes/dark/image-card";
import { Reveal } from "@/components/reveal";
import { alt, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";

export function Services({ c, locale }: SectionProps<"services">) {
  return (
    <section id="services" className="relative bg-ink pb-28 sm:pb-36">
      <div className="relative h-[460px] overflow-hidden sm:h-[540px]">
        <div className={`absolute inset-0 ${flip(c.banner)}`}>
          <LeadImage theme="dark" src={c.banner.src} alt={alt(c.banner, locale)} fill sizes="100vw" className="object-cover object-left" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-end px-5 sm:px-8">
          <Reveal eager className="relative max-w-xl">
            <span aria-hidden="true" className="absolute -top-16 start-0 font-display text-[8rem] font-bold leading-none text-white/[0.05] sm:-top-24 sm:text-[10rem]">03</span>
            <p className="relative mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
              <span className="h-px w-8 bg-cyan" /> {tr(c.eyebrow, locale)}
            </p>
            <h1 className="relative font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
              {tr(c.title, locale)} <span className="text-gradient">{tr(c.titleAccent, locale)}</span>
            </h1>
            <p className="relative mt-6 text-lg leading-relaxed text-white/75">{tr(c.intro, locale)}</p>
          </Reveal>
        </div>
      </div>
      <div className="mx-auto -mt-20 grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-3">
        {c.cards.map((card, i) => (
          <ImageCard
            as="h2"
            key={i}
            delay={i * 100}
            img={card.image.src}
            alt={alt(card.image, locale)}
            flipRtl={card.image.flip}
            title={tr(card.title, locale)}
            body={tr(card.body, locale)}
            chips={card.chips.map((x) => tr(x, locale))}
          />
        ))}
      </div>
    </section>
  );
}
