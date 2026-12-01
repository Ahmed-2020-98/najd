export type Locale = "en" | "ar";
export const locales: Locale[] = ["en", "ar"];

/** A translatable value as stored in the CMS. */
export type T = { en: string; ar?: string };

/** Pick the locale's text, falling back to English when the Arabic is empty. */
export function tr(value: T | string | null | undefined, locale: Locale): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  const v = value[locale];
  return v && v.trim() ? v : value.en ?? "";
}

/** Prefix an internal link with the locale (English lives at the root). */
export function href(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (locale === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

/** The same page in the other language. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const base = pathname === "/ar" ? "/" : pathname.startsWith("/ar/") ? pathname.slice(3) : pathname;
  return href(base, to);
}

export const dir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
