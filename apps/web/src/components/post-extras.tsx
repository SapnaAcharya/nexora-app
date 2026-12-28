"use client";
import { useState } from "react";
import { motion, useScroll } from "motion/react";
import { Link2 } from "lucide-react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-sky-400" />;
}

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-10 border-t border-slate-200 pt-6">
      <button onClick={copy} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold hover:border-brand-500">
        <Link2 size={17} /> {copied ? "Link copied" : "Share"}
      </button>
    </div>
  );
}
