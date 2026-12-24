import { getContent } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";
import { Header as DarkHeader } from "./themes/dark/header";
import { Footer as DarkFooter } from "./themes/dark/sections/contact";
import { Header as LightHeader } from "./themes/light/header";
import { Footer as LightFooter } from "./themes/light/sections/contact";
import { Themed } from "./themed";

/** Header + page + footer, in both designs (CSS shows the active one). */
export async function SiteChrome({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { sections } = await getContent();
  const site = sections.site;
  if (!site) return <main id="main">{children}</main>;
  const headerProps = {
    locale,
    nav: site.nav.map((n) => ({ href: n.href, label: tr(n.label, locale) })),
    homeLabel: tr(site.homeLabel, locale),
    contactLabel: tr(site.contactLabel, locale),
    ctaLabel: tr(site.requestCta, locale),
  };
  return (
    <>
      <a href="#main" className="sr-only font-[family-name:system-ui] font-semibold focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:bg-cyan focus:px-5 focus:py-3 focus:text-ink">
        {locale === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
      </a>
      <Themed dark={<DarkHeader {...headerProps} />} light={<LightHeader {...headerProps} />} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Themed dark={<DarkFooter site={site} locale={locale} />} light={<LightFooter site={site} locale={locale} />} />
    </>
  );
}
