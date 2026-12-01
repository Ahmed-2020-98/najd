import { Suspense } from "react";
import Link from "next/link";
import { AdminLoading, AdminShell } from "@/components/admin/shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { adminFetch } from "@/lib/admin/api";
import { SECTION_INFO } from "@/lib/admin/labels";

export const metadata = { title: "المحتوى" };

type Row = { key: string; is_visible: boolean; has_draft: boolean; published_at: string | null; updated_at: string; updated_by: string | null };

export default function AdminHome() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>
        <SectionsList />
      </AdminShell>
    </Suspense>
  );
}

async function SectionsList() {
  const rows = await adminFetch<Row[]>("/admin/sections");
  const groups = new Map<string, Row[]>();
  for (const r of rows) {
    const page = SECTION_INFO[r.key]?.page ?? "أخرى";
    groups.set(page, [...(groups.get(page) ?? []), r]);
  }
  const fmt = new Intl.DateTimeFormat("ar-SA-u-nu-latn", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">محتوى الموقع</h1>
        <p className="mt-1 text-muted-foreground">اختر قسماً لتعديل نصوصه وصوره بالعربية والإنجليزية. التعديلات تُحفظ كمسودة ولا تظهر على الموقع إلا بعد النشر.</p>
      </div>
      {[...groups.entries()].map(([page, items]) => (
        <section key={page} className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground">صفحة: {page}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((r) => (
              <Link key={r.key} href={`/admin/sections/${r.key}`}>
                <Card className="h-full transition hover:border-primary hover:shadow-sm">
                  <CardContent className="flex h-full flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold">{SECTION_INFO[r.key]?.name ?? r.key}</span>
                      <div className="flex shrink-0 gap-1">
                        {r.has_draft && <Badge variant="secondary">مسودة غير منشورة</Badge>}
                        {!r.is_visible && <Badge variant="destructive">مخفي</Badge>}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      آخر تعديل: {fmt.format(new Date(r.updated_at))}
                      {r.updated_by ? ` · ${r.updated_by}` : ""}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
