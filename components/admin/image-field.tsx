"use client";

import { ImagePlus, Upload } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { listMedia, uploadMedia, type MediaItem } from "@/app/(admin)/admin/actions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { BilingualField } from "./json-form";

type Img = { src: string; srcDark?: string; alt?: { en: string; ar?: string }; flip?: boolean; width?: number; height?: number; [k: string]: unknown };

/** Preview a stored src: site assets are relative to Next.js, uploads live on the API host. */
export const previewSrc = (src: string, mediaBase: string) => (src.startsWith("/storage/") ? `${mediaBase}${src}` : src);

export function ImageField({ label, value, mediaBase, onChange }: { label: string; value: Img; mediaBase: string; onChange: (v: Img) => void }) {
  const [open, setOpen] = useState(false);
  const [openDark, setOpenDark] = useState(false);
  return (
    <fieldset className="space-y-3 rounded-xl border bg-secondary/40 p-3 sm:p-4">
      <legend className="px-1 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap items-start gap-4">
        <button type="button" onClick={() => setOpen(true)} className="group relative aspect-video w-full max-w-xs overflow-hidden rounded-lg border bg-[#0b1437]/5 sm:w-64">
          {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary uploads */}
          <img src={previewSrc(value.src, mediaBase)} alt="" className="h-full w-full object-contain transition duration-300 group-hover:scale-105" />
          <span className="absolute inset-0 flex items-center justify-center gap-1.5 bg-[#0b1437]/60 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            <ImagePlus className="h-4 w-4" /> تغيير الصورة
          </span>
        </button>
        <div className="space-y-2">
          <p dir="ltr" className="max-w-xs truncate text-xs text-muted-foreground">{value.src}</p>
          <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
            <ImagePlus className="h-4 w-4" /> تغيير الصورة
          </Button>
          {"flip" in value && (
            <div className="flex items-center gap-2 pt-1">
              <Switch id={`flip-${value.src}`} checked={!!value.flip} onCheckedChange={(flip) => onChange({ ...value, flip })} />
              <Label htmlFor={`flip-${value.src}`} className="text-sm font-normal">
                اقلبها أفقياً في النسخة العربية
              </Label>
            </div>
          )}
        </div>
      </div>
      {"srcDark" in value && (
        <div className="flex flex-wrap items-start gap-4 border-t pt-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
          <img src={previewSrc(value.srcDark || value.src, mediaBase)} alt="" className="aspect-video w-full max-w-xs rounded-lg border bg-neutral-900 object-contain sm:w-64" />
          <div className="space-y-2">
            <p className="text-sm font-medium">صورة الوضع الداكن (Dark mode image)</p>
            <p className="max-w-xs text-xs text-muted-foreground">تظهر في التصميم الداكن بدلاً من الصورة الأساسية. اتركها فارغة لاستخدام نفس الصورة.</p>
            <div className="flex gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setOpenDark(true)}>
                <ImagePlus className="h-4 w-4" /> تغيير صورة الداكن
              </Button>
              {value.srcDark && (
                <Button type="button" variant="ghost" size="sm" onClick={() => onChange({ ...value, srcDark: "" })}>
                  استخدم نفس الصورة
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
      <MediaPicker
        open={openDark}
        onOpenChange={setOpenDark}
        mediaBase={mediaBase}
        onPick={(m) => {
          onChange({ ...value, srcDark: m.src });
          setOpenDark(false);
        }}
      />
      {value.alt && <BilingualField hint={false} label="وصف الصورة لقارئات الشاشة (Alt text)" value={value.alt} onChange={(alt) => onChange({ ...value, alt })} />}
      <MediaPicker
        open={open}
        onOpenChange={setOpen}
        mediaBase={mediaBase}
        onPick={(m) => {
          onChange({ ...value, src: m.src, ...(value.width !== undefined && m.width ? { width: m.width, height: m.height ?? value.height } : {}) });
          setOpen(false);
        }}
      />
    </fieldset>
  );
}

export function MediaPicker({ open, onOpenChange, mediaBase, onPick }: { open: boolean; onOpenChange: (o: boolean) => void; mediaBase: string; onPick: (m: MediaItem) => void }) {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [pending, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () =>
    start(async () => {
      const r = await listMedia();
      if (r.ok) setItems(r.data ?? []);
      else toast.error(r.error);
    });

  const upload = (file: File) =>
    start(async () => {
      const fd = new FormData();
      fd.append("file", file);
      const r = await uploadMedia(fd);
      if (!r.ok || !r.data) return void toast.error(r.ok ? "فشل الرفع" : r.error);
      toast.success("تم رفع الصورة");
      onPick(r.data);
    });

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (o && items === null) load();
      }}
    >
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>اختر صورة</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
          <Button type="button" disabled={pending} onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> رفع صورة جديدة
          </Button>
          <span className="text-xs text-muted-foreground">JPG أو PNG أو WebP أو AVIF، حتى 8 ميجابايت</span>
        </div>
        <div className="grid max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-4">
          {items === null || pending ? (
            <p className="col-span-full py-8 text-center text-sm text-muted-foreground">جارٍ التحميل…</p>
          ) : items.length === 0 ? (
            <p className="col-span-full py-8 text-center text-sm text-muted-foreground">لا توجد صور مرفوعة بعد.</p>
          ) : (
            items.map((m) => (
              <button key={m.id} type="button" onClick={() => onPick(m)} className="overflow-hidden rounded-md border text-start hover:border-primary">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail */}
                <img src={previewSrc(m.src, mediaBase)} alt="" className="aspect-video w-full bg-muted object-cover" />
                <span dir="ltr" className="block truncate px-2 py-1 text-xs">{m.original_name}</span>
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
