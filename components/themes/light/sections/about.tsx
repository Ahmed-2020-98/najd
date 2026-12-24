import { Photo } from "@/components/ui/photo";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { BrandEmblem } from "@/components/ui/brand-emblem";
import { ChamferCard } from "@/components/ui/chamfer-card";
import { alt } from "@/components/ui/cms-image";

export function About({ c, locale }: SectionProps<"about">) {
  return (
    <section id="about" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <SectionHeading
            as="h1"
            index="01"
            eyebrow={tr(c.eyebrow, locale)}
            title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
            intro={tr(c.intro, locale)}
          />
          <Reveal eager delay={150} className="mx-auto w-56 sm:w-72">
            <BrandEmblem />
          </Reveal>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {c.cards.map((card, i) => (
            <ChamferCard key={i} delay={i * 120} code={`A-0${i + 1}`} label={tr(card.tag, locale)}>
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">
                <Photo src={card.image.src} alt={alt(card.image, locale)} flip={card.image.flip} sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <div className="p-7">
                <h2 className="font-display text-2xl font-bold text-ink">{tr(card.title, locale)}</h2>
                {card.paragraphs.map((p, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-muted">
                    {tr(p, locale)}
                  </p>
                ))}
              </div>
            </ChamferCard>
          ))}
        </div>
      </div>
    </section>
  );
}
