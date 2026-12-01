import { Suspense } from "react";
import { MediaLibrary } from "@/components/admin/media-library";
import { AdminLoading, AdminShell } from "@/components/admin/shell";
import { API } from "@/lib/admin/api";

export const metadata = { title: "مكتبة الصور" };

export default function MediaPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>
        <MediaLibrary mediaBase={API} />
      </AdminShell>
    </Suspense>
  );
}
