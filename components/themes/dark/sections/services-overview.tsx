import Image from "next/image";
import Link from "next/link";
import type { SectionProps } from "@/lib/content";
import { href, tr, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/dark/section-heading";
import { Arrow } from "@/components/ui/arrow";
import { alt, customImage, darkSrc, flip } from "@/components/ui/cms-image";

export function ServicesOverview({ c, locale, learnMore }: SectionProps<"servicesOverview"> & { learnMore: string }) {
  return (
    <section className="relative bg-ink-2 py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={tr(c.eyebrow, locale)}
          title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />}
          intro={tr(c.intro, locale)}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 90}>
              <Link
                href={href(it.href, locale)}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink transition duration-500 hover:-translate-y-1 hover:border-cyan/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {it.product ? (
                    <>
                      <Image src="/assets/img/e5-studio.webp" alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover object-bottom" />
                      <Image src={it.image.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-contain p-8 drop-shadow-[0_20px_25px_rgba(0,0,0,0.5)] transition duration-700 group-hover:scale-105" />
                    </>
                  ) : (
                    <div className={`absolute inset-0 ${flip(it.image)}`}>
                      <Image src={darkSrc(it.image)} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-white">{tr(it.title, locale)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{tr(it.body, locale)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                    {learnMore}
                    <Arrow className="h-4 w-4" />
                  </span>
                </div>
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
    <section className="relative overflow-hidden bg-ink py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
            <span className="h-px w-8 bg-cyan" /> {tr(c.eyebrow, locale)}
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            <Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel">{tr(c.body, locale)}</p>
          <Link href={href("/about", locale)} className="mt-8 inline-flex rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-cyan hover:text-cyan">
            {tr(c.cta, locale)}
          </Link>
        </Reveal>
        {customImage(c.image) ? (
          <Reveal delay={150} className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-cyan/15 blur-3xl" />
            <div className={`group relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-ink-2 ${flip(c.image)}`}>
              <Image src={darkSrc(c.image)} alt={alt(c.image, locale)} fill sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover transition duration-1000 group-hover:scale-105" />
            </div>
          </Reveal>
        ) : (
          <Reveal delay={150} className="relative mx-auto w-52 sm:w-64">
            <div className="absolute inset-8 rounded-full bg-cyan/25 blur-3xl" />
            <Image src="/assets/img/h3-emblem.webp" alt={locale === "ar" ? "شعار نجد للروبوتات" : "Najd Robotics emblem"} width={1000} height={1000} sizes="256px" className="relative animate-float" />
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Closing call to action on every page except Contact. */
export function ContactCta({ c, locale, background }: SectionProps<"contactCta"> & { background: { src: string; flip?: boolean } }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24">
      <div className={`absolute inset-0 -z-20 ${flip(background)}`}>
        <Image src={background.src} alt="" fill sizes="100vw" className="object-cover object-bottom opacity-70" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30 rtl:bg-gradient-to-l" />
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
          <Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />
        </h2>
        <Link href={href("/contact", locale)} className="rounded-full bg-cyan px-8 py-4 font-semibold text-ink shadow-[0_0_40px_-8px_rgba(41,200,255,0.8)] transition hover:bg-white">
          {tr(c.cta, locale)}
        </Link>
      </Reveal>
    </section>
  );
}

export type { Locale };
