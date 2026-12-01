import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "../globals.css";
import { SiteChrome } from "@/components/site-chrome";

// Variable Archivo with the width axis: extra-wide headings, normal-width text.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.najdrobotics.com"),
  title: { default: "Najd Robotics", template: "%s | Najd Robotics" },
  openGraph: {
    title: "Najd Robotics — Safer. Smarter. Precise.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${archivo.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">
        <SiteChrome locale="en">{children}</SiteChrome>
      </body>
    </html>
  );
}
