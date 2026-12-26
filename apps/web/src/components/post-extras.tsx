"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useScroll } from "motion/react";
import { Heart, Link2 } from "lucide-react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-sky-400" />;
}

const subscribe = () => () => {};

export function PostActions({ slug, likes: initial }: { slug: string; likes: number }) {
  const key = `liked:${slug}`;
  const stored = useSyncExternalStore(subscribe, () => localStorage.getItem(key) !== null, () => false);
  const [clicked, setClicked] = useState(false);
  const [likes, setLikes] = useState(initial);
  const [copied, setCopied] = useState(false);
  const liked = stored || clicked;

  // Count one view per browser session.
  useEffect(() => {
    if (sessionStorage.getItem(`viewed:${slug}`)) return;
    sessionStorage.setItem(`viewed:${slug}`, "1");
    fetch(`/api/backend/blog/posts/${encodeURIComponent(slug)}/view`, { method: "POST" });
  }, [slug]);

  async function like() {
    setClicked(true);
    const res = await fetch(`/api/backend/blog/posts/${encodeURIComponent(slug)}/like`, { method: "POST" });
    if (!res.ok) return setClicked(false);
    localStorage.setItem(key, "1");
    setLikes((await res.json()).likes);
  }

  async function copy() {
    await navigator.clipboard.writeText(location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-10 flex gap-3 border-t border-slate-200 pt-6">
      <motion.button whileTap={{ scale: 0.85 }} onClick={like} disabled={liked} aria-pressed={liked}
        className={`flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold ${liked ? "border-rose-200 bg-rose-50 text-rose-600" : "border-slate-200 bg-white hover:border-rose-300"}`}>
        <Heart size={17} fill={liked ? "currentColor" : "none"} /> {likes}
      </motion.button>
      <button onClick={copy} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold hover:border-brand-500">
        <Link2 size={17} /> {copied ? "Link copied" : "Share"}
      </button>
    </div>
  );
}
