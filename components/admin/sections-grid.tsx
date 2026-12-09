"use client";

import { ArrowUpLeft, ExternalLink, ImageOff, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { previewSrc } from "./image-field";

export type SectionCard = {
  key: string;
  name: string;
  page: string;
  path: string;
  isVisible: boolean;
  hasDraft: boolean;
  updatedAt: string;
  updatedBy: string | null;
  thumb: string | null;
};

const fmt = new Intl.DateTimeFormat("ar-SA-u-nu-latn", { dateStyle: "medium", timeStyle: "short" });

/** Searchable, page-grouped grid of the editable site sections. */
export function SectionsGrid({ sections, mediaBase }: { sections: SectionCard[]; mediaBase: string }) {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const map = new Map<string, { path: string; items: SectionCard[] }>();
    for (const s of sections) {
      if (needle && !`${s.name} ${s.page} ${s.key}`.toLowerCase().includes(needle)) continue;
      const g = map.get(s.page) ?? { path: s.path, items: [] };
      g.items.push(s);
      map.set(s.page, g);
    }
    return [...map.entries()];
  }, [q, sections]);

  return (
    <div className="space-y-8">
      <label className="relative block max-w-md">
        <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="ابحث عن قسم أو صفحة…"
          className="h-11 w-full rounded-xl border bg-card ps-10 pe-4 text-sm shadow-xs outline-none transition focus:border-primary focus:ring-3 focus:ring-ring/30"
        />
      </label>

      {groups.length === 0 && <p className="rounded-xl border border-dashed bg-card p-10 text-center text-muted-foreground">لا توجد أقسام مطابقة للبحث.</p>}

      {groups.map(([page, { path, items }]) => (
        <section key={page} className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 className="font-bold">صفحة: {page}</h2>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{items.length}</span>
            <span className="h-px flex-1 bg-border" />
            <a href={`/ar${path === "/" ? "" : path}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary">
              <ExternalLink className="h-3.5 w-3.5" /> عرض الصفحة
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((s) => (
              <Link
                key={s.key}
                href={`/admin/sections/${s.key}`}
                className="group overflow-hidden rounded-xl border bg-card shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                <div className="relative aspect-[16/7] overflow-hidden bg-[#0b1437]">
                  {s.thumb ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={previewSrc(s.thumb, mediaBase)} alt="" loading="lazy" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
                  ) : (
                    <div className="admin-grid flex h-full items-center justify-center text-white/30">
                      <ImageOff className="h-6 w-6" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute end-2 top-2 flex gap-1">
                    {s.hasDraft && <Status tone="amber">مسودة غير منشورة</Status>}
                    {!s.isVisible && <Status tone="red">مخفي</Status>}
                    {!s.hasDraft && s.isVisible && <Status tone="green">منشور</Status>}
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold group-hover:text-primary">{s.name}</p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {fmt.format(new Date(s.updatedAt))}
                      {s.updatedBy ? ` · ${s.updatedBy}` : ""}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Status({ tone, children }: { tone: "amber" | "red" | "green"; children: React.ReactNode }) {
  const cls = {
    amber: "bg-amber-400 text-amber-950",
    red: "bg-red-500 text-white",
    green: "bg-emerald-500/90 text-white",
  }[tone];
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold shadow-sm ${cls}`}>{children}</span>;
}
