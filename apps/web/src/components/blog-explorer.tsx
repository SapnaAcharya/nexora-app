"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { CategoryArt } from "@/components/public/blog-art";
import { formatDate, type PostSummary } from "@/lib/types";

export function Cover({ url, category, className = "" }: { url: string | null; category: string; className?: string }) {
  return url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" className={`object-cover ${className}`} />
  ) : (
    <CategoryArt category={category} className={className} />
  );
}

function Card({ post, featured }: { post: PostSummary; featured: boolean }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ y: -6 }}
      className={`group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-xl ${featured ? "sm:col-span-2 lg:col-span-3" : ""}`}>
      <Link href={`/blog/${post.slug}`} className={featured ? "grid lg:grid-cols-2" : "block"}>
        <div className="overflow-hidden">
          <Cover url={post.coverUrl} category={post.category} className={`w-full transition-transform duration-500 group-hover:scale-105 ${featured ? "h-64 lg:h-80" : "h-44"}`} />
        </div>
        <div className={featured ? "self-center p-8" : "p-5"}>
          <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-brand">{post.category}</span>
            {formatDate(post.publishAt)}
          </p>
          <h2 className={`mt-3 font-bold text-brand ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>{post.title}</h2>
          <p className="mt-2 line-clamp-3 text-sm text-slate-500">{post.excerpt}</p>
        </div>
      </Link>
    </motion.article>
  );
}

export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const term = search.trim().toLowerCase();
  const categories = [...new Set(posts.map((p) => p.category))].sort();
  const items = posts.filter(
    (p) => (!category || p.category === category) && `${p.title} ${p.excerpt}`.toLowerCase().includes(term),
  );
  const filtered = term || category;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {["", ...categories].map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium ${category === c ? "text-white" : "bg-white text-slate-600 hover:text-brand"}`}>
              {category === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-brand" />}
              <span className="relative">{c || "All"}</span>
            </button>
          ))}
        </div>
        <label className="relative sm:w-72">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input className="field !pl-9" placeholder="Search articles" aria-label="Search articles" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>

      {items.length === 0 && (
        <div className="mt-10 text-center">
          <CategoryArt category={category || "Attendance"} className="mx-auto max-w-sm rounded-2xl" />
          <p className="mt-4 text-slate-500">{filtered ? "No articles match your search." : "The first article is coming soon."}</p>
        </div>
      )}

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => <Card key={p.id} post={p} featured={i === 0 && !filtered} />)}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
