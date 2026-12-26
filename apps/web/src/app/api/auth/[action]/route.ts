import { NextRequest, NextResponse } from "next/server";
import { sameOrigin } from "@/lib/origin";
import { API_URL, SESSION_COOKIE } from "@/lib/server";

export async function POST(req: NextRequest, { params }: { params: Promise<{ action: string }> }) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { action } = await params;

  if (action === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(SESSION_COOKIE);
    return res;
  }
  if (action !== "login") return NextResponse.json({ error: "Not found" }, { status: 404 });

  const upstream = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: await req.text(),
  }).catch(() => null);

  if (!upstream?.ok) {
    const error =
      upstream?.status === 401 ? "Email or password is incorrect."
      : upstream?.status === 429 ? "Too many attempts. Wait a minute and try again."
      : "The server is not reachable right now.";
    return NextResponse.json({ error }, { status: upstream?.status ?? 502 });
  }

  const { token } = await upstream.json();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 8 * 60 * 60,
  });
  return res;
}
