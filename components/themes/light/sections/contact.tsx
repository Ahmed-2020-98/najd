import Image from "next/image";
import type { SectionProps } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";
import { NajdLogo, SaduPattern } from "@/components/brand";
import { FooterLinks } from "@/components/footer-links";
import { Reveal } from "@/components/reveal";
import { Accent, SectionHeading } from "@/components/themes/light/section-heading";
import { Arrow } from "@/components/ui/arrow";
import { ChamferCard, ChamferFrame } from "@/components/ui/chamfer-card";
import { flip } from "@/components/ui/cms-image";

type Channels = SectionProps<"site">["c"]["channels"];

export function Contact({ c, locale, channels }: SectionProps<"contact"> & { channels: Channels }) {
  return (
    <section id="contact" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading as="h1" index="11" eyebrow={tr(c.eyebrow, locale)} title={<Accent title={tr(c.title, locale)} accent={tr(c.titleAccent, locale)} />} intro={tr(c.body, locale)} />
          <div className="mt-10 space-y-4">
            {channels.map((ch, i) => (
              <ChamferCard key={i} delay={i * 90} code={`0${i + 1}`} label={tr(ch.label, locale)}>
                <a
                  href={ch.href}
                  {...(ch.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center justify-between gap-3 p-5 font-display text-lg font-semibold text-ink transition hover:text-indigo sm:text-xl"
                >
                  <span dir={ch.href.startsWith("tel:") || ch.href.startsWith("mailto:") ? "ltr" : undefined}>{tr(ch.value, locale)}</span>
                  <Arrow />
                </a>
              </ChamferCard>
            ))}
          </div>
        </div>
        <Reveal delay={150} className="self-end">
          <ChamferFrame size="chamfer-lg" className="aspect-[4/3] lg:aspect-[4/5]">
            <div className={`absolute inset-0 ${flip(c.background)}`}>
              <Image src={c.background.src} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-bottom" />
            </div>
          </ChamferFrame>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ site, locale }: { site: SectionProps<"site">["c"]; locale: Locale }) {
  return (
    <footer className="relative overflow-hidden bg-ink">
      <SaduPattern id="sadu-footer" color="#6b7cc4" opacity={0.06} />
      <FooterLinks site={site} locale={locale} />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <NajdLogo locale={locale} tone="dark" />
        <p className="font-display text-sm tracking-[0.3em] text-steel">{tr(site.tagline, locale)}</p>
        <p className="text-sm text-white/60">{tr(site.rights, locale)}</p>
      </div>
    </footer>
  );
}
