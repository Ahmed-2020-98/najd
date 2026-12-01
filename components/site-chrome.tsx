import { getContent } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";
import { Header } from "./header";
import { Footer } from "./sections/contact";

/** Header + page + footer, with navigation labels from the CMS. */
export async function SiteChrome({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { sections } = await getContent();
  const site = sections.site;
  if (!site) return <main>{children}</main>;
  return (
    <>
      <Header
        locale={locale}
        nav={site.nav.map((n) => ({ href: n.href, label: tr(n.label, locale) }))}
        homeLabel={tr(site.homeLabel, locale)}
        contactLabel={tr(site.contactLabel, locale)}
        ctaLabel={tr(site.requestCta, locale)}
      />
      <main>{children}</main>
      <Footer site={site} locale={locale} />
    </>
  );
}
