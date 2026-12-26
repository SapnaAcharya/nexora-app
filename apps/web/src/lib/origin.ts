import type { NextRequest } from "next/server";

/** CSRF guard: a state-changing request must come from this site's own pages. */
export function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  return !!origin && URL.parse(origin)?.host === req.headers.get("host");
}
