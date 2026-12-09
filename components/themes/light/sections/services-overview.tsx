import Image from "next/image";
import Link from "next/link";
import type { SectionProps } from "@/lib/content";
import { href, tr, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { Arrow } from "@/components/ui/arrow";
import { BrandEmblem } from "@/components/ui/brand-emblem";
import { PrimaryButton, TextLink } from "@/components/ui/buttons";
import { DataHead, Reticle } from "@/components/ui/chamfer-card";
import { Photo } from "@/components/ui/photo";
import { alt, customImage, flip } from "@/components/ui/cms-image";

/** Light backdrop for cut-out product photos. */
export const productBackdrop = "bg-[radial-gradient(ellipse_at_50%_75%,#ffffff_0%,#eef0f8_55%,#e3e6ef_100%)]";

export function ServicesOverview({ c, locale, learnMore }: SectionProps<"servicesOverview"> & { learnMore: string }) {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={tr(c.eyebrow, locale)}
          title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
          intro={tr(c.intro, locale)}
        />
        <div className="dim-siblings mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 90} className="lift group relative">
              <Reticle />
              <Link href={href(it.href, locale)} className="chamfer block h-full bg-line p-px">
                <span className="chamfer flex h-full flex-col bg-white">
                  <DataHead code={`0${i + 1}`} />
                  <span className={`relative block aspect-[16/10] overflow-hidden border-b border-line ${it.product ? productBackdrop : "bg-paper"}`}>
                    {it.product ? (
                      <Image src={it.image.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-contain p-8 transition duration-700 group-hover:scale-105" />
                    ) : (
                      <Photo src={it.image.src} alt="" flip={it.image.flip} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                    )}
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="font-display text-xl font-bold text-ink">{tr(it.title, locale)}</span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{tr(it.body, locale)}</span>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo">
                      {learnMore}
                      <Arrow className="h-4 w-4" />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Slim brand-story strip for the home page, linking to the full About page. */
export function AboutTeaser({ c, locale }: SectionProps<"aboutTeaser">) {
  return (
    <section className="relative border-b border-line bg-paper py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
            <span className="tabular text-indigo">01</span>
            <span className="h-px w-8 bg-indigo/40" />
            <span className="text-muted">{tr(c.eyebrow, locale)}</span>
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-5xl rtl:leading-[1.3]">
            <Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{tr(c.body, locale)}</p>
          <div className="mt-8">
            <TextLink href={href("/about", locale)}>{tr(c.cta, locale)}</TextLink>
          </div>
        </Reveal>
        {customImage(c.image) ? (
          <Reveal delay={150} className="mx-auto w-full max-w-sm">
            <div className="group lift relative">
              <div className="chamfer chamfer-lg relative aspect-square overflow-hidden border border-line bg-paper-2">
                <Photo src={c.image.src} alt={alt(c.image, locale)} flip={c.image.flip} sizes="(min-width: 1024px) 24rem, 90vw" />
              </div>
              <Reticle />
            </div>
          </Reveal>
        ) : (
          <Reveal delay={150} className="mx-auto w-48 sm:w-60">
            <BrandEmblem />
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Closing call to action for the home page: a navy band, the one dark moment before the footer. */
export function ContactCta({ c, locale, background }: SectionProps<"contactCta"> & { background: { src: string; flip?: boolean } }) {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="chamfer chamfer-lg relative isolate overflow-hidden bg-ink">
          <div className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgb(107_124_196/0.18)_1px,transparent_1px),linear-gradient(90deg,rgb(107_124_196/0.18)_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="grid items-stretch lg:grid-cols-[1.25fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <span className="mb-8 block h-1 w-14 bg-cyan" aria-hidden="true" />
              <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl rtl:leading-[1.3]">
                {tr(c.title, locale)} <span className="text-cyan">{tr(c.titleAccent, locale)}</span>
              </h2>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <PrimaryButton href={href("/contact", locale)} tone="dark">{tr(c.cta, locale)}</PrimaryButton>
              </div>
            </div>
            <div className="relative min-h-64 lg:min-h-full">
              <div className={`absolute inset-0 ${flip(background)}`}>
                <Image src={background.src} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-80 mix-blend-luminosity" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent rtl:bg-gradient-to-l" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export type { Locale };
