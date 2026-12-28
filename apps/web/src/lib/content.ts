import { cache } from "react";
import { connection } from "next/server";
import { blogPosts, newestPosts } from "./blog-posts";
import { conforms, defaults, type Content, type ContentKey } from "./content-defaults";
import { API_URL } from "./server";
import type { Post, PostList, PostSummary } from "./types";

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

// The public blog shows the articles in blog-posts.ts plus those published from the admin screen.
// If the API is not running, the built-in articles still show.
export async function getPosts(): Promise<PostSummary[]> {
  const saved: PostSummary[] = [];
  for (let page = 1; ; page++) {
    const list = await get<PostList>(`/api/blog/posts?pageSize=30&page=${page}`);
    saved.push(...(list?.items ?? []));
    if (!list?.items.length || saved.length >= list.total) break;
  }
  const builtIn = newestPosts.filter((p) => !saved.some((s) => s.slug === p.slug));
  return [...saved, ...builtIn].sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
}

export const getPost = async (slug: string) =>
  (await get<Post>(`/api/blog/posts/${encodeURIComponent(slug)}`)) ?? blogPosts.find((p) => p.slug === slug);

export const getLatestPosts = async () => (await getPosts()).slice(0, 3);

export function liveAnnouncement(a: Content["announcement"]) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
  const live = a.enabled && a.text && (!a.startDate || today >= a.startDate) && (!a.endDate || today <= a.endDate);
  return live ? a : null;
}
