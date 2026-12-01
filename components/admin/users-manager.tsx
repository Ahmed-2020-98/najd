"use client";

import { Trash2, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { createUser, deleteUser, updateUser } from "@/app/(admin)/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Role = "admin" | "editor";
type UserRow = { id: number; name: string; email: string; role: Role };

const ROLE_NAME: Record<Role, string> = { admin: "مدير", editor: "محرّر" };

export function UsersManager({ users, meId }: { users: UserRow[]; meId: number }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "editor" as Role });

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, msg: string, after?: () => void) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) return void toast.error(r.error ?? "حدث خطأ");
      toast.success(msg);
      after?.();
      router.refresh();
    });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">المستخدمون</h1>
        <p className="mt-1 text-muted-foreground">
          <strong>المدير</strong> يعدّل وينشر ويدير المستخدمين ويُخفي الأقسام. <strong>المحرّر</strong> يعدّل وينشر المحتوى فقط.
        </p>
      </div>
      <Card>
        <CardContent className="divide-y p-0">
          {users.map((u) => (
            <div key={u.id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="me-auto">
                <p className="font-medium">
                  {u.name} {u.id === meId && <span className="text-xs text-muted-foreground">(أنت)</span>}
                </p>
                <p dir="ltr" className="text-end text-sm text-muted-foreground sm:text-start">{u.email}</p>
              </div>
              <Badge variant={u.role === "admin" ? "default" : "secondary"}>{ROLE_NAME[u.role]}</Badge>
              {u.id !== meId && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pending}
                    onClick={() => {
                      const role: Role = u.role === "admin" ? "editor" : "admin";
                      run(() => updateUser(u.id, { role }), `أصبح ${u.name} ${ROLE_NAME[role]}`);
                    }}
                  >
                    اجعله {u.role === "admin" ? "محرّراً" : "مديراً"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    aria-label="حذف المستخدم"
                    disabled={pending}
                    onClick={() => confirm(`حذف ${u.name}؟ لا يمكن التراجع.`) && run(() => deleteUser(u.id), "تم حذف المستخدم")}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">إضافة مستخدم</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              run(() => createUser(form), "تمت إضافة المستخدم", () => setForm({ name: "", email: "", password: "", role: "editor" }));
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="u-name">الاسم</Label>
              <Input id="u-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-email">البريد الإلكتروني</Label>
              <Input id="u-email" type="email" dir="ltr" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-pass">كلمة المرور (10 أحرف على الأقل)</Label>
              <Input id="u-pass" type="password" dir="ltr" minLength={10} required autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="u-role">الصلاحية</Label>
              <select id="u-role" className="h-9 w-full rounded-md border bg-background px-3 text-sm" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>
                <option value="editor">محرّر</option>
                <option value="admin">مدير</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={pending}>
                <UserPlus className="h-4 w-4" /> إضافة
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
