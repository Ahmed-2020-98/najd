"use client";

import { useActionState } from "react";
import { NajdMark } from "@/components/brand";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "../actions";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <Card className="w-full max-w-sm border-0 bg-transparent shadow-none ring-0 sm:max-w-md">
      <CardHeader className="items-center text-center">
        <NajdMark className="mx-auto h-14 w-14 lg:hidden" />
        <CardTitle className="text-2xl">تسجيل الدخول</CardTitle>
        <CardDescription>سجّل الدخول لتعديل محتوى الموقع</CardDescription>
      </CardHeader>
      <CardContent>
        {!configured && (
          <Alert className="mb-4">
            <AlertDescription>لوحة التحكم غير متصلة بالخادم بعد. ستعمل بعد رفع الباك اند (Laravel) على الاستضافة وضبط CMS_API_URL.</AlertDescription>
          </Alert>
        )}
        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input id="email" name="email" type="email" dir="ltr" className="h-11" autoComplete="username" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input id="password" name="password" type="password" dir="ltr" className="h-11" autoComplete="current-password" required />
          </div>
          {state?.error && (
            <Alert variant="destructive">
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
          <Button type="submit" className="h-11 w-full text-base" disabled={pending || !configured}>
            {pending ? "جارٍ الدخول…" : "دخول"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
