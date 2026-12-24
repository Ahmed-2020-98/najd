import type { Metadata, Viewport } from "next";
import "../globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { ThemeScript } from "@/components/theme-script";
import { SITE_URL } from "@/lib/site";
import { archivo, inter, spaceGrotesk } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Najd Robotics", template: "%s | Najd Robotics" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060a1c" },
  ],
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth" suppressHydrationWarning className={`${archivo.variable} ${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <SiteChrome locale="en">{children}</SiteChrome>
      </body>
    </html>
  );
}
