"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { CreditCard, Network, Phone, RefreshCw, UserPlus, Wallet, Wrench, Zap } from "lucide-react";
import { OfficeScene, PayrollScene, SyncScene } from "./public/illustrations";
import type { Content } from "@/lib/content-defaults";

const list: Variants = { show: { transition: { staggerChildren: 0.09 } } };
const item: Variants = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } };

// One graphic per paragraph, in order. Extra paragraphs reuse them in turn.
const visuals = [
  { icon: Network, label: "Connect", Picture: OfficeScene, light: false },
  { icon: RefreshCw, label: "Sync", Picture: SyncScene, light: true },
  { icon: Wallet, label: "Payroll", Picture: PayrollScene, light: true },
];

const icons = [UserPlus, Wrench, CreditCard];
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Highlighted({ text, marks, on }: { text: string; marks: string[]; on: boolean }) {
  const words = marks.filter(Boolean);
  if (words.length === 0) return text;
  return text.split(new RegExp(`(${words.map(escape).join("|")})`)).map((part, i) =>
    marks.includes(part) ? (
      <span key={i} className={`rounded px-0.5 font-semibold transition-colors duration-500 ${on ? "bg-sky-300 text-brand" : "text-white"}`}>{part}</span>
    ) : (
      part
    ),
  );
}

export function Hero({ content, contacts, children }: { content: Content["login"]; contacts: Content["contacts"]; children: React.ReactNode }) {
  const points = content.paragraphs.map((p, i) => ({ ...p, ...visuals[i % visuals.length] }));
  const count = Math.max(1, points.length);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const still = useReducedMotion();

  // Walks through the three paragraphs until the visitor picks one.
  useEffect(() => {
    if (!auto || still) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % count), 6000);
    return () => clearTimeout(t);
  }, [active, auto, still, count]);

  const choose = (i: number) => { setActive(i); setAuto(false); };
  const { Picture, light } = points[active] ?? visuals[0];

  return (
    <section className="bg-hero relative overflow-hidden text-white">
      <div className="blob -left-20 top-10 h-72 w-72 bg-sky-400/30" />
      <div className="blob -right-10 bottom-0 h-96 w-96 bg-indigo-400/30" />
      <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-5 py-14 lg:grid-cols-[1.4fr_1fr]">
        <motion.div variants={list} initial="hidden" animate="show">
          <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            <motion.span animate={{ scale: [1, 1.35, 1] }} transition={{ duration: 1.6, repeat: Infinity }}><Zap size={13} /></motion.span>
            {content.badge}
          </motion.p>
          <motion.h1 variants={item} className="mt-5 text-4xl font-extrabold sm:text-5xl">{content.title}</motion.h1>

          <div className="mt-6 space-y-2">
            {points.map((p, i) => (
              <motion.div key={i} variants={item}>
                <button onClick={() => choose(i)} onMouseEnter={() => choose(i)} aria-pressed={i === active}
                  className={`relative flex w-full gap-4 rounded-2xl p-3 text-left transition-colors ${i === active ? "bg-white/10" : "hover:bg-white/5"}`}>
                  {i === active && <motion.span layoutId="hero-bar" className="absolute inset-y-3 left-0 w-1 rounded bg-sky-300" />}
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${i === active ? "bg-white text-brand" : "bg-white/10"}`}>
                    <motion.span animate={i === active ? { rotate: p.icon === RefreshCw ? 360 : [0, -12, 12, 0] } : { rotate: 0 }}
                      transition={i === active ? { duration: 2.4, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}>
                      <p.icon size={20} />
                    </motion.span>
                  </span>
                  <span className="leading-7 text-blue-100"><Highlighted text={p.text} marks={p.highlights} on={i === active} /></span>
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div variants={item} className="mt-6 grid gap-4 sm:grid-cols-3">
            {contacts.map((c, n) => {
              const Icon = icons[n % icons.length];
              return (
              <motion.div key={c.title} whileHover={{ y: -6 }} className="rounded-xl bg-white/10 p-4 transition-colors hover:bg-white/15">
                <p className="flex items-center gap-2 text-xs font-bold uppercase"><Icon size={15} /> {c.title}</p>
                {c.phones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="mt-2 flex items-center gap-2 text-sm text-blue-100 hover:text-white"><Phone size={13} /> {p}</a>
                ))}
              </motion.div>
              );
            })}
          </motion.div>
          <motion.div variants={item} className="mt-4 flex flex-wrap gap-4">
            {["zkteco", "hikvision"].map((b) => (
              <motion.div key={b} whileHover={{ scale: 1.05 }} className="rounded-xl bg-white/90 px-5 py-3">
                <Image src={`/brand/${b}.png`} alt={b} width={130} height={60} className="h-12 w-32 object-contain" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, type: "spring", stiffness: 90 }} className="space-y-5 lg:sticky lg:top-24">
          {children}
          <div className={`rounded-2xl p-4 transition-colors ${light ? "bg-white" : "bg-white/10"}`}>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="grid min-h-40 items-center">
                <Picture />
              </motion.div>
            </AnimatePresence>
            <div className="mt-2 flex justify-center gap-2">
              {points.slice(0, visuals.length).map((p, i) => (
                <button key={p.label} onClick={() => choose(i)} className={`rounded-full px-3 py-1 text-xs font-semibold ${i === active ? "bg-brand-500 text-white" : light ? "text-slate-500" : "text-blue-100"}`}>{p.label}</button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
