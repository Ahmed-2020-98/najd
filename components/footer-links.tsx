import Link from "next/link";
import type { SectionProps } from "@/lib/content";
import { href, tr, type Locale } from "@/lib/i18n";

/** Page links and contact details at the top of the footer, on navy in both designs. */
export function FooterLinks({ site, locale }: { site: SectionProps<"site">["c"]; locale: Locale }) {
  const pages = [{ href: "/", label: site.homeLabel }, ...site.nav, { href: "/contact", label: site.contactLabel }];
  return (
    <div className="relative mx-auto mb-10 grid max-w-7xl gap-10 border-b border-white/10 px-5 pb-10 pt-12 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
      <nav aria-label={locale === "ar" ? "روابط الصفحات" : "Pages"}>
        <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
          {pages.map((p) => (
            <li key={p.href}>
              <Link href={href(p.href, locale)} className="inline-flex min-h-10 items-center text-sm font-medium text-white/75 transition hover:text-cyan">
                {tr(p.label, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul>
        {site.channels.map((ch) => (
          <li key={ch.href}>
            <a
              href={ch.href}
              {...(ch.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex min-h-10 items-center gap-4 text-sm"
            >
              <span className="w-28 shrink-0 text-steel">{tr(ch.label, locale)}</span>
              <span className="font-semibold text-white transition group-hover:text-cyan" dir={ch.href.startsWith("http") ? undefined : "ltr"}>
                {tr(ch.value, locale)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
