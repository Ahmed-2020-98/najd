import type { MetadataRoute } from "next";
import { href, locales, type Locale } from "@/lib/i18n";
import { PAGE_PATHS, SITE_URL } from "@/lib/site";

/** Every page in both languages, each listing its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGE_PATHS).flatMap((path) => {
    const url = (locale: Locale) => new URL(href(path, locale), SITE_URL).toString();
    const languages = { en: url("en"), ar: url("ar"), "x-default": url("en") };
    return locales.map((locale) => ({ url: url(locale), alternates: { languages } }));
  });
}
