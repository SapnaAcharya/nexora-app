import { cache } from "react";
import { connection } from "next/server";
import { conforms, defaults, type Content, type ContentKey } from "./content-defaults";
import { API_URL } from "./server";
import type { PostSummary } from "./types";

async function get<T>(path: string): Promise<T | null> {
  await connection(); // read at request time, never at build time
  try {
    const res = await fetch(`${API_URL}${path}`, { cache: "no-store", signal: AbortSignal.timeout(4000) });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null; // the site still works with its built-in text
  }
}

export const getContent = cache(async (): Promise<Content> => {
  const saved = (await get<Record<string, unknown>>("/api/public/content")) ?? {};
  return Object.fromEntries(
    (Object.keys(defaults) as ContentKey[]).map((k) => [k, conforms(saved[k], defaults[k]) ? saved[k] : defaults[k]]),
  ) as Content;
});

export const getLatestPosts = async () => (await get<{ items: PostSummary[] }>("/api/blog/posts?pageSize=3"))?.items ?? [];

export function liveAnnouncement(a: Content["announcement"]) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
  const live = a.enabled && a.text && (!a.startDate || today >= a.startDate) && (!a.endDate || today <= a.endDate);
  return live ? a : null;
}
