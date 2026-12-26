"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Zap } from "lucide-react";
import type { Content } from "@/lib/content-defaults";
import { AttendanceFlow } from "./attendance-flow";

/** Cycles the first word of the headline. Stays still when reduced motion is on. */
function RotatingWord({ words }: { words: string[] }) {
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still || words.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [still, words.length]);
  return (
    <span className="relative block h-[1.25em] overflow-hidden text-sky-300">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={words[i % words.length]} className="block" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }}>{words[i % words.length]}</motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HomeHero({ hero }: { hero: Content["hero"] }) {
  const { words } = hero;
  return (
    <section className="bg-hero relative overflow-hidden text-white">
      <div className="blob -left-24 top-0 h-80 w-80 bg-sky-400/30" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider"><Zap size={13} /> {hero.badge}</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl" aria-label={`${words.join(", ")} ${hero.headline}`}><span aria-hidden><RotatingWord words={words} /> {hero.headline}</span></h1>
          <p className="mt-5 max-w-lg leading-7 text-blue-100">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#demo" className="btn !bg-white !text-brand">Request a demo <ArrowRight size={16} /></Link>
            <Link href="/company" className="btn !border !border-white/40 !bg-transparent">Explore the UI</Link>
          </div>
        </motion.div>
        <AttendanceFlow />
      </div>
    </section>
  );
}

