"use client";

import Image from "next/image";
import { cloneElement, isValidElement, type ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, CalendarCheck, Eye, Target, Users, Wallet } from "lucide-react";

const list = { show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
const float = (duration: number) => ({ duration, repeat: Infinity, ease: "easeInOut" as const });
const draw = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true },
  transition: { duration: 1.6 },
};

// Shows text one word at a time. Bold parts inside the text stay bold.
function reveal(node: ReactNode, start: number, count = { n: 0 }): ReactNode {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((word, i) =>
      word.trim() ? (
        <motion.span key={i} className="inline-block"
  initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
  transition={{ delay: start + count.n++ * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          {word}
        </motion.span>
      ) : word,
    );
  }
  if (Array.isArray(node)) return node.map((part, i) => <span key={i}>{reveal(part, start, count)}</span>);
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return cloneElement(node, undefined, reveal(node.props.children, start, count));
  }
  return node;
}

const chips = [
  { name: "Attendance", icon: CalendarCheck, position: "left-4 top-6" },
  { name: "Payroll", icon: Wallet, position: "bottom-5 right-4" },
];

const cards = [
  { title: "Our Vision", icon: Eye, tone: "bg-blue-100 text-navy", art: "text-blue-200",
    paths: ["M2 90 L30 45 L48 68 L66 30 L84 62 L98 50"],
    text: "A future where every organization can unlock the full potential of its people." },
  { title: "Our Mission", icon: Target, tone: "bg-violet-100 text-violet-700", art: "text-violet-200",
    paths: ["M50 10a40 40 0 1 1-.1 0", "M50 26a24 24 0 1 1-.1 0", "M50 42a8 8 0 1 1-.1 0"],
    text: "To provide innovative HR solutions that simplify work, support people, and create impact." },
];

export function AboutHero({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-blue-50 pb-16">
        <motion.div aria-hidden className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={float(12)} />
        <div aria-hidden className="absolute left-[34%] top-6 h-24 w-32 bg-[radial-gradient(#93c5fd_2px,transparent_2px)] [background-size:16px_16px]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[45%_55%]">
          <motion.div variants={list} initial="hidden" animate="show" className="px-6 py-10 lg:pl-8">
            <motion.p variants={item} className="inline-flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3 font-semibold text-navy">
              <Users size={22} aria-hidden /> Who We Are
            </motion.p>
            <h1 className="font-display mt-8 text-4xl font-extrabold tracking-tight text-navy xl:text-6xl">
              {reveal(title, 0.2)}
            </h1>
            <p className="mt-8 text-xl font-bold text-navy xl:text-2xl">
              {reveal("A trusted HR technology partner for a more productive and people-centric workplace.", 0.5)}
            </p>
            {children && <p className="mt-6 text-lg leading-relaxed text-slate-600">{reveal(children, 1.3)}</p>}
            <motion.a variants={item} href="#journey" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 font-bold text-white hover:opacity-90">
              Explore Our Platform
              <ArrowRight size={20} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative">
            <div className="relative aspect-[3/2] overflow-hidden rounded-bl-[6rem]">
              <Image src="/hero/about-hero.png" alt="Four colleagues working together around a laptop"
                fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
            {chips.map((c, i) => (
              <motion.div key={c.name} aria-hidden animate={{ y: [0, -10, 0] }} transition={float(4 + i)}
                className={`absolute flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-3 text-sm font-bold text-navy shadow-xl ${c.position}`}>
                <c.icon size={18} /> {c.name}
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="relative mt-12 grid gap-8 px-6 md:grid-cols-2 lg:px-8">
          {cards.map((c, i) => (
            <motion.article key={c.title} initial={{ opacity: 0, x: i === 0 ? -60 : 60 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }} whileHover={{ y: -6 }}
              className="relative flex gap-6 overflow-hidden rounded-3xl bg-white p-8 pb-16 shadow-sm">
              <span className={`grid h-20 w-20 shrink-0 place-items-center rounded-full ${c.tone}`}>
                <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <c.icon size={36} aria-hidden />
                </motion.span>
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-navy">{c.title}</h2>
                <p className="mt-2 text-lg text-navy">{c.text}</p>
              </div>
              <svg aria-hidden viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4"
                className={`absolute -bottom-6 right-2 h-24 w-24 ${c.art}`}>
                {c.paths.map((d) => <motion.path key={d} d={d} {...draw} />)}
              </svg>
            </motion.article>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}