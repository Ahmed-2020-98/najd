"use server";

import { cookies } from "next/headers";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { adminFetch, API, ApiError, SESSION_COOKIE } from "@/lib/admin/api";

export type ActionResult<T = unknown> = { ok: true; data?: T } | { ok: false; error: string };

function fail(e: unknown): { ok: false; error: string } {
  if (e instanceof ApiError) {
    const first = e.errors ? Object.values(e.errors)[0]?.[0] : undefined;
    return { ok: false, error: first ?? e.message };
  }
  // Let Next.js handle redirects thrown inside actions.
  throw e;
}

export async function login(_prev: { error?: string } | undefined, form: FormData): Promise<{ error?: string }> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "أدخل البريد الإلكتروني وكلمة المرور." };
  if (!API) return { error: "لم يتم ضبط عنوان الخادم (CMS_API_URL)." };

  let res: Response;
  try {
    res = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
  } catch {
    return { error: "تعذّر الاتصال بالخادم (Laravel). تأكد أنه يعمل." };
  }
  if (res.status === 429) return { error: "محاولات كثيرة. انتظر دقيقة ثم حاول مرة أخرى." };
  if (!res.ok) return { error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };

  const { token } = (await res.json()) as { token: string };
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logout() {
  try {
    await adminFetch("/auth/logout", { method: "POST" });
  } catch {
    // Token may already be invalid; clear the cookie regardless.
  }
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

export async function saveDraft(key: string, draft: unknown): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/sections/${encodeURIComponent(key)}`, { method: "PUT", body: JSON.stringify({ draft }) });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function publishSection(key: string, draft: unknown): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/sections/${encodeURIComponent(key)}/publish`, { method: "POST", body: JSON.stringify({ draft }) });
    updateTag("content");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function discardDraft(key: string): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/sections/${encodeURIComponent(key)}/discard`, { method: "POST" });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function setVisibility(key: string, isVisible: boolean): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/sections/${encodeURIComponent(key)}/visibility`, { method: "POST", body: JSON.stringify({ is_visible: isVisible }) });
    updateTag("content");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function savePage(slug: string, title: { en: string; ar: string }, description: { en: string; ar: string }): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/pages/${encodeURIComponent(slug)}`, { method: "PUT", body: JSON.stringify({ title, description }) });
    updateTag("content");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export type MediaItem = { id: number; src: string; url: string; original_name: string; width: number | null; height: number | null; size: number };

export async function uploadMedia(form: FormData): Promise<ActionResult<MediaItem>> {
  try {
    const data = await adminFetch<MediaItem>("/admin/media", { method: "POST", body: form });
    return { ok: true, data };
  } catch (e) {
    return fail(e);
  }
}

export async function listMedia(): Promise<ActionResult<MediaItem[]>> {
  try {
    return { ok: true, data: await adminFetch<MediaItem[]>("/admin/media") };
  } catch (e) {
    return fail(e);
  }
}

export async function createUser(input: { name: string; email: string; password: string; role: "admin" | "editor" }): Promise<ActionResult> {
  try {
    await adminFetch("/admin/users", { method: "POST", body: JSON.stringify(input) });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function updateUser(id: number, input: { role?: "admin" | "editor"; password?: string }): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/users/${id}`, { method: "PATCH", body: JSON.stringify(input) });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteUser(id: number): Promise<ActionResult> {
  try {
    await adminFetch(`/admin/users/${id}`, { method: "DELETE" });
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
