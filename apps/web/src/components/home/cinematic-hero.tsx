"use client";
import { MotionConfig, motion } from "motion/react";
import { ArrowRight, Building2, Headset, TrendingUp } from "lucide-react";
import { Button } from "@/components/ds";
import { HeroOrbit } from "@/components/home/hero-orbit";

// Four reasons to choose Nexora, each with a small drawing of the idea.
const highlights = [
  { first: "Trusted by Businesses", second: "Across Nepal", art: (
    <span className="flex -space-x-2">{["bg-blue-700", "bg-blue-500", "bg-violet-500", "bg-violet-700"].map((c) => <span key={c} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-white ${c}`}><Building2 size={15} /></span>)}</span>
  ) },
  { first: "Streamline HR Processes", second: "Boost Productivity", art: (
    <span className="flex items-end gap-1.5">{["h-3", "h-5", "h-7", "h-10"].map((h) => <span key={h} className={`w-3 rounded-t bg-gradient-to-t from-brand-500 to-violet-500 transition-transform duration-300 group-hover:scale-y-110 ${h}`} />)}<TrendingUp size={22} className="mb-5 ml-1 text-emerald-500" /></span>
  ) },
  { first: "Dedicated Support", second: "Always with You", art: (
    <span className="flex items-start">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 text-white"><Headset size={23} /></span>
      <span className="-ml-1 -mt-2 flex gap-1 rounded-full rounded-bl-none bg-blue-100 px-2.5 py-2">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-brand-500" />)}</span>
    </span>
  ) },
  { first: "Flexible & Scalable", second: "for Your Business", art: (
    <span className="flex items-end gap-2">{["h-4 w-4 bg-blue-300", "h-7 w-7 bg-blue-500", "h-10 w-10 bg-gradient-to-br from-brand-500 to-violet-600"].map((c) => <span key={c} className={`rounded-lg transition-transform duration-300 group-hover:-translate-y-1 ${c}`} />)}</span>
  ) },
];

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6, ease: "easeOut" as const } });
// Hero text enters from the left, one line after another, once.
const slide = (delay: number) => ({ initial: { opacity: 0, x: -80 }, animate: { opacity: 1, x: 0 }, transition: { delay, duration: 0.8, ease: "easeOut" as const } });

// The wording is the approved hero copy. Change it only when the copy is approved again.
/** Brings in one word after another, left to right, once, so the eye can read along. */
function Words({ text, start, step }: { text: string; start: number; step: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}><motion.span className="inline-block" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: start + i * step, duration: 0.35 }}>{word}</motion.span> </span>
  ));
}

export function CinematicHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-48 w-full" aria-hidden>
          <path d="M0 90 C260 200 520 200 820 130 S1280 20 1440 80 V220 H0Z" fill="#dbeafe" />
          <path d="M0 150 C320 230 620 170 900 170 S1270 120 1440 140 V220 H0Z" fill="#bfdbfe" opacity="0.55" />
        </svg>
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-4 lg:pb-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1.2fr]">
            <div>
              <motion.p {...slide(0)} className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-brand">
                <svg viewBox="0 0 10 12" className="h-4 w-3.5" aria-hidden><path d="M.5.5 9 6H3.5L9.5 11.5H.5Z" fill="#dc143c" stroke="#003893" strokeLinejoin="round" /></svg>
                NEPAL&apos;S SMARTER HR &amp; WORKFORCE MANAGEMENT PLATFORM
              </motion.p>
              <h1 className="font-display mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 lg:text-[2.6rem]">
                <Words text="Manage Your People." start={0.3} step={0.18} />
                <span className="relative text-brand-500"><Words text="Empower Your Business." start={0.85} step={0.18} /></span>
              </h1>
              <h2 className="font-display mt-4 text-lg font-bold leading-7 text-navy"><Words text="Everything You Need to Manage and Develop Your Workforce." start={1.5} step={0.1} /></h2>
              <p className="mt-3 max-w-lg leading-7 text-slate-600"><Words text="Manage your HR operations with integrated solutions for employee management, attendance, payroll, performance appraisal, training, recruitment and onboarding. Bring every stage of the employee lifecycle together through one connected platform." start={2.4} step={0.07} /></p>
              <motion.div {...slide(0.5)} className="mt-7 flex flex-wrap gap-3">
                <Button href="#story" variant="electric" className="!rounded-full">Explore Platform <ArrowRight size={16} className="transition group-hover:translate-x-1" /></Button>
                <a href="tel:9802265910" className="btn-ghost !rounded-full">Request a Demo</a>
              </motion.div>
            </div>
            <motion.div {...rise(0.3)} className="relative mx-auto w-full max-w-2xl">
              <HeroOrbit />
            </motion.div>
          </div>

          <ul className="relative mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {highlights.map((h, i) => (
              <motion.li key={h.first} {...rise(0.5 + i * 0.12)}>
                <div className="card card-hover group flex h-full flex-col items-center p-4 text-center hover:border-brand-500">
                  <span className="flex h-12 items-end justify-center" aria-hidden>{h.art}</span>
                  <p className="font-display mt-3 text-sm font-extrabold text-navy">{h.first}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{h.second}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
