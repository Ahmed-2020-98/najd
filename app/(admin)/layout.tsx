import type { Metadata } from "next";
import { Alexandria, Archivo } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./admin.css";

const alexandria = Alexandria({ variable: "--font-alexandria", subsets: ["arabic", "latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "لوحة التحكم | نجد للروبوتات", template: "%s | لوحة التحكم" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${alexandria.variable} ${archivo.variable} antialiased`}>
      <body className="min-h-screen bg-background">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
