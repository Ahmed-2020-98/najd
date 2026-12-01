import type { Metadata } from "next";
import { getContent, type PageSlug } from "@/lib/content";
import { href, tr, type Locale } from "@/lib/i18n";
import * as D from "./themes/dark/sections";
import * as L from "./themes/light/sections";
import { Themed } from "./themed";

const paths: Record<PageSlug, string> = {
  home: "/",
  about: "/about",
  services: "/services",
  "tank-inspection": "/tank-inspection",
  pipeline: "/pipeline",
  "tank-cleaning": "/tank-cleaning",
  equipment: "/equipment",
  surveying: "/surveying",
  contact: "/contact",
};

/** Title, description and hreflang alternates for a page, from the CMS. */
export async function pageMetadata(slug: PageSlug, locale: Locale): Promise<Metadata> {
  const { pages } = await getContent();
  const meta = pages[slug];
  const path = paths[slug];
  const title = tr(meta.title, locale);
  return {
    title: slug === "home" ? { absolute: title } : title,
    description: tr(meta.description, locale),
    alternates: {
      canonical: href(path, locale),
      languages: { en: href(path, "en"), ar: href(path, "ar"), "x-default": href(path, "en") },
    },
    openGraph: { locale: locale === "ar" ? "ar_SA" : "en_US" },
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
      {s.contactCta && <X.ContactCta c={s.contactCta} locale={locale} background={s.contact?.background ?? { src: "/assets/img/l2-contact-skyline.webp", flip: true }} />}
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
  const page = PAGES[slug];
  return <Themed dark={page(sections, locale, D)} light={page(sections, locale, L as unknown as Lib)} />;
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
