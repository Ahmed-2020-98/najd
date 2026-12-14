import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { Chips, ImageCard } from "@/components/themes/dark/image-card";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { alt, darkSrc } from "@/components/ui/cms-image";
import { FieldGallery } from "@/components/themes/dark/field-gallery";

export function Robotics({ c, locale }: SectionProps<"robotics">) {
  return (
    <section id="robotics" className="relative overflow-hidden bg-ink-2 py-28 sm:py-36">
      <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow={tr(c.eyebrow, locale)}
          title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
          intro={tr(c.intro, locale)}
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {c.cards.map((card, i) => (
            <ImageCard
              key={i}
              delay={(i % 2) * 100}
              aspect="aspect-[16/10]"
              img={darkSrc(card.image)}
              alt={alt(card.image, locale)}
              flipRtl={card.image.flip}
              title={tr(card.title, locale)}
              body={tr(card.body, locale)}
              chips={card.chips.map((x) => tr(x, locale))}
            />
          ))}
          <Reveal delay={100} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition duration-500 hover:border-cyan/40">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src="/assets/img/e5-studio.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-bottom" />
              <Image
                src={c.venom.image.src}
                alt={alt(c.venom.image, locale)}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-contain p-8 drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)] transition duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="p-7">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{tr(c.venom.title, locale)}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-steel">{tr(c.venom.body, locale)}</p>
              <Chips items={c.venom.chips.map((x) => tr(x, locale))} />
            </div>
          </Reveal>
        </div>
        {c.gallery && (
          <FieldGallery eyebrow={tr(c.fieldEyebrow, locale)} title={tr(c.fieldTitle, locale)} body={tr(c.fieldBody, locale)} images={c.gallery} locale={locale} />
        )}
      </div>
    </section>
  );
}
