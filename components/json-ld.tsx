import { getContent, type PageSlug } from "@/lib/content";
import { href, locales, tr, type Locale } from "@/lib/i18n";
import { PAGE_PATHS, SITE_URL } from "@/lib/site";

/** Structured data for search engines: who the company is (home), where the page sits (inner pages). */
export async function JsonLd({ slug, locale }: { slug: PageSlug; locale: Locale }) {
  const { pages, sections } = await getContent();
  const url = (path: string) => new URL(href(path, locale), SITE_URL).toString();
  const contact = (scheme: string) => sections.site?.channels.find((c) => c.href.startsWith(scheme))?.href.slice(scheme.length);
  const names = { name: "Najd Robotics", alternateName: "نجد للروبوتات" };

  const graph =
    slug === "home"
      ? [
          {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            ...names,
            url: SITE_URL,
            logo: `${SITE_URL}/assets/logos/najd-logo.webp`,
            description: tr(pages.home.description, locale),
            telephone: contact("tel:"),
            email: contact("mailto:"),
            areaServed: { "@type": "Country", name: "Saudi Arabia" },
          },
          { "@type": "WebSite", "@id": `${SITE_URL}/#website`, ...names, url: SITE_URL, inLanguage: locales, publisher: { "@id": `${SITE_URL}/#organization` } },
        ]
      : [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: tr(sections.site?.homeLabel ?? names.name, locale), item: url("/") },
              { "@type": "ListItem", position: 2, name: tr(pages[slug].title, locale), item: url(PAGE_PATHS[slug]) },
            ],
          },
        ];

  // "<" is escaped so CMS text can never close the script tag.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
