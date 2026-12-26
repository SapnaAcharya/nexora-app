"use client";
import Image from "next/image";
import { useRef } from "react";
import { MotionConfig, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, CalendarCheck, ChevronDown, CreditCard, Phone, Server, Smartphone, UserPlus, Wrench, Zap } from "lucide-react";
import { Button } from "@/components/ds";
import type { Content } from "@/lib/content-defaults";
import { HeroDashboard } from "./hero-dashboard";
import { LoginPanel } from "./login-panel";

const contactIcons = [UserPlus, Wrench, CreditCard];
const apps = [
  ["Android App", "https://play.google.com/store/apps/details?id=com.companyname.riddha.hamrohajirimobile&hl=en"],
  ["iOS App", "https://apps.apple.com/us/app/hamro-hajiri/id6502943997"],
];
const headline = [["Attendance,", "payroll"], ["and", "HR", "in", "one", "place"]];

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6, ease: "easeOut" as const } });
const float = (delay: number) => ({ animate: { y: [0, -10, 0] }, transition: { duration: 5, delay, repeat: Infinity, ease: "easeInOut" as const } });

export function CinematicHero({ badge, contacts }: { badge: string; contacts: Content["contacts"] }) {
  // The dashboard leans back and straightens as it scrolls in, and follows the pointer a little.
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });
  const lean = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-3, 3]), { stiffness: 80, damping: 18 });
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [2, -2]), { stiffness: 80, damping: 18 });
  const rotateX = useTransform([lean, tiltX], ([a, b]: number[]) => a + b);

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-cinema relative overflow-hidden text-white">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-14 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <motion.p {...rise(0)} className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider"><Zap size={13} className="text-sky-300" /> {badge}</motion.p>
              <h1 className="font-display mt-6 text-[2.6rem] font-extrabold leading-[1.1] tracking-tight sm:text-[3.5rem]">
                {headline.map((line, l) => (
                  <span key={l} className="block">
                    {line.map((word, i) => (
                      <span key={word}><motion.span initial={{ opacity: 0, y: "0.6em" }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (l * 2 + i) * 0.08, duration: 0.5 }} className={`inline-block ${l ? "bg-gradient-to-r from-sky-200 to-sky-300 bg-clip-text text-transparent" : ""}`}>{word}</motion.span> </span>
                    ))}
                  </span>
                ))}
              </h1>
              <motion.p {...rise(0.7)} className="mt-5 max-w-xl text-lg leading-8 text-blue-100">Web-based time and attendance that works with your biometric devices, with payroll when you need it.</motion.p>
              <motion.div {...rise(0.85)} className="mt-8 flex flex-wrap gap-3">
                <Button href="https://nexorahrms.com/signup" variant="light">Start Free <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Button>
                <Button href="tel:9802265909" variant="outline"><Phone size={16} /> Talk to Sales</Button>
                <a href="#story" className="inline-flex items-center gap-1 px-2 py-3 text-sm font-semibold text-blue-200 hover:text-white">See how it works <ChevronDown size={16} /></a>
              </motion.div>
            </div>
            <motion.div {...rise(0.4)}><LoginPanel /></motion.div>
          </div>

          <div ref={stage} className="relative mt-14 [perspective:1600px]"
            onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5); }}
            onPointerLeave={() => { px.set(0); py.set(0); }}>
            <div className="absolute inset-x-10 top-10 h-full rounded-full bg-blue-500/30 blur-[90px]" aria-hidden />
            <motion.div {...rise(0.9)}>
              <motion.div style={{ rotateX, rotateY }} className="relative [transform-style:preserve-3d]"><HeroDashboard /></motion.div>
            </motion.div>

            {/* Floating cards; only where there is room beside the dashboard. */}
            <motion.div {...float(0)} className="absolute -bottom-7 -left-12 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-xs text-slate-700 shadow-2xl xl:flex">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-electric to-brand-600 font-bold text-white">EA</span>
              <span><b className="block text-navy">Employee A</b>Checked in · sample</span>
            </motion.div>
            <motion.div {...float(1.2)} className="absolute -top-14 right-6 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-xs text-slate-700 shadow-2xl xl:flex">
              <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-navy text-sky-300"><Server size={18} /><span className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full border-2 border-white bg-emerald-500" /></span>
              <span><b className="block text-navy">Biometric device</b>Connected · sample</span>
            </motion.div>
            <motion.div {...float(2.4)} className="absolute -bottom-7 -right-10 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-xs text-slate-700 shadow-2xl xl:flex">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><CalendarCheck size={18} /></span>
              <span><b className="block text-navy">Leave approved</b>Employee B · sample</span>
            </motion.div>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {contacts.map((c, i) => {
              const Icon = contactIcons[i % contactIcons.length];
              return (
                <div key={c.title} className="glass rounded-2xl p-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase"><Icon size={15} className="text-sky-300" /> {c.title}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4">{c.phones.map((n) => <a key={n} href={`tel:${n}`} className="flex items-center gap-1.5 text-sm text-blue-100 hover:text-white"><Phone size={12} /> {n}</a>)}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-100">Works with</span>
              {["zkteco", "hikvision"].map((b) => <span key={b} className="rounded-lg bg-white px-4 py-2"><Image src={`/brand/${b}.png`} alt={b} width={120} height={40} className="h-7 w-24 object-contain" /></span>)}
            </div>
            <div className="flex gap-2">
              {apps.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold hover:bg-white/20"><Smartphone size={14} /> {label}</a>)}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
