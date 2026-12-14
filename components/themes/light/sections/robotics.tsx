import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Chips, ImageCard } from "@/components/themes/light/image-card";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard } from "@/components/ui/chamfer-card";
import { alt } from "@/components/ui/cms-image";
import { FieldGallery } from "@/components/themes/light/field-gallery";
import { productBackdrop } from "./services-overview";

export function Robotics({ c, locale }: SectionProps<"robotics">) {
  return (
    <section id="robotics" className="relative border-t border-line bg-paper py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="04" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {c.cards.map((card, i) => (
            <ImageCard
              key={i}
              code={`R-0${i + 1}`}
              delay={(i % 2) * 100}
              aspect="aspect-[16/10]"
              img={card.image.src}
              alt={alt(card.image, locale)}
              flipRtl={card.image.flip}
              title={tr(card.title, locale)}
              body={tr(card.body, locale)}
              chips={card.chips.map((x) => tr(x, locale))}
            />
          ))}
          <ChamferCard delay={100} code={`R-0${c.cards.length + 1}`} label="EKOSCAN VENOM">
            <div className={`relative aspect-[16/10] overflow-hidden border-b border-line ${productBackdrop}`}>
              <Image src={c.venom.image.src} alt={alt(c.venom.image, locale)} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-contain p-8 transition duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-bold text-ink">{tr(c.venom.title, locale)}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{tr(c.venom.body, locale)}</p>
              <Chips items={c.venom.chips.map((x) => tr(x, locale))} />
            </div>
          </ChamferCard>
        </div>
        {c.gallery && (
          <FieldGallery eyebrow={tr(c.fieldEyebrow, locale)} title={tr(c.fieldTitle, locale)} body={tr(c.fieldBody, locale)} images={c.gallery} locale={locale} />
        )}
      </div>
    </section>
  );
}
