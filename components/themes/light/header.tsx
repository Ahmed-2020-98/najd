"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { href as localize, switchLocalePath, type Locale } from "@/lib/i18n";
import { NajdLogo } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { useMobileMenu } from "@/components/use-mobile-menu";

export type NavItem = { href: string; label: string };

export function Header({
  locale,
  nav,
  homeLabel,
  contactLabel,
  ctaLabel,
}: {
  locale: Locale;
  nav: NavItem[];
  homeLabel: string;
  contactLabel: string;
  ctaLabel: string;
}) {
  const { open, button, pathname, close, toggle } = useMobileMenu();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = nav.map((l) => ({ ...l, href: localize(l.href, locale) }));
  const isActive = (h: string) => pathname === h;
  const other: Locale = locale === "en" ? "ar" : "en";
  const switchHref = switchLocalePath(pathname, other);

  const langSwitch = (className = "") => (
    <a
      href={switchHref}
      hrefLang={other}
      lang={other}
      className={`border border-line h-10 items-center px-3 text-sm font-semibold text-ink transition hover:border-indigo hover:text-indigo ${className}`}
    >
      {other === "ar" ? "عربي" : "EN"}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-300 ${
        scrolled || open ? "border-line shadow-[0_1px_0_rgb(15_21_48/0.04)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href={localize("/", locale)} aria-label={homeLabel} onClick={close}>
          <NajdLogo locale={locale} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative px-3 py-2 text-sm font-medium transition hover:text-indigo ${
                isActive(l.href) ? "text-indigo after:absolute after:inset-x-3 after:-bottom-[19px] after:h-0.5 after:bg-indigo" : "nav-line text-ink/75"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle locale={locale} className="border border-line text-ink hover:border-indigo hover:text-indigo [&_svg]:transition-transform [&_svg]:duration-500 hover:[&_svg]:rotate-45" />
          {langSwitch("inline-flex max-[359px]:hidden")}
          <Link
            href={localize("/contact", locale)}
            className="btn-sheen chamfer chamfer-sm hidden bg-indigo px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-deep sm:inline-flex"
          >
            {ctaLabel}
          </Link>
          <button
            ref={button}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav-light"
            aria-label={open ? (locale === "ar" ? "إغلاق القائمة" : "Close menu") : locale === "ar" ? "فتح القائمة" : "Open menu"}
            onClick={toggle}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav-light"
        inert={!open}
        aria-label="Mobile"
        className={`overscroll-contain transition-[max-height] duration-500 xl:hidden ${open ? "max-h-[calc(100dvh-4.5rem)] overflow-y-auto" : "max-h-0 overflow-hidden"}`}
      >
        <ul className="flex flex-col gap-1 px-5 pb-6 pt-2">
          {[{ href: localize("/", locale), label: homeLabel }, ...links, { href: localize("/contact", locale), label: contactLabel }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={close}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`block border-s-2 px-4 py-3 font-display text-lg hover:bg-paper ${isActive(l.href) ? "border-indigo text-indigo" : "border-transparent text-ink"}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="px-4 pt-2 min-[360px]:hidden">{langSwitch("inline-flex")}</li>
        </ul>
      </nav>
    </header>
  );
}
