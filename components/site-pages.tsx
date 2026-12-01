import type { Metadata } from "next";
import { getContent, type PageSlug } from "@/lib/content";
import { href, tr, type Locale } from "@/lib/i18n";
import { About } from "./sections/about";
import { Clients } from "./sections/clients";
import { Contact } from "./sections/contact";
import { Equipment } from "./sections/equipment";
import { Hero } from "./sections/hero";
import { Pipeline } from "./sections/pipeline";
import { Robotics } from "./sections/robotics";
import { Services } from "./sections/services";
import { AboutTeaser, ContactCta, ServicesOverview } from "./sections/services-overview";
import { Surveying } from "./sections/surveying";
import { TankCleaning } from "./sections/tank-cleaning";
import { TankInspection } from "./sections/tank-inspection";
import { Values } from "./sections/values";
import { Why } from "./sections/why";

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

export async function HomePage({ locale }: P) {
  const { sections: s } = await getContent();
  return (
    <>
      {s.hero && <Hero c={s.hero} locale={locale} />}
      {s.aboutTeaser && <AboutTeaser c={s.aboutTeaser} locale={locale} />}
      {s.servicesOverview && s.site && <ServicesOverview c={s.servicesOverview} locale={locale} learnMore={tr(s.site.learnMore, locale)} />}
      {s.clients && <Clients c={s.clients} locale={locale} />}
      {s.contactCta && (
        <ContactCta c={s.contactCta} locale={locale} background={s.contact?.background ?? { src: "/assets/img/l2-contact-skyline.webp", flip: true }} />
      )}
    </>
  );
}

export async function AboutPage({ locale }: P) {
  const { sections: s } = await getContent();
  return (
    <div className="pt-10">
      {s.about && <About c={s.about} locale={locale} />}
      {s.values && <Values c={s.values} locale={locale} />}
      {s.why && <Why c={s.why} locale={locale} />}
    </div>
  );
}

export async function ServicesPage({ locale }: P) {
  const { sections: s } = await getContent();
  return (
    <>
      {s.services && <Services c={s.services} locale={locale} />}
      {s.robotics && <Robotics c={s.robotics} locale={locale} />}
    </>
  );
}

export async function TankInspectionPage({ locale }: P) {
  const { sections: s } = await getContent();
  return <div className="pt-10">{s.tankInspection && <TankInspection c={s.tankInspection} locale={locale} />}</div>;
}

export async function PipelinePage({ locale }: P) {
  const { sections: s } = await getContent();
  return s.pipeline ? <Pipeline c={s.pipeline} locale={locale} /> : null;
}

export async function TankCleaningPage({ locale }: P) {
  const { sections: s } = await getContent();
  return <div className="pt-10">{s.tankCleaning && <TankCleaning c={s.tankCleaning} locale={locale} />}</div>;
}

export async function EquipmentPage({ locale }: P) {
  const { sections: s } = await getContent();
  return <div className="pt-10">{s.equipment && <Equipment c={s.equipment} locale={locale} />}</div>;
}

export async function SurveyingPage({ locale }: P) {
  const { sections: s } = await getContent();
  return s.surveying ? <Surveying c={s.surveying} locale={locale} /> : null;
}

export async function ContactPage({ locale }: P) {
  const { sections: s } = await getContent();
  return <div className="pt-10">{s.contact && s.site && <Contact c={s.contact} locale={locale} channels={s.site.channels} />}</div>;
}
