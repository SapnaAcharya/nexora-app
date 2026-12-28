"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { MotionConfig, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, CreditCard, Phone, Smartphone, UserPlus, Wrench, Zap } from "lucide-react";
import { RotatingWords } from "@/components/anim/rotating-words";
import { Button } from "@/components/ds";
import type { Content } from "@/lib/content-defaults";
import { AboutTabs } from "./about-tabs";
import { HeroDashboard } from "./hero-dashboard";
import { LoginPanel } from "./login-panel";
import { SyncDiagram } from "./sync-diagram";

const contactIcons = [UserPlus, Wrench, CreditCard];
const apps = [
  ["Android App", "https://play.google.com/store/apps/details?id=com.companyname.riddha.hamrohajirimobile&hl=en"],
  ["iOS App", "https://apps.apple.com/us/app/hamro-hajiri/id6502943997"],
];
const phrases = ["Smarter Attendance", "Seamless Payroll", "Intelligent HR Management", "Connected Workforce"];

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6, ease: "easeOut" as const } });

export function CinematicHero({ login, contacts }: { login: Content["login"]; contacts: Content["contacts"] }) {
  const [topic, setTopic] = useState(0);
  const [paused, setPaused] = useState(false);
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
          <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <motion.p {...rise(0)} className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider"><Zap size={13} className="text-sky-300" /> {login.badge}</motion.p>
              <motion.h1 {...rise(0.1)} className="font-display mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                {login.title}
                <RotatingWords words={phrases} className="bg-gradient-to-r from-sky-200 to-sky-300 bg-clip-text text-transparent" />
              </motion.h1>
              <p className="sr-only">{phrases.join(", ")}</p>
              <motion.div {...rise(0.2)}><AboutTabs paragraphs={login.paragraphs} active={topic} onSelect={setTopic} playing={!paused} onPause={setPaused} /></motion.div>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {contacts.map((c, i) => {
                  const Icon = contactIcons[i % contactIcons.length];
                  return (
                    <motion.div key={c.title} {...rise(0.55 + i * 0.1)} whileHover={{ y: -5 }} className="glass rounded-2xl p-4">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase"><Icon size={15} className="shrink-0 text-sky-300" /> {c.title}</p>
                      {c.phones.map((n) => <a key={n} href={`tel:${n}`} className="mt-2 flex items-center gap-1.5 text-sm text-blue-100 hover:text-white"><Phone size={12} /> {n}</a>)}
                    </motion.div>
                  );
                })}
              </div>

              <motion.div {...rise(0.85)} className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-100">Works with</span>
                {["zkteco", "hikvision"].map((b) => <motion.span key={b} whileHover={{ scale: 1.06 }} className="rounded-lg bg-white px-4 py-2"><Image src={`/brand/${b}.png`} alt={b} width={120} height={40} className="h-7 w-24 object-contain" /></motion.span>)}
              </motion.div>
              <motion.div {...rise(0.95)} className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-blue-100">Downloads</span>
                {apps.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold hover:bg-white/20"><Smartphone size={14} /> {label}</a>)}
              </motion.div>
              <motion.div {...rise(1.05)} className="mt-7 flex flex-wrap gap-3">
                <Button href="/create-company" variant="light">Start Free <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Button>
                <a href="#story" className="inline-flex items-center gap-1 px-2 py-3 text-sm font-semibold text-blue-200 hover:text-white">See how it works <ChevronDown size={16} /></a>
              </motion.div>
            </div>
            <motion.div {...rise(0.4)}>
              <LoginPanel />
              <div className="mt-8 hidden lg:block"><SyncDiagram topic={topic} /></div>
            </motion.div>
          </div>

          <div ref={stage} className="relative mt-14 [perspective:1600px]"
            onPointerMove={(e) => { if (e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5); }}
            onPointerLeave={() => { px.set(0); py.set(0); }}>
            <div className="absolute inset-x-10 top-10 h-full rounded-full bg-blue-500/30 blur-[90px]" aria-hidden />
            <motion.div {...rise(0.9)}>
              <motion.div style={{ rotateX, rotateY }} className="relative [transform-style:preserve-3d]"><HeroDashboard /></motion.div>
            </motion.div>


          </div>

        </div>
      </section>
    </MotionConfig>
  );
}
