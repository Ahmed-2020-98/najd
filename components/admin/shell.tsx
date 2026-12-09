import { ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/(admin)/admin/actions";
import { NajdMark } from "@/components/brand";
import { getCurrentUser } from "@/lib/admin/api";
import { MobileSidebar, SidebarNav, type NavItem } from "./nav-link";

type User = Awaited<ReturnType<typeof getCurrentUser>>;

/** Reads the session, so it must render inside a Suspense boundary. */
export async function AdminShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const nav: NavItem[] = [
    { href: "/admin", label: "محتوى الموقع", icon: "content" },
    { href: "/admin/seo", label: "عناوين الصفحات (SEO)", icon: "seo" },
    { href: "/admin/media", label: "مكتبة الصور", icon: "media" },
    ...(user.role === "admin" ? [{ href: "/admin/users", label: "المستخدمون", icon: "users" } as NavItem] : []),
  ];

  return (
    <div className="min-h-screen lg:ps-64">
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 lg:block">
        <Sidebar nav={nav} user={user} />
      </aside>

      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <MobileSidebar>
            <Sidebar nav={nav} user={user} />
          </MobileSidebar>
          <Link href="/admin" className="flex items-center gap-2 font-semibold lg:hidden">
            <NajdMark className="h-7 w-7" />
            لوحة التحكم
          </Link>
          <a
            href="/ar"
            target="_blank"
            rel="noreferrer"
            className="ms-auto inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-medium shadow-xs transition hover:border-primary hover:text-primary"
          >
            <ExternalLink className="h-4 w-4" />
            <span className="hidden sm:inline">عرض الموقع</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

function Sidebar({ nav, user }: { nav: NavItem[]; user: User }) {
  const initial = (user.name || "?").trim().charAt(0);
  return (
    <div className="admin-grid flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <Link href="/admin" className="flex items-center gap-3 border-b border-sidebar-border px-5 py-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
          <NajdMark className="h-7 w-7" />
        </span>
        <span className="leading-tight">
          <span className="block font-bold text-white">نجد للروبوتات</span>
          <span className="block text-xs text-sidebar-foreground/70">لوحة التحكم</span>
        </span>
      </Link>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-sidebar-foreground/50">القائمة</p>
        <SidebarNav items={nav} />
      </div>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4b5eaa] to-[#29c8ff] text-sm font-bold text-white">
            {initial}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm font-semibold text-white">{user.name}</span>
            <span className="block text-xs text-sidebar-foreground/70">{user.role === "admin" ? "مدير" : "محرّر"}</span>
          </span>
          <form action={logout}>
            <button type="submit" className="rounded-md p-2 text-sidebar-foreground/70 transition hover:bg-white/10 hover:text-white" aria-label="تسجيل الخروج" title="تسجيل الخروج">
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function AdminLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center gap-3 text-muted-foreground">
      <NajdMark className="h-8 w-8 animate-pulse" />
      جارٍ التحميل…
    </div>
  );
}
