import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/shell";
import { SectionEditor } from "@/components/admin/section-editor";
import { adminFetch, API, ApiError, getCurrentUser } from "@/lib/admin/api";
import { SECTION_INFO } from "@/lib/admin/labels";
import { orderLike } from "@/lib/admin/order";
import seed from "@/content/seed.json";

export const metadata = { title: "تعديل القسم" };

type SectionData = { key: string; is_visible: boolean; content: unknown; draft: unknown | null; published_at: string | null };

export default function EditSectionPage({ params }: PageProps<"/admin/sections/[key]">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>
        <Editor params={params} />
      </AdminShell>
    </Suspense>
  );
}

async function Editor({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const [user, section] = await Promise.all([
    getCurrentUser(),
    adminFetch<SectionData>(`/admin/sections/${encodeURIComponent(key)}`).catch((e) => {
      if (e instanceof ApiError && e.status === 404) notFound();
      throw e;
    }),
  ]);
  const info = SECTION_INFO[key];
  const template = (seed.sections as Record<string, unknown>)[key];
  return (
    <SectionEditor
      key={key}
      sectionKey={key}
      name={info?.name ?? key}
      sitePath={info?.path ?? "/"}
      published={orderLike(section.content, template) as never}
      draft={(section.draft === null ? null : orderLike(section.draft, template)) as never}
      isVisible={section.is_visible}
      isAdmin={user.role === "admin"}
      mediaBase={API}
    />
  );
}
