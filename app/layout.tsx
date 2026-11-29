import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.najdrobotics.com"),
  title: "Najd Robotics | Robotic Inspection, Cleaning & Surveying in Saudi Arabia",
  description:
    "Saudi-based robotics company delivering safer, smarter and more precise industrial inspection, ATEX Zone 0 tank cleaning, pipeline diagnostics and drone surveying.",
  openGraph: {
    title: "Najd Robotics — Safer. Smarter. Precise.",
    description:
      "Robotic and drone inspection, zero-entry tank cleaning, pipeline rehabilitation and LiDAR mapping across the Kingdom.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060a1c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
