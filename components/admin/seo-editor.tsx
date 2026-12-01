"use client";

import { Save } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { savePage } from "@/app/(admin)/admin/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PAGE_NAMES } from "@/lib/admin/labels";
import { BilingualField } from "./json-form";

type TrText = { en: string; ar?: string };

export function SeoEditor({ slug, title, description }: { slug: string; title: TrText; description: TrText }) {
  const [t, setT] = useState({ en: title.en, ar: title.ar ?? "" });
  const [d, setD] = useState({ en: description.en, ar: description.ar ?? "" });
  const [pending, start] = useTransition();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{PAGE_NAMES[slug] ?? slug}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <BilingualField label="عنوان الصفحة (Title)" value={t} onChange={setT} />
        <BilingualField label="وصف الصفحة (Description)" value={d} onChange={setD} />
        <Button
          size="sm"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await savePage(slug, t, d);
              if (r.ok) toast.success("تم الحفظ والنشر");
              else toast.error(r.error);
            })
          }
        >
          <Save className="h-4 w-4" /> حفظ ونشر
        </Button>
      </CardContent>
    </Card>
  );
}
