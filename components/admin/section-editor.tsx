"use client";

import { ArrowRight, ExternalLink, Eye, EyeOff, Save, Send, Undo2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { discardDraft, publishSection, saveDraft, setVisibility } from "@/app/(admin)/admin/actions";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { countMissingArabic, JsonField, setIn, type Json } from "./json-form";

export function SectionEditor({
  sectionKey,
  name,
  sitePath,
  published,
  draft,
  isVisible,
  isAdmin,
  mediaBase,
}: {
  sectionKey: string;
  name: string;
  sitePath: string;
  published: Json;
  draft: Json | null;
  isVisible: boolean;
  isAdmin: boolean;
  mediaBase: string;
}) {
  const router = useRouter();
  const [doc, setDoc] = useState<Json>(draft ?? published);
  const [savedDoc, setSavedDoc] = useState<Json>(draft ?? published);
  const [hasDraft, setHasDraft] = useState(draft !== null);
  const [visible, setVisible] = useState(isVisible);
  const [pending, start] = useTransition();

  const dirty = useMemo(() => JSON.stringify(doc) !== JSON.stringify(savedDoc), [doc, savedDoc]);
  const missing = useMemo(() => countMissingArabic(doc), [doc]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, success: string, after?: () => void) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) return void toast.error(r.error ?? "حدث خطأ");
      toast.success(success);
      after?.();
      router.refresh();
    });

  return (
    <div className="space-y-6 pb-28">
      <div className="space-y-3">
        <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ArrowRight className="h-4 w-4" /> كل الأقسام
        </Link>
        <div className="rounded-2xl border bg-card p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{name}</h1>
          {hasDraft && <Badge variant="secondary">مسودة غير منشورة</Badge>}
          {!visible && <Badge variant="destructive">مخفي من الموقع</Badge>}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4 text-sm">
          <a href={`/ar${sitePath === "/" ? "" : sitePath}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-secondary-foreground transition hover:bg-primary hover:text-primary-foreground">
            <ExternalLink className="h-4 w-4" /> عرض الصفحة بالعربية
          </a>
          <a href={sitePath} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-secondary-foreground transition hover:bg-primary hover:text-primary-foreground">
            <ExternalLink className="h-4 w-4" /> View in English
          </a>
          {isAdmin && sectionKey !== "site" && (
            <label className="ms-auto inline-flex items-center gap-2 rounded-lg border px-3 py-1.5">
              <Switch
                checked={visible}
                disabled={pending}
                onCheckedChange={(v) => run(() => setVisibility(sectionKey, v), v ? "أصبح القسم ظاهراً على الموقع" : "تم إخفاء القسم من الموقع", () => setVisible(v))}
              />
              {visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />} ظاهر على الموقع
            </label>
          )}
        </div>
        </div>
      </div>

      {missing > 0 && (
        <Alert className="border-amber-500 text-amber-800">
          <AlertDescription>
            يوجد {missing} حقل بدون ترجمة عربية. ستظهر النسخة الإنجليزية مكانها في الموقع العربي حتى تُكمل الترجمة.
          </AlertDescription>
        </Alert>
      )}

      <div className="rounded-2xl border bg-card p-4 shadow-xs sm:p-6">
      <JsonField value={doc} path={[]} mediaBase={mediaBase} onChange={(path, value) => setDoc((d) => setIn(d, path, value))} />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-card/95 shadow-[0_-8px_24px_-12px_rgb(11_20_55/0.25)] backdrop-blur lg:start-64">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
          <span className="me-auto inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className={`h-2 w-2 rounded-full ${dirty ? "bg-amber-500" : hasDraft ? "bg-[#29c8ff]" : "bg-emerald-500"}`} />
            {dirty ? "لديك تغييرات غير محفوظة" : hasDraft ? "المسودة محفوظة ولم تُنشر بعد" : "لا توجد تغييرات"}
          </span>
          {hasDraft && (
            <Button
              variant="ghost"
              disabled={pending}
              onClick={() => {
                if (!confirm("تجاهل المسودة والعودة للنسخة المنشورة؟")) return;
                run(() => discardDraft(sectionKey), "تم تجاهل المسودة", () => {
                  setDoc(published);
                  setSavedDoc(published);
                  setHasDraft(false);
                });
              }}
            >
              <Undo2 className="h-4 w-4" /> تجاهل المسودة
            </Button>
          )}
          <Button
            variant="outline"
            disabled={pending || !dirty}
            onClick={() =>
              run(() => saveDraft(sectionKey, doc), "تم حفظ المسودة (لم تُنشر بعد)", () => {
                setSavedDoc(doc);
                setHasDraft(true);
              })
            }
          >
            <Save className="h-4 w-4" /> حفظ كمسودة
          </Button>
          <Button
            disabled={pending || (!dirty && !hasDraft)}
            onClick={() =>
              run(() => publishSection(sectionKey, doc), "تم النشر على الموقع", () => {
                setSavedDoc(doc);
                setHasDraft(false);
              })
            }
          >
            <Send className="h-4 w-4" /> نشر على الموقع
          </Button>
        </div>
      </div>
    </div>
  );
}
