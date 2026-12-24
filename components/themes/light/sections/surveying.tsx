import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { ImageCard } from "@/components/themes/light/image-card";
import { PointCloud } from "@/components/point-cloud";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { alt } from "@/components/ui/cms-image";

export function Surveying({ c, locale }: SectionProps<"surveying">) {
  return (
    <section id="surveying" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <PointCloud className="pointer-events-none absolute inset-x-0 top-0 h-[480px] w-full [mask-image:linear-gradient(to_bottom,black_45%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="pt-28 sm:pt-36">
          <SectionHeading as="h1" index="09" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.intro, locale)} />
        </div>
        <Reveal className="mt-10 flex flex-wrap gap-2">
          {c.tags.map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2 border border-line bg-white px-3.5 py-2 text-sm text-ink">
              <svg viewBox="0 0 10 10" className="h-2 w-2 text-cyan-deep" aria-hidden="true">
                <path d="M5 0 10 5 5 10 0 5Z" fill="currentColor" />
              </svg>
              {tr(t, locale)}
            </span>
          ))}
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {c.cards.map((card, i) => (
            <ImageCard
              as="h2"
              key={i}
              code={`M-0${i + 1}`}
              delay={(i % 2) * 110}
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
