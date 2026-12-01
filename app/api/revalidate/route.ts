import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";

/**
 * Called by the Laravel backend after content is published, so the site picks up
 * the change without waiting for the hourly refresh.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag("content", "max");
  return Response.json({ ok: true });
}
