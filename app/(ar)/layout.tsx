import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { SiteChrome } from "@/components/site-chrome";

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.najdrobotics.com"),
  title: { default: "نجد للروبوتات", template: "%s | نجد للروبوتات" },
  openGraph: {
    title: "نجد للروبوتات — أكثر أماناً. أكثر ذكاءً. أكثر دقة.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#060a1c" };

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${plexArabic.variable} lang-ar antialiased`}>
      <body className="min-h-screen overflow-x-hidden">
        <SiteChrome locale="ar">{children}</SiteChrome>
      </body>
    </html>
  );
}
