import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { ImageCard } from "@/components/themes/dark/image-card";
import { PointCloud } from "@/components/point-cloud";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { alt } from "@/components/ui/cms-image";

export function Surveying({ c, locale }: SectionProps<"surveying">) {
  return (
    <section id="surveying" className="relative overflow-hidden bg-ink-2 py-28 sm:py-36">
      <PointCloud theme="dark" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] w-full opacity-80 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="pt-24 sm:pt-40">
          <SectionHeading
            as="h1"
            index="09"
            eyebrow={tr(c.eyebrow, locale)}
            title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
            intro={tr(c.intro, locale)}
          />
        </div>
        <Reveal className="mt-10 flex flex-wrap gap-3">
          {c.tags.map((t, i) => (
            <span key={i} className="glass rounded-full px-4 py-2 text-sm text-white/85">{tr(t, locale)}</span>
          ))}
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {c.cards.map((card, i) => (
            <ImageCard
              as="h2"
              key={i}
              delay={(i % 2) * 120}
              aspect="aspect-[16/10]"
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
