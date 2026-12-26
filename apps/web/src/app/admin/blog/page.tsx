import type { Metadata } from "next";
import Link from "next/link";
import { api, requireUser } from "@/lib/server";
import { formatDate, type Post } from "@/lib/types";

export const metadata: Metadata = { title: "Manage blog" };

export default async function AdminBlog() {
  await requireUser();
  const res = await api("/api/admin/posts");
  if (!res.ok) throw new Error("Could not load posts.");
  const posts: Post[] = await res.json();
  // eslint-disable-next-line react-hooks/purity -- server component, rendered per request
  const now = Date.now();

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand">Blog posts</h1>
        <Link href="/admin/blog/new" className="btn">+ New post</Link>
      </div>
      <ul className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm">
        {posts.length === 0 && <li className="p-8 text-center text-slate-500">No posts yet. Write your first one.</li>}
        {posts.map((p) => {
          const status = !p.isPublished ? ["Draft", "bg-slate-100 text-slate-600"]
            : new Date(p.publishAt).getTime() > now ? ["Scheduled", "bg-amber-100 text-amber-700"]
            : ["Live", "bg-emerald-100 text-emerald-700"];
          return (
            <li key={p.id}>
              <Link href={`/admin/blog/${p.id}`} className="flex items-center gap-4 p-4 hover:bg-blue-50">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status[1]}`}>{status[0]}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{p.title}</span>
                <span className="hidden text-xs text-slate-400 sm:block">{formatDate(p.publishAt)} · {p.views} views · {p.likes} likes</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
