import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "najd_admin";
export const API = (process.env.CMS_API_URL ?? "").replace(/\/$/, "");

export type AdminUser = { id: number; name: string; email: string; role: "admin" | "editor" };

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public errors?: Record<string, string[]>,
  ) {
    super(message);
  }
}

/** Calls the Laravel API with the signed-in user's token. Redirects to login when it is missing or expired. */
export async function adminFetch<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  // Read the session first: it makes every dashboard page request-time (never prerendered).
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // No backend configured yet (e.g. before hosting): the login page explains this.
  if (!API || !token) redirect("/admin/login");

  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData)) headers.set("Content-Type", "application/json");

  let res: Response;
  try {
    res = await fetch(`${API}/api${path}`, { ...init, headers, cache: "no-store" });
  } catch {
    throw new ApiError(503, "تعذّر الاتصال بالخادم (Laravel). تأكد أنه يعمل.");
  }
  if (res.status === 401) redirect("/admin/login?expired=1");
  const body = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, body?.message ?? `Request failed (${res.status})`, body?.errors);
  return body as T;
}

export async function getCurrentUser(): Promise<AdminUser> {
  return adminFetch<AdminUser>("/auth/me");
}
