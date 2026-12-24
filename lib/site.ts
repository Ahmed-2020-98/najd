import type { PageSlug } from "./content";

/** The site's official address: canonical links, hreflang, sitemap and structured data. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.najdrobotics.com";

/**
 * Where this build is actually served. Share pictures load from here: until the official
 * domain points at this project, that address still answers with the previous website.
 */
export const DEPLOY_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : SITE_URL);

export const PAGE_PATHS: Record<PageSlug, string> = {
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
