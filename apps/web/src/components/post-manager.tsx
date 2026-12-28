"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { CalendarPlus, ExternalLink, Pencil, Search } from "lucide-react";
import { formatDateTime, statusOf, statusStyle, weeks, type Status } from "@/lib/blog-schedule";
import type { Post } from "@/lib/types";

const filters = ["All", "Published", "Scheduled", "Draft"] as const;

export function PostManager({ posts, now }: { posts: Post[]; now: number }) {
  const [filter, setFilter] = useState<"All" | Status>("All");
  const [search, setSearch] = useState("");
  const count = (f: (typeof filters)[number]) => posts.filter((p) => f === "All" || statusOf(p, now) === f).length;
  const shown = posts.filter((p) => (filter === "All" || statusOf(p, now) === filter) && `${p.title} ${p.category}`.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand">Blog posts</h1>
          <p className="text-sm text-slate-500">Plan one article a week. Scheduled posts appear on the website by themselves.</p>
        </div>
        <Link href="/admin/blog/new" className="btn">+ New post</Link>
      </div>

      <section aria-labelledby="plan">
        <h2 id="plan" className="text-sm font-bold text-slate-700">Weekly plan</h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {weeks(posts, now).map((week, i) => (
            <motion.li key={week.range} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`rounded-2xl border p-4 ${week.posts.length ? "border-slate-200 bg-white" : "border-dashed border-slate-300 bg-slate-50"}`}>
              <p className="flex justify-between text-xs"><b className="text-brand">{week.label}</b><span className="text-slate-500">{week.range}</span></p>
              {week.posts.map((p) => (
                <Link key={p.id} href={`/admin/blog/${p.id}`} className="mt-2 block rounded-lg p-2 hover:bg-blue-50">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyle[statusOf(p, now)]}`}>{statusOf(p, now)}</span>
                  <span className="mt-1 block truncate text-sm font-medium">{p.title}</span>
                </Link>
              ))}
              {week.posts.length === 0 && (week.slot
                ? <Link href={`/admin/blog/new?publishAt=${week.slot}`} className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-500 hover:underline"><CalendarPlus size={16} /> Write for this week</Link>
                : <p className="mt-3 text-sm text-slate-400">No post this week</p>)}
            </motion.li>
          ))}
        </ol>
      </section>

      <section aria-label="All posts">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
            {filters.map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === f ? "bg-brand text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand"}`}>
                {f === "Draft" ? "Drafts" : f} <span className="opacity-60">{count(f)}</span>
              </button>
            ))}
          </div>
          <label className="relative block w-full sm:w-64">
            <Search size={15} className="absolute left-3 top-3 text-slate-400" />
            <input className="field !pl-9" placeholder="Search title or category" aria-label="Search posts" value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
        </div>

        <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm">
          {shown.length === 0 && <li className="p-8 text-center text-slate-500">{posts.length === 0 ? "No posts yet. Write your first one." : "No posts match."}</li>}
          {shown.map((p) => {
            const status = statusOf(p, now);
            return (
              <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 p-4 hover:bg-slate-50">
                <span className={`w-24 rounded-full py-1 text-center text-xs font-semibold ${statusStyle[status]}`}>{status}</span>
                <span className="min-w-0 flex-1 basis-48">
                  <span className="block truncate font-medium">{p.title}</span>
                  <span className="text-xs text-slate-500">{p.category} · {status === "Draft" ? "not published" : formatDateTime(p.publishAt)}{status === "Published" && ` · ${p.views} views · ${p.likes} likes`}</span>
                </span>
                <span className="flex gap-2">
                  {status === "Published" && <Link href={`/blog/${p.slug}`} className="btn-ghost !px-3 !py-1.5"><ExternalLink size={14} /> View</Link>}
                  <Link href={`/admin/blog/${p.id}`} className="btn-ghost !px-3 !py-1.5"><Pencil size={14} /> Edit</Link>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
