"use client";

import { ArrowDown, ArrowUp, Plus, Trash2, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { fieldLabel } from "@/lib/admin/labels";
import { ImageField } from "./image-field";

export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Obj = { [k: string]: Json };
type Path = (string | number)[];

export const isTr = (v: Json): v is { en: string; ar?: string } =>
  !!v && typeof v === "object" && !Array.isArray(v) && "en" in v && Object.values(v).every((x) => typeof x === "string");

export const isImage = (v: Json): v is Obj & { src: string } =>
  !!v && typeof v === "object" && !Array.isArray(v) && typeof (v as Obj).src === "string";

/** Count translatable fields whose Arabic text is empty while English is filled. */
export function countMissingArabic(v: Json): number {
  if (isTr(v)) return v.en.trim() && !(v.ar ?? "").trim() ? 1 : 0;
  if (Array.isArray(v)) return v.reduce<number>((n, x) => n + countMissingArabic(x), 0);
  if (v && typeof v === "object") return Object.values(v).reduce<number>((n, x) => n + countMissingArabic(x), 0);
  return 0;
}

/** Empty copy of a list item, keeping its structure (used for "Add item"). */
function blank(v: Json): Json {
  if (isTr(v)) return { en: "", ar: "" };
  if (isImage(v)) return { ...v };
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  if (typeof v === "number") return 0;
  if (typeof v === "string") return "";
  return v;
}

export function setIn(root: Json, path: Path, value: Json): Json {
  if (!path.length) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = [...root];
    copy[head as number] = setIn(copy[head as number], rest, value);
    return copy;
  }
  const obj = (root ?? {}) as Obj;
  return { ...obj, [head]: setIn(obj[head as string], rest, value) };
}

type FieldProps = { value: Json; path: Path; onChange: (path: Path, value: Json) => void; mediaBase: string; depth?: number };

export function JsonField({ value, path, onChange, mediaBase, depth = 0 }: FieldProps) {
  const key = path[path.length - 1] ?? "";
  const label = fieldLabel(key);

  if (isTr(value)) return <BilingualField label={label} value={value} onChange={(v) => onChange(path, v)} />;

  if (isImage(value)) return <ImageField label={label} value={value} mediaBase={mediaBase} onChange={(v) => onChange(path, v as Json)} />;

  if (Array.isArray(value)) {
    const sample = value[value.length - 1];
    return (
      <fieldset className="space-y-3 rounded-lg border bg-muted/30 p-3 sm:p-4">
        <legend className="px-1 text-sm font-semibold">
          {label} <span className="font-normal text-muted-foreground">({value.length})</span>
        </legend>
        {value.map((item, i) => (
          <div key={i} className="space-y-3 rounded-md border bg-background p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-muted-foreground">#{i + 1}</span>
              <div className="flex gap-1">
                <Button type="button" variant="ghost" size="icon" aria-label="تحريك لأعلى" disabled={i === 0} onClick={() => onChange(path, move(value, i, i - 1))}>
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button type="button" variant="ghost" size="icon" aria-label="تحريك لأسفل" disabled={i === value.length - 1} onClick={() => onChange(path, move(value, i, i + 1))}>
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="حذف العنصر"
                  className="text-destructive"
                  onClick={() => {
                    if (confirm("حذف هذا العنصر؟ (يمكنك تجاهل المسودة لاحقاً للتراجع)")) onChange(path, value.filter((_, j) => j !== i));
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <JsonField value={item} path={[...path, i]} onChange={onChange} mediaBase={mediaBase} depth={depth + 1} />
          </div>
        ))}
        {sample !== undefined && (
          <Button type="button" variant="outline" size="sm" onClick={() => onChange(path, [...value, blank(sample)])}>
            <Plus className="h-4 w-4" /> إضافة عنصر
          </Button>
        )}
      </fieldset>
    );
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value);
    const body = (
      <div className="space-y-4">
        {entries.map(([k, v]) => (
          <JsonField key={k} value={v} path={[...path, k]} onChange={onChange} mediaBase={mediaBase} depth={depth + 1} />
        ))}
      </div>
    );
    if (!path.length || typeof key === "number") return body;
    return (
      <fieldset className="space-y-3 rounded-lg border p-3 sm:p-4">
        <legend className="px-1 text-sm font-semibold">{label}</legend>
        {body}
      </fieldset>
    );
  }

  if (typeof value === "boolean") {
    return (
      <div className="flex items-center gap-3">
        <Switch checked={value} onCheckedChange={(v) => onChange(path, v)} id={path.join(".")} />
        <Label htmlFor={path.join(".")}>{label}</Label>
      </div>
    );
  }

  if (typeof value === "number") {
    return (
      <div className="space-y-1.5">
        <Label>{label}</Label>
        <Input type="number" dir="ltr" className="max-w-40" value={value} onChange={(e) => onChange(path, Number(e.target.value))} />
      </div>
    );
  }

  const isLink = key === "href";
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Input dir="ltr" value={String(value ?? "")} onChange={(e) => onChange(path, e.target.value)} placeholder={isLink ? "/about  ·  https://…  ·  tel:+966…  ·  mailto:…" : undefined} />
      {isLink && <p className="text-xs text-muted-foreground">روابط الموقع تبدأ بـ / وتُحوَّل تلقائياً للنسخة العربية.</p>}
    </div>
  );
}

function move(list: Json[], from: number, to: number): Json[] {
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export function BilingualField({
  label,
  value,
  onChange,
  hint = true,
}: {
  label: string;
  value: { en: string; ar?: string };
  onChange: (v: { en: string; ar: string }) => void;
  hint?: boolean;
}) {
  const ar = value.ar ?? "";
  const long = Math.max(value.en.length, ar.length) > 70;
  const missing = !!value.en.trim() && !ar.trim();
  const Field = long ? Textarea : Input;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2">
        <Label>{label}</Label>
        {missing && (
          <Badge variant="outline" className="gap-1 border-amber-500 text-amber-700">
            <TriangleAlert className="h-3 w-3" /> الترجمة العربية ناقصة
          </Badge>
        )}
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        <div className="space-y-1">
          <span className="text-xs text-muted-foreground">العربية</span>
          <Field dir="rtl" lang="ar" value={ar} rows={long ? 4 : undefined} onChange={(e) => onChange({ en: value.en, ar: e.target.value })} className={missing ? "border-amber-500" : ""} />
        </div>
        <div className="space-y-1">
          <span className="text-xs text-muted-foreground">English</span>
          <Field dir="ltr" lang="en" value={value.en} rows={long ? 4 : undefined} onChange={(e) => onChange({ en: e.target.value, ar })} />
        </div>
      </div>
      {long && hint && <p className="text-xs text-muted-foreground">لإبراز كلمة باللون الأزرق ضعها بين نجمتين: **API 653**</p>}
    </div>
  );
}
