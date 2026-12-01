import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/shell";
import { SeoEditor } from "@/components/admin/seo-editor";
import { adminFetch } from "@/lib/admin/api";

export const metadata = { title: "عناوين الصفحات" };

type PageRow = { slug: string; title: { en: string; ar?: string }; description: { en: string; ar?: string } };

export default function SeoPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>
        <SeoList />
      </AdminShell>
    </Suspense>
  );
}

async function SeoList() {
  const pages = await adminFetch<PageRow[]>("/admin/pages");
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">عناوين الصفحات ووصفها (SEO)</h1>
        <p className="mt-1 text-muted-foreground">يظهر العنوان في تبويب المتصفح ونتائج جوجل، ويظهر الوصف تحته في نتائج البحث. التعديل هنا يُنشر مباشرة.</p>
      </div>
      {pages.map((p) => (
        <SeoEditor key={p.slug} slug={p.slug} title={p.title} description={p.description} />
      ))}
    </div>
  );
}
