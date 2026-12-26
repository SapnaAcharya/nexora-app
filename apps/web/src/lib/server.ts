import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const API_URL = process.env.API_URL ?? "http://localhost:5080";
export const SESSION_COOKIE = "nx_session";

/** Server-side call to the .NET API, with the signed-in user's token if there is one. */
export async function api(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const headers = new Headers(init.headers);
  if (token) headers.set("authorization", `Bearer ${token}`);
  return fetch(`${API_URL}${path}`, { ...init, headers, cache: "no-store" });
}

export type Me = { name: string; email: string; role: string };

export async function requireUser(): Promise<Me> {
  const res = await api("/api/auth/me");
  if (!res.ok) redirect("/sign-in");
  return res.json();
}
