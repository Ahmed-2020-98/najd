"use client";

import { Upload } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { listMedia, uploadMedia, type MediaItem } from "@/app/(admin)/admin/actions";
import { Button } from "@/components/ui/button";
import { previewSrc } from "./image-field";

export function MediaLibrary({ mediaBase }: { mediaBase: string }) {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [pending, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listMedia().then((r) => (r.ok ? setItems(r.data ?? []) : toast.error(r.error)));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">مكتبة الصور</h1>
          <p className="mt-1 text-muted-foreground">الصور المرفوعة يمكن اختيارها من أي حقل صورة داخل الأقسام.</p>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            start(async () => {
              const fd = new FormData();
              fd.append("file", f);
              const r = await uploadMedia(fd);
              if (!r.ok || !r.data) return void toast.error(r.ok ? "فشل الرفع" : r.error);
              toast.success("تم رفع الصورة");
              setItems((cur) => [r.data!, ...(cur ?? [])]);
            });
          }}
        />
        <Button disabled={pending} onClick={() => fileRef.current?.click()}>
          <Upload className="h-4 w-4" /> رفع صورة
        </Button>
      </div>
      {items === null ? (
        <p className="text-muted-foreground">جارٍ التحميل…</p>
      ) : items.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">لا توجد صور مرفوعة بعد. صور الموقع الحالية موجودة داخل الأقسام نفسها.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((m) => (
            <figure key={m.id} className="overflow-hidden rounded-lg border bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail */}
              <img src={previewSrc(m.src, mediaBase)} alt="" className="aspect-video w-full bg-muted object-cover" />
              <figcaption dir="ltr" className="space-y-0.5 p-2 text-xs">
                <span className="block truncate font-medium">{m.original_name}</span>
                <span className="text-muted-foreground">
                  {m.width && m.height ? `${m.width}×${m.height} · ` : ""}
                  {Math.round(m.size / 1024)} KB
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
