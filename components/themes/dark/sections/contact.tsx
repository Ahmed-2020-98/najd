import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";
import { NajdLogo } from "@/components/brand";
import { FooterLinks } from "@/components/footer-links";
import { Reveal } from "@/components/reveal";
import { Accent } from "@/components/themes/dark/section-heading";
import { Arrow } from "@/components/ui/arrow";
import { flip } from "@/components/ui/cms-image";

type Channels = SectionProps<"site">["c"]["channels"];

export function Contact({ c, locale, channels }: SectionProps<"contact"> & { channels: Channels }) {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ink">
      <div className={`absolute inset-0 -z-20 ${flip(c.background)}`}>
        <Image src={c.background.src} alt="" fill sizes="100vw" className="object-cover object-bottom" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink/20" />
      <div className="mx-auto max-w-7xl px-5 pb-48 pt-28 sm:px-8 sm:pb-64 sm:pt-36">
        <Reveal eager className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
            <span className="h-px w-8 bg-cyan" /> {tr(c.eyebrow, locale)}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl rtl:leading-[1.25]">
            <Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">{tr(c.body, locale)}</p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {channels.map((ch, i) => (
            <Reveal key={i} delay={i * 100}>
              <a
                href={ch.href}
                {...(ch.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass group block rounded-2xl p-6 transition hover:border-cyan/50"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan">{tr(ch.label, locale)}</span>
                <span className="mt-2 flex items-center justify-between gap-3 font-display text-lg font-semibold text-white sm:text-xl">
                  <span dir={ch.href.startsWith("tel:") || ch.href.startsWith("mailto:") ? "ltr" : undefined}>{tr(ch.value, locale)}</span>
                  <Arrow />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer({ site, locale }: { site: SectionProps<"site">["c"]; locale: Locale }) {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <FooterLinks site={site} locale={locale} />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <NajdLogo locale={locale} tone="dark" />
        <p className="font-display text-sm tracking-[0.35em] text-steel">{tr(site.tagline, locale)}</p>
        <p className="text-sm text-white/60">{tr(site.rights, locale)}</p>
      </div>
    </footer>
  );
}
