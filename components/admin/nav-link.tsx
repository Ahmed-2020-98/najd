"use client";

import { FileText, Image as ImageIcon, LayoutDashboard, Menu, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const ICONS = { content: LayoutDashboard, seo: FileText, media: ImageIcon, users: Users };
export type NavItem = { href: string; label: string; icon: keyof typeof ICONS };

/** Sidebar navigation with the current page highlighted. */
export function SidebarNav({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {items.map((n) => {
        const active = n.href === "/admin" ? pathname === "/admin" || pathname.startsWith("/admin/sections") : pathname.startsWith(n.href);
        const Icon = ICONS[n.icon];
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              active ? "bg-sidebar-accent font-semibold text-white" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-white"
            }`}
          >
            <span className={`absolute inset-y-2 start-0 w-0.5 rounded-full bg-sidebar-primary transition-opacity ${active ? "opacity-100" : "opacity-0"}`} />
            <Icon className={`h-4.5 w-4.5 ${active ? "text-sidebar-primary" : "text-sidebar-foreground/70 group-hover:text-white"}`} />
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Mobile: a menu button that slides the sidebar in from the right (RTL start). */
export function MobileSidebar({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-card text-foreground lg:hidden"
        aria-label="فتح القائمة"
      >
        <Menu className="h-5 w-5" />
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 lg:hidden" dir="rtl">
            <div className="absolute inset-0 bg-[#0b1437]/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="القائمة"
              className="drawer-in absolute inset-y-0 start-0 w-72 max-w-[85vw] shadow-2xl"
              onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
            >
              <button type="button" onClick={() => setOpen(false)} className="absolute end-3 top-5 z-10 rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white" aria-label="إغلاق القائمة">
                <X className="h-5 w-5" />
              </button>
              {children}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
