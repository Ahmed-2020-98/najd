import type { Metadata } from "next";
import "./globals.css";
import { NajdMark } from "@/components/brand";
import { plexArabic } from "./(ar)/fonts";
import { inter, spaceGrotesk } from "./(en)/fonts";

export const metadata: Metadata = { title: "Page not found | الصفحة غير موجودة" };

const COPY = [
  { lang: "ar", dir: "rtl", title: "الصفحة غير موجودة", body: "الرابط غير صحيح، أو أن الصفحة نُقلت إلى عنوان آخر.", home: ["/ar", "الصفحة الرئيسية"], contact: ["/ar/contact", "تواصل معنا"] },
  { lang: "en", dir: "ltr", title: "Page not found", body: "The link is wrong, or the page has moved to another address.", home: ["/", "Home page"], contact: ["/contact", "Contact us"] },
];

/** 404 for any unknown address. It can't know the visitor's language, so it speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${plexArabic.variable} antialiased`}>
      <body>
        <main className="mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center gap-12 px-5 py-16 sm:px-8">
          <NajdMark className="h-16 w-16" />
          <div className="grid gap-12 md:grid-cols-2">
            {COPY.map((c) => (
              <div key={c.lang} lang={c.lang} dir={c.dir} className={c.lang === "ar" ? "lang-ar md:order-2" : ""}>
                <div className="theme-dark">
                  <h1 className="font-display text-4xl font-bold text-white rtl:leading-[1.3]">{c.title}</h1>
                  <p className="mt-4 text-lg leading-relaxed text-steel">{c.body}</p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <a href={c.home[0]} className="rounded-full bg-cyan px-7 py-3.5 font-semibold text-ink transition hover:bg-white">{c.home[1]}</a>
                    <a href={c.contact[0]} className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan hover:text-cyan">{c.contact[1]}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
