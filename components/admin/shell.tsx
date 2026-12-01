import { FileText, Globe, Image as ImageIcon, LayoutDashboard, LogOut, Users } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/(admin)/admin/actions";
import { NajdMark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/admin/api";

/** Reads the session, so it must render inside a Suspense boundary. */
export async function AdminShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const nav = [
    { href: "/admin", label: "المحتوى", icon: LayoutDashboard },
    { href: "/admin/seo", label: "عناوين الصفحات (SEO)", icon: FileText },
    { href: "/admin/media", label: "مكتبة الصور", icon: ImageIcon },
    ...(user.role === "admin" ? [{ href: "/admin/users", label: "المستخدمون", icon: Users }] : []),
  ];
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
          <Link href="/admin" className="flex items-center gap-2 font-semibold">
            <NajdMark className="h-8 w-8" />
            <span>لوحة التحكم</span>
          </Link>
          <nav className="hidden flex-1 items-center gap-1 md:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                <n.icon className="h-4 w-4" />
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <a href="/ar" target="_blank" rel="noreferrer" className="hidden items-center gap-1 text-sm text-muted-foreground hover:text-foreground sm:inline-flex">
              <Globe className="h-4 w-4" /> عرض الموقع
            </a>
            <span className="hidden text-sm text-muted-foreground lg:inline">
              {user.name} · {user.role === "admin" ? "مدير" : "محرّر"}
            </span>
            <form action={logout}>
              <Button variant="outline" size="sm" type="submit">
                <LogOut className="h-4 w-4" /> خروج
              </Button>
            </form>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t px-2 py-1 md:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted">
              <n.icon className="h-4 w-4" />
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

export function AdminLoading() {
  return <div className="flex min-h-screen items-center justify-center text-muted-foreground">جارٍ التحميل…</div>;
}
