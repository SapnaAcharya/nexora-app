"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Banknote, Check, Cloud, FileText, Fingerprint, LayoutDashboard, Server } from "lucide-react";
import { SectionHeading } from "@/components/ds";
import { useStill } from "@/components/ds/use-still";

// One check-in followed from the fingerprint to the payslip. All names and figures are demonstration data.

// The three "About Nexora" stories. Each one opens at a step and shows one home page paragraph.
const chapters: Record<number, { title: string; paragraph: number }> = {
  0: { title: "A finger scans, and Nexora knows", paragraph: 0 },
  5: { title: "The day organises itself", paragraph: 1 },
  7: { title: "Hours become wages", paragraph: 2 },
};

const steps = [
  { title: "An employee scans a finger", text: "A quick touch on the terminal is all it takes to check in.", stop: 0 },
  { title: "The device records attendance", text: "The terminal matches the fingerprint and saves who checked in, and when.", stop: 0 },
  { title: "The record travels over your network", text: "It is sent through LAN, WAN, Wi-Fi or GPRS, whichever the site uses.", stop: 1 },
  { title: "Device and server stay in sync", text: "Automatic synchronization keeps the same records on both sides.", stop: 2 },
  { title: "Every branch reports to one place", text: "Offices in different locations are managed from one web browser.", stop: 2 },
  { title: "The dashboard updates", text: "Present, late and on-leave figures reflect the new check-in, against each shift.", stop: 3 },
  { title: "Reports build themselves", text: "Daily and monthly reports show late-in, early-out, absences and overtime.", stop: 4 },
  { title: "Attendance turns into pay", text: "With the optional payroll module, worked hours become wages on a payslip.", stop: 5 },
];

// Where the record is, shown above the picture.
const stops = [
  ["Device", Fingerprint], ["Network", Server], ["Cloud", Cloud], ["Dashboard", LayoutDashboard], ["Report", FileText], ["Payroll", Banknote],
] as const;

const appear = (delay = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.45 } });

/** A line that draws itself, then carries a dot. Coordinates are in a 400 x 240 canvas. */
function Wire({ d, delay = 0, both = false }: { d: string; delay?: number; both?: boolean }) {
  const still = useStill();
  return (
    <g>
      <motion.path d={d} fill="none" stroke="#93c5fd" strokeWidth={2.5} initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: 0.7 }} />
      {!still && (both ? [false, true] : [false]).map((back) => (
        <circle key={String(back)} r={5} fill={back ? "#10b981" : "#2563eb"} opacity={0}>
          <animateMotion path={d} dur="1.8s" begin="indefinite" repeatCount="indefinite" keyPoints={back ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear"
            ref={(el) => (el as SVGAnimationElement | null)?.beginElementAt(delay + (back ? 0.9 : 0.5))} />
          <set attributeName="opacity" to="1" begin="indefinite" ref={(el) => (el as SVGAnimationElement | null)?.beginElementAt(delay + (back ? 0.9 : 0.5))} />
        </circle>
      ))}
    </g>
  );
}

function Node({ x, y, w = 96, label, sub, dark = false }: { x: number; y: number; w?: number; label: string; sub?: string; dark?: boolean }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx={10} fill={dark ? "#1e3a8a" : "#eff6ff"} stroke={dark ? "#1e3a8a" : "#bfdbfe"} />
      <text x={x} y={sub ? y - 2 : y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={dark ? "#fff" : "#1e3a8a"}>{label}</text>
      {sub && <text x={x} y={y + 14} textAnchor="middle" fontSize={10} fill={dark ? "#bfdbfe" : "#64748b"}>{sub}</text>}
    </g>
  );
}

const Canvas = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 400 240" className="w-full" role="img" aria-label={label}>{children}</svg>
);

function Scan() {
  const still = useStill();
  return (
    <div className="text-center">
      <div className="relative mx-auto grid h-36 w-36 place-items-center overflow-hidden rounded-3xl bg-navy text-sky-300">
        <Fingerprint size={96} strokeWidth={1.1} />
        {!still && <motion.span className="absolute inset-x-4 h-0.5 bg-emerald-300 shadow-[0_0_14px_3px_#6ee7b7]" initial={{ top: "12%" }} animate={{ top: ["12%", "88%", "12%"] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} />}
      </div>
      <motion.p {...appear(1)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700"><Check size={16} /> Fingerprint read</motion.p>
    </div>
  );
}

const record = [["Employee", "Employee A · sample"], ["Time", "9:00 AM"], ["Device", "Head office terminal"], ["Result", "Verified"]];

function Capture() {
  return (
    <div className="mx-auto max-w-xs">
      <p className="rounded-t-xl bg-navy px-4 py-2 text-xs font-bold text-white">Saved on the terminal</p>
      <div className="rounded-b-xl border border-t-0 border-slate-200 px-4">
        {record.map(([k, v], i) => <motion.p key={k} {...appear(0.2 + i * 0.25)} className="flex justify-between border-b border-slate-100 py-3 text-sm last:border-0"><span className="text-slate-500">{k}</span><b className={k === "Result" ? "text-emerald-700" : "text-slate-800"}>{v}</b></motion.p>)}
      </div>
    </div>
  );
}

function Networks() {
  return (
    <Canvas label="The terminal sends the record to the server over LAN, WAN, Wi-Fi or GPRS.">
      {["LAN", "WAN", "Wi-Fi", "GPRS"].map((name, i) => {
        const y = 36 + i * 56;
        return (
          <g key={name}>
            <Wire d={`M100 120 C 160 120, 150 ${y}, 200 ${y} S 240 120, 300 120`} delay={i * 0.15} />
            <rect x={175} y={y - 12} width={50} height={24} rx={12} fill="#fff" stroke="#bfdbfe" />
            <text x={200} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e3a8a">{name}</text>
          </g>
        );
      })}
      <Node x={56} y={120} label="Terminal" dark />
      <Node x={344} y={120} label="Server" dark />
    </Canvas>
  );
}

function Sync() {
  return (
    <Canvas label="The terminal and the cloud server exchange records in both directions.">
      <Wire d="M110 80 H 290" both />
      <Node x={60} y={80} label="Terminal" dark />
      <Node x={340} y={80} label="Cloud" sub="Nexora server" dark />
      {["9:00  Employee A", "9:02  Employee B", "9:04  Employee C"].map((row, i) => (
        <motion.g key={row} {...appear(0.6 + i * 0.3)}>
          {[20, 270].map((x) => (
            <g key={x}>
              <rect x={x} y={130 + i * 34} width={110} height={26} rx={6} fill="#f8fafc" stroke="#e2e8f0" />
              <text x={x + 10} y={147 + i * 34} fontSize={11} fill="#334155">{row}</text>
            </g>
          ))}
        </motion.g>
      ))}
      <text x={200} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill="#047857">In sync</text>
    </Canvas>
  );
}

const sites = ["Head office", "Branch", "Warehouse", "Field site"];

function Branches() {
  return (
    <Canvas label="Four sites send their attendance to one web browser through Nexora.">
      {sites.map((name, i) => <Wire key={name} d={`M112 ${32 + i * 58} C 170 ${32 + i * 58}, 150 120, 205 120`} delay={i * 0.2} />)}
      <Wire d="M245 120 H 290" delay={0.9} />
      {sites.map((name, i) => <Node key={name} x={62} y={32 + i * 58} w={100} label={name} />)}
      <circle cx={225} cy={120} r={30} fill="#1e3a8a" />
      <text x={225} y={124} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff">Nexora</text>
      <Node x={340} y={120} w={100} label="Browser" sub="one screen" dark />
    </Canvas>
  );
}

function Dashboard() {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {[["Present", "46", "text-slate-900"], ["Late", "4", "text-amber-700"], ["On leave", "3", "text-slate-900"]].map(([label, value, tone], i) => (
          <motion.div key={label} {...appear(i * 0.15)} className="rounded-xl border border-slate-200 p-3 text-center">
            <p className="text-xs text-slate-500">{label}</p>
            <p className={`font-display text-3xl font-extrabold ${tone}`}>{value}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-5 text-xs font-bold text-navy">Today&apos;s shifts</p>
      {([["Morning", 0, 50], ["General", 25, 50], ["Evening", 50, 50]] as const).map(([name, start, width], i) => (
        <div key={name} className="mt-2 flex items-center gap-3 text-xs">
          <span className="w-14 text-slate-600">{name}</span>
          <span className="relative h-5 flex-1 rounded bg-slate-100">
            <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 + i * 0.2 }} style={{ left: `${start}%`, width: `${width}%` }} className="absolute inset-y-0 origin-left rounded bg-brand-500" />
          </span>
        </div>
      ))}
    </div>
  );
}

const report = [["Employee A", "9:00", "17:02", "Present"], ["Employee B", "9:24", "17:00", "Late in"], ["Employee C", "9:01", "16:10", "Early out"], ["Employee D", "—", "—", "On leave"]];

function Report() {
  return (
    <table className="w-full text-left text-sm">
      <caption className="mb-2 text-left text-xs font-bold text-navy">Daily attendance report</caption>
      <thead className="bg-slate-50 text-xs text-slate-500"><tr>{["Name", "In", "Out", "Status"].map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr></thead>
      <tbody>
        {report.map(([name, from, to, status], i) => (
          <motion.tr key={name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.2 }} className="border-t border-slate-100">
            <th className="px-3 py-2.5 font-medium text-slate-800">{name}</th>
            <td className="px-3 tabular-nums">{from}</td>
            <td className="px-3 tabular-nums">{to}</td>
            <td className="px-3"><span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${status === "Present" ? "bg-emerald-50 text-emerald-700" : status === "On leave" ? "bg-blue-50 text-brand" : "bg-amber-50 text-amber-800"}`}>{status}</span></td>
          </motion.tr>
        ))}
      </tbody>
    </table>
  );
}

function Payslip() {
  return (
    <div className="mx-auto max-w-xs rounded-xl border-2 border-brand p-4 text-sm">
      <p className="font-bold text-brand">Payslip · sample</p>
      {[["Hours worked", "180"], ["Hourly rate", "Rs. 200"]].map(([k, v], i) => <motion.p key={k} {...appear(0.2 + i * 0.3)} className="mt-3 flex justify-between text-slate-500"><span>{k}</span><span className="tabular-nums">{v}</span></motion.p>)}
      <motion.p {...appear(0.9)} className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-lg font-bold text-slate-900"><span>Wages</span><span>Rs. 36,000</span></motion.p>
      <motion.p {...appear(1.3)} className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-emerald-50 py-2 text-xs font-semibold text-emerald-700"><Check size={14} /> Calculated from attendance</motion.p>
    </div>
  );
}

const scenes = [Scan, Capture, Networks, Sync, Branches, Dashboard, Report, Payslip];

function Stage({ step }: { step: number }) {
  const Scene = scenes[step];
  const at = steps[step].stop;
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xl shadow-blue-950/10">
      <figcaption className="border-b border-slate-100 bg-slate-50 px-4 py-3">
        <ol className="flex justify-between">
          {stops.map(([name, Icon], i) => (
            <li key={name} aria-current={i === at ? "step" : undefined} className={`flex flex-col items-center gap-1 text-[10px] font-semibold ${i <= at ? "text-brand" : "text-slate-400"}`}>
              <span className={`grid h-8 w-8 place-items-center rounded-full transition ${i === at ? "bg-brand text-white" : i < at ? "bg-blue-100" : "bg-slate-100"}`}><Icon size={15} /></span>
              {name}
            </li>
          ))}
        </ol>
      </figcaption>
      <div className="flex min-h-[19rem] flex-col justify-center p-5">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}><Scene /></motion.div>
        </AnimatePresence>
      </div>
      <p className="border-t border-slate-100 px-4 py-2 text-right text-[10px] text-slate-400">Demonstration data</p>
    </figure>
  );
}

/** Small screens: the picture sits under its own step and plays when it comes into view. */
function Inline({ step }: { step: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return <div ref={ref} className="mt-5 min-h-[27rem] lg:hidden">{seen && <Stage step={step} />}</div>;
}

export function BiometricStory({ title, paragraphs }: { title: string; paragraphs: { text: string }[] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Scrolling stays normal. ScrollTrigger only reports which step is in the middle of the
  // screen, and fills the progress line beside the steps.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px)", () => {
      list.current!.querySelectorAll(":scope > li").forEach((item, i) => {
        ScrollTrigger.create({ trigger: item, start: "top center", end: "bottom center", onToggle: (self) => self.isActive && setActive(i) });
      });
      gsap.fromTo(bar.current, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top center", end: "bottom center", scrub: true } });
    });
    return () => media.revert();
  }, []);

  return (
    <section className="bg-slate-50 px-5 pt-20">
      <SectionHeading eyebrow={title} title="From fingerprint to payslip" text="Follow one check-in through Nexora, step by step." />
      <div className="mx-auto mt-10 grid max-w-6xl gap-16 lg:grid-cols-2">
        <div className="relative">
          <span className="absolute bottom-0 left-4 top-0 hidden w-0.5 bg-slate-200 lg:block" aria-hidden><span ref={bar} className="block h-full w-full origin-top bg-brand-500" /></span>
          <ol ref={list}>
            {steps.map((s, i) => {
              const chapter = chapters[i];
              return (
                <li key={s.title} data-step={i} className="relative flex flex-col justify-center py-8 lg:min-h-[62vh] lg:pl-16">
                  <span className={`absolute left-0 hidden h-9 w-9 place-items-center rounded-full text-sm font-bold transition lg:grid ${active >= i ? "bg-brand text-white" : "bg-white text-slate-400 ring-1 ring-slate-200"}`} aria-hidden>{i + 1}</span>
                  <div className={`transition-opacity duration-500 ${active === i ? "" : "lg:opacity-40"}`}>
                    {chapter && <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-500">{chapter.title}</p>}
                    <h3 className="font-display text-2xl font-extrabold text-navy">{s.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{s.text}</p>
                    {chapter && paragraphs[chapter.paragraph] && <p className="mt-4 rounded-xl border-l-4 border-brand-500 bg-white p-4 text-sm leading-7 text-slate-600">{paragraphs[chapter.paragraph].text}</p>}
                  </div>
                  <Inline step={i} />
                </li>
              );
            })}
          </ol>
          {paragraphs.slice(3).map(({ text }, i) => <p key={i} className="pb-8 leading-7 text-slate-600">{text}</p>)}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center">
            <div className="w-full"><Stage step={active} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
