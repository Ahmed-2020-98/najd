import { Clock, EyeOff, FilePen, LayoutGrid } from "lucide-react";
import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/shell";
import { SectionsGrid, type SectionCard } from "@/components/admin/sections-grid";
import { adminFetch, API } from "@/lib/admin/api";
import { SECTION_INFO } from "@/lib/admin/labels";

export const metadata = { title: "المحتوى" };

type Row = {
  key: string;
  is_visible: boolean;
  has_draft: boolean;
  published_at: string | null;
  updated_at: string;
  updated_by: string | null;
  thumb?: string | null;
};

export default function AdminHome() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>
        <Overview />
      </AdminShell>
    </Suspense>
  );
}

async function Overview() {
  const rows = await adminFetch<Row[]>("/admin/sections");
  const cards: SectionCard[] = rows.map((r) => ({
    key: r.key,
    name: SECTION_INFO[r.key]?.name ?? r.key,
    page: SECTION_INFO[r.key]?.page ?? "أخرى",
    path: SECTION_INFO[r.key]?.path ?? "/",
    isVisible: r.is_visible,
    hasDraft: r.has_draft,
    updatedAt: r.updated_at,
    updatedBy: r.updated_by,
    thumb: r.thumb ?? null,
  }));
  const drafts = cards.filter((c) => c.hasDraft).length;
  const hidden = cards.filter((c) => !c.isVisible).length;
  const latest = rows.reduce<Row | null>((a, r) => (!a || r.updated_at > a.updated_at ? r : a), null);
  const fmt = new Intl.DateTimeFormat("ar-SA-u-nu-latn", { dateStyle: "medium" });

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-[#0b1437] p-6 text-white sm:p-8">
        <div className="admin-grid absolute inset-0" />
        <div className="absolute -top-24 end-0 h-64 w-64 rounded-full bg-[#29c8ff]/20 blur-3xl" />
        <div className="relative">
          <p className="text-sm font-medium text-[#29c8ff]">أهلاً بك في لوحة التحكم</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">محتوى الموقع</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
            اختر قسماً لتعديل نصوصه وصوره بالعربية والإنجليزية. التعديلات تُحفظ كمسودة ولا تظهر على الموقع إلا بعد النشر.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={LayoutGrid} label="أقسام الموقع" value={cards.length} tone="indigo" />
        <Stat icon={FilePen} label="مسودات غير منشورة" value={drafts} tone={drafts ? "amber" : "slate"} />
        <Stat icon={EyeOff} label="أقسام مخفية" value={hidden} tone={hidden ? "red" : "slate"} />
        <Stat icon={Clock} label="آخر تعديل" value={latest ? fmt.format(new Date(latest.updated_at)) : "—"} tone="cyan" small />
      </div>

      <SectionsGrid sections={cards} mediaBase={API} />
    </div>
  );
}

const TONES = {
  indigo: "bg-[#4b5eaa]/10 text-[#4b5eaa]",
  cyan: "bg-[#29c8ff]/15 text-[#0b86b3]",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-600",
  slate: "bg-secondary text-muted-foreground",
};

function Stat({ icon: Icon, label, value, tone, small }: { icon: typeof Clock; label: string; value: string | number; tone: keyof typeof TONES; small?: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-4 shadow-xs">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${TONES[tone]}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className={`truncate font-bold tabular-nums ${small ? "text-sm sm:text-base" : "text-2xl"}`}>{value}</p>
        <p className="truncate text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
