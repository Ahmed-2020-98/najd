import type { Metadata } from "next";
import { getContent, type PageSlug } from "@/lib/content";
import { href, tr, type Locale } from "@/lib/i18n";
import { DEPLOY_URL, PAGE_PATHS } from "@/lib/site";
import { JsonLd } from "./json-ld";
import * as D from "./themes/dark/sections";
import * as L from "./themes/light/sections";
import { Themed } from "./themed";

/** Title, description, hreflang alternates and share card for a page, from the CMS. */
export async function pageMetadata(slug: PageSlug, locale: Locale): Promise<Metadata> {
  const { pages } = await getContent();
  const meta = pages[slug];
  const path = PAGE_PATHS[slug];
  const title = tr(meta.title, locale);
  const description = tr(meta.description, locale);
  return {
    title: slug === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: href(path, locale),
      languages: { en: href(path, "en"), ar: href(path, "ar"), "x-default": href(path, "en") },
    },
    openGraph: {
      type: "website",
      siteName: locale === "ar" ? "نجد للروبوتات" : "Najd Robotics",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      title,
      description,
      images: [{ url: `${DEPLOY_URL}/${locale === "ar" ? "og-ar" : "og"}.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image" },
  };
}

type P = { locale: Locale };
type Sections = Awaited<ReturnType<typeof getContent>>["sections"];
type Lib = typeof D;

/** Each page's section list, written once and rendered with both designs. */
const PAGES = {
  home: (s: Sections, locale: Locale, X: Lib) => (
    <>
      {s.hero && <X.Hero c={s.hero} locale={locale} />}
      {s.aboutTeaser && <X.AboutTeaser c={s.aboutTeaser} locale={locale} />}
      {s.servicesOverview && s.site && <X.ServicesOverview c={s.servicesOverview} locale={locale} learnMore={tr(s.site.learnMore, locale)} />}
      {s.clients && <X.Clients c={s.clients} locale={locale} />}
    </>
  ),
  about: (s: Sections, locale: Locale, X: Lib) => (
    <div className="pt-10">
      {s.about && <X.About c={s.about} locale={locale} />}
      {s.values && <X.Values c={s.values} locale={locale} />}
      {s.why && <X.Why c={s.why} locale={locale} />}
    </div>
  ),
  services: (s: Sections, locale: Locale, X: Lib) => (
    <>
      {s.services && <X.Services c={s.services} locale={locale} />}
      {s.robotics && <X.Robotics c={s.robotics} locale={locale} />}
    </>
  ),
  "tank-inspection": (s: Sections, locale: Locale, X: Lib) => <div className="pt-10">{s.tankInspection && <X.TankInspection c={s.tankInspection} locale={locale} />}</div>,
  pipeline: (s: Sections, locale: Locale, X: Lib) => (s.pipeline ? <X.Pipeline c={s.pipeline} locale={locale} /> : null),
  "tank-cleaning": (s: Sections, locale: Locale, X: Lib) => <div className="pt-10">{s.tankCleaning && <X.TankCleaning c={s.tankCleaning} locale={locale} />}</div>,
  equipment: (s: Sections, locale: Locale, X: Lib) => <div className="pt-10">{s.equipment && <X.Equipment c={s.equipment} locale={locale} />}</div>,
  surveying: (s: Sections, locale: Locale, X: Lib) => (s.surveying ? <X.Surveying c={s.surveying} locale={locale} /> : null),
  contact: (s: Sections, locale: Locale, X: Lib) => (
    <div className="pt-10">{s.contact && s.site && <X.Contact c={s.contact} locale={locale} channels={s.site.channels} />}</div>
  ),
} satisfies Record<PageSlug, (s: Sections, locale: Locale, X: Lib) => React.ReactNode>;

async function render(slug: PageSlug, locale: Locale) {
  const { sections } = await getContent();
  const page = (X: Lib) => (
    <>
      {PAGES[slug](sections, locale, X)}
      {/* Every page ends with a way to get in touch; the contact page already is one. */}
      {slug !== "contact" && sections.contactCta && (
        <X.ContactCta c={sections.contactCta} locale={locale} background={sections.contact?.background ?? { src: "/assets/img/l2-contact-skyline.webp", flip: true }} />
      )}
    </>
  );
  return (
    <>
      <JsonLd slug={slug} locale={locale} />
      <Themed dark={page(D)} light={page(L as unknown as Lib)} />
    </>
  );
}

export const HomePage = ({ locale }: P) => render("home", locale);
export const AboutPage = ({ locale }: P) => render("about", locale);
export const ServicesPage = ({ locale }: P) => render("services", locale);
export const TankInspectionPage = ({ locale }: P) => render("tank-inspection", locale);
export const PipelinePage = ({ locale }: P) => render("pipeline", locale);
export const TankCleaningPage = ({ locale }: P) => render("tank-cleaning", locale);
export const EquipmentPage = ({ locale }: P) => render("equipment", locale);
export const SurveyingPage = ({ locale }: P) => render("surveying", locale);
export const ContactPage = ({ locale }: P) => render("contact", locale);
