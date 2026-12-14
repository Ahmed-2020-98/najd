import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import seed from "@/content/seed.json";

type Seed = typeof seed;
export type Sections = Seed["sections"];
export type SectionKey = keyof Sections;
/** A section is null when an admin hid it in the dashboard. */
export type Content = {
  sections: { [K in SectionKey]: Sections[K] | null };
  pages: Seed["pages"];
  source: "cms" | "fallback";
};

export type ImageField = { src: string; srcDark?: string; alt?: { en: string; ar?: string }; flip?: boolean; width?: number; height?: number };

const API = process.env.CMS_API_URL?.replace(/\/$/, "");

/**
 * Site content from the Laravel API, cached and tagged "content" so a publish in
 * the dashboard can refresh it. Falls back to the bundled seed file whenever the
 * API is not configured or unreachable, so the site always renders.
 */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag("content");
  cacheLife("hours");

  const fallback: Content = { sections: seed.sections, pages: seed.pages, source: "fallback" };
  if (!API) return fallback;

  try {
    const res = await fetch(`${API}/api/content`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return fallback;
    const data = (await res.json()) as { sections: Record<string, unknown>; pages: Record<string, unknown> };
    const sections = { ...seed.sections } as Record<string, unknown>;
    for (const key of Object.keys(seed.sections)) {
      // Missing in the CMS -> keep the seed; explicitly null -> hidden by an admin.
      if (!(key in data.sections)) continue;
      const cms = data.sections[key];
      const base = (seed.sections as Record<string, unknown>)[key];
      // Fields added to the seed after a section was saved in the CMS still show up.
      sections[key] =
        cms && typeof cms === "object" && !Array.isArray(cms) && base && typeof base === "object"
          ? { ...(base as object), ...(cms as object) }
          : cms;
    }
    return {
      sections: withMediaHost(sections) as Content["sections"],
      pages: { ...seed.pages, ...(data.pages as Seed["pages"]) },
      source: "cms",
    };
  } catch {
    return fallback;
  }
}

/** Uploaded images are stored as "/storage/uploads/..."; point them at the API host. */
function withMediaHost<T>(node: T): T {
  if (Array.isArray(node)) return node.map(withMediaHost) as T;
  if (node && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = (k === "src" || k === "srcDark") && typeof v === "string" && v.startsWith("/storage/") ? `${API}${v}` : withMediaHost(v);
    }
    return out as T;
  }
  return node;
}

export type PageSlug = keyof Seed["pages"];

/** Props shape for a section component. */
export type SectionProps<K extends SectionKey> = { c: Sections[K]; locale: import("./i18n").Locale };
