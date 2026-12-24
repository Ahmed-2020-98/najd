import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { ImageCard } from "@/components/themes/light/image-card";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferFrame } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";
import { LeadImage } from "@/components/ui/lead-image";

export function Services({ c, locale }: SectionProps<"services">) {
  return (
    <section id="services" className="relative bg-white pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" index="03" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
        <Reveal eager delay={100} className="mt-12">
          <ChamferFrame size="chamfer-lg" className="aspect-[21/9]">
            <div className={`absolute inset-0 ${flip(c.banner)}`}>
              <LeadImage theme="light" src={c.banner.src} alt={alt(c.banner, locale)} fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-left" />
            </div>
          </ChamferFrame>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {c.cards.map((card, i) => (
            <ImageCard
              as="h2"
              key={i}
              code={`S-0${i + 1}`}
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
      </div>
    </section>
  );
}
