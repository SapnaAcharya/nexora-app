import { NextRequest, NextResponse } from "next/server";
import { sameOrigin } from "@/lib/origin";
import { api } from "@/lib/server";

/** Forwards browser requests to the .NET API, attaching the token from the httpOnly cookie. */
async function handle(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const allowed = ["blog", "admin", "public"].includes(path[0]) && path.every((p) => /^[^./\\?#%][^/\\?#%]*$/.test(p));
  if (!allowed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (req.method !== "GET" && !sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const type = req.headers.get("content-type");
  const upstream = await api(`/api/${path.map(encodeURIComponent).join("/")}${req.nextUrl.search}`, {
    method: req.method,
    headers: type ? { "content-type": type } : undefined,
    body: req.method === "GET" ? undefined : await req.arrayBuffer(),
  });

  return new NextResponse(upstream.status === 204 ? null : await upstream.arrayBuffer(), {
    status: upstream.status,
    headers: { "content-type": upstream.headers.get("content-type") ?? "application/json" },
  });
}

export { handle as GET, handle as POST, handle as PUT, handle as DELETE };
