import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { ThemeScript } from "@/components/theme-script";

// Variable Archivo with the width axis: extra-wide headings, normal-width text.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
// Fonts of the dark design (the previous look).
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.najdrobotics.com"),
  title: { default: "Najd Robotics", template: "%s | Najd Robotics" },
  openGraph: {
    title: "Najd Robotics — Safer. Smarter. Precise.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060a1c" },
  ],
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${archivo.variable} ${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <SiteChrome locale="en">{children}</SiteChrome>
      </body>
    </html>
  );
}
