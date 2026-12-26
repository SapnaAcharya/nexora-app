"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, BarChart3, Building2, CalendarCheck, Check, Clock, FileText, Fingerprint, Handshake, Palmtree, Pause, Play, RefreshCw, RotateCcw, Send, UserPlus, UserRound, Wallet, X } from "lucide-react";
import { portals } from "@/lib/portal";
import { Buildings, CalendarArt, ConnectArt, LeaveArt, PayslipArt } from "./art";

/** Steps through 0..count-1 while on screen, until the visitor takes over. */
function useAutoStep(count: number, ms: number) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const still = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing || !visible || still) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => clearTimeout(t);
  }, [step, playing, visible, still, count, ms]);
  const choose = (i: number) => { setStep(i); setPlaying(false); };
  return { ref, step, choose, playing: playing && !still, toggle: () => setPlaying((p) => !p) };
}

const Title = ({ title, text }: { title: string; text: string }) => (
  <header className="text-center">
    <h2 className="text-3xl font-bold text-brand">{title}</h2>
    <p className="mt-2 text-slate-500">{text}</p>
  </header>
);

const PlayButton = ({ playing, toggle }: { playing: boolean; toggle: () => void }) => (
  <button onClick={toggle} className="btn-ghost !py-1.5">{playing ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Play</>}</button>
);

/** Numbered stops on a line that fills up to the current one. */
function Stops({ items, step, choose }: { items: { name: string; icon: typeof Clock }[]; step: number; choose: (i: number) => void }) {
  return (
    <div className="relative mt-10">
      <div className="absolute left-[10%] right-[10%] top-7 h-1 rounded bg-slate-200">
        <motion.div className="h-full rounded bg-brand-500" animate={{ width: `${(step / (items.length - 1)) * 100}%` }} />
      </div>
      <ol className="relative grid grid-cols-5">
        {items.map((s, i) => (
          <li key={s.name} className="flip-stop">
            <button onClick={() => choose(i)} aria-current={i === step ? "step" : undefined} className="flex w-full flex-col items-center gap-2">
              <motion.span animate={{ scale: i === step ? 1.18 : 1 }}
                className={`grid h-14 w-14 place-items-center rounded-full border-4 border-white shadow-md transition-colors ${i <= step ? "bg-brand text-white" : "bg-slate-100 text-slate-500"}`}>
                <s.icon size={22} />
              </motion.span>
              <span className={`text-[11px] font-semibold sm:text-sm ${i === step ? "text-brand" : "text-slate-500"}`}>{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const journey = [
  { name: "Register", icon: UserPlus, art: Buildings, text: "Add your branches, shifts and employees.", href: "/company/employees" },
  { name: "Attend", icon: Fingerprint, art: ConnectArt, text: "Staff check in at a terminal and records sync.", href: "/company/attendance" },
  { name: "Leave", icon: Palmtree, art: LeaveArt, text: "Employees apply and managers approve.", href: "/company/leave" },
  { name: "Pay", icon: Wallet, art: PayslipArt, text: "Worked hours feed payroll and payslips.", href: "/company/payroll" },
  { name: "Report", icon: BarChart3, art: CalendarArt, text: "Review attendance and monthly summaries.", href: "/company/reports" },
];

export function JourneyFlow() {
  const { ref, step, choose, playing, toggle } = useAutoStep(journey.length, 3200);
  const current = journey[step];
  const Picture = current.art;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".flip-stop", { opacity: 0, y: 30, stagger: 0.12, scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    }, ref);
    return () => ctx.revert();
  }, [ref]);

  return (
    <section ref={ref} className="bg-white px-5 py-16">
      <Title title="One flow, from joining to payslip" text="Tap a stage to explore it." />
      <div className="mx-auto max-w-4xl">
        <Stops items={journey} step={step} choose={choose} />
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="card mt-8 grid items-center gap-6 p-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-blue-50 p-4"><Picture /></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-500">Stage {step + 1} of {journey.length}</p>
              <h3 className="mt-1 text-2xl font-bold text-brand">{current.name}</h3>
              <p className="mt-2 text-slate-600">{current.text}</p>
              <Link href={current.href} className="btn-ghost mt-4">See the demo screen <ArrowRight size={15} /></Link>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-4 text-center"><PlayButton playing={playing} toggle={toggle} /></div>
      </div>
    </section>
  );
}

const roles = [
  { key: "company", icon: Building2, text: "Staff, shifts, leave and payroll" },
  { key: "employee", icon: UserRound, text: "Attendance, leave and payslips" },
  { key: "reseller", icon: Handshake, text: "Customers and renewals" },
];

export function RoleFlow() {
  const [role, setRole] = useState(roles[0]);
  const portal = portals[role.key];
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <Title title="Who does what" text="Select a role to see its screens." />
      <div className="mt-8 text-center">
        <span className="bg-hero inline-grid h-20 w-20 place-items-center rounded-full text-sm font-extrabold text-white shadow-[0_0_0_10px_#2563eb1a]">Nexora</span>
      </div>
      <svg viewBox="0 0 300 50" preserveAspectRatio="none" className="h-12 w-full" aria-hidden>
        {[50, 150, 250].map((x, i) => (
          <path key={x} d={`M150 0 C150 30 ${x} 20 ${x} 50`} fill="none" vectorEffect="non-scaling-stroke" strokeWidth={2} strokeDasharray="5 6"
            stroke={roles[i] === role ? "#2563eb" : "#cbd5e1"} />
        ))}
      </svg>
      <div className="grid grid-cols-3 gap-3">
        {roles.map((r) => (
          <button key={r.key} onClick={() => setRole(r)} aria-pressed={r === role}
            className={`rounded-2xl border p-3 text-center transition sm:p-5 ${r === role ? "-translate-y-1 border-brand bg-brand text-white shadow-xl" : "border-slate-200 bg-white text-slate-600"}`}>
            <r.icon className="mx-auto" />
            <span className="mt-2 block text-xs font-bold sm:text-sm">{portals[r.key].name}</span>
            <span className="mt-1 hidden text-xs opacity-80 sm:block">{r.text}</span>
          </button>
        ))}
      </div>
      <motion.div key={role.key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="card mt-4 p-5 text-center">
        <ul className="flex flex-wrap justify-center gap-2">
          {portal.sections.map((s) => <li key={s.slug} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-brand">{s.title}</li>)}
        </ul>
        <Link href={`/${role.key}`} className="btn mt-4">Open {portal.name} demo <ArrowRight size={15} /></Link>
      </motion.div>
    </section>
  );
}

const pipeline = [
  { name: "Scan", icon: Fingerprint, record: "Sample Employee A scans at 09:58" },
  { name: "Sync", icon: RefreshCw, record: "The record reaches the server" },
  { name: "Shift rules", icon: Clock, record: "Compared with the 10:00 shift: on time" },
  { name: "Attendance", icon: CalendarCheck, record: "The day is marked Present" },
  { name: "Payslip", icon: FileText, record: "Hours are added to the month’s payroll" },
];

export function AttendancePipeline() {
  const { ref, step, choose, playing, toggle } = useAutoStep(pipeline.length, 2400);
  return (
    <section ref={ref} className="bg-white px-5 py-16">
      <Title title="From fingerprint to payslip" text="Follow one sample record through the system." />
      <div className="mx-auto max-w-3xl">
        <Stops items={pipeline} step={step} choose={choose} />
        <div className="bg-hero mt-8 min-h-24 rounded-2xl p-5 text-center text-white" role="status">
          <AnimatePresence mode="wait">
            <motion.p key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} className="py-3 text-lg font-semibold">{pipeline[step].record}</motion.p>
          </AnimatePresence>
        </div>
        <div className="mt-4 text-center"><PlayButton playing={playing} toggle={toggle} /></div>
      </div>
    </section>
  );
}

type Leave = "draft" | "review" | "approved" | "rejected";

const Node = ({ icon: Icon, label, state }: { icon: typeof Clock; label: string; state: "waiting" | "now" | "done" | "stopped" }) => {
  const look = { waiting: "border-slate-200 bg-white text-slate-400", now: "border-brand-500 bg-blue-50 text-brand", done: "border-emerald-500 bg-emerald-50 text-emerald-700", stopped: "border-red-400 bg-red-50 text-red-700" }[state];
  return (
    <motion.li animate={{ scale: state === "now" ? 1.07 : 1 }} className={`flex w-40 flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center text-xs font-semibold ${look}`}>
      <Icon size={26} /> {label}
    </motion.li>
  );
};

export function LeaveFlow() {
  const [state, setState] = useState<Leave>("draft");
  const decided = state === "approved" || state === "rejected";
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <Title title="Try a leave approval" text="Play both sides of a 2-day sample request." />
      <ol className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row">
        <Node icon={Send} label="Employee applies" state={state === "draft" ? "now" : "done"} />
        <ArrowRight className="rotate-90 text-slate-300 sm:rotate-0" />
        <Node icon={UserRound} label="Manager reviews" state={state === "draft" ? "waiting" : state === "review" ? "now" : "done"} />
        <ArrowRight className="rotate-90 text-slate-300 sm:rotate-0" />
        <Node icon={state === "rejected" ? X : Check} label={state === "rejected" ? "Employee notified" : "HR records, balance updates"} state={state === "approved" ? "done" : state === "rejected" ? "stopped" : "waiting"} />
      </ol>
      <div className="card mx-auto mt-6 max-w-md p-5 text-center">
        <p className="text-sm text-slate-500">Annual leave balance</p>
        <motion.p key={state === "approved" ? 6 : 8} initial={{ scale: 1.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-3xl font-extrabold text-brand">{state === "approved" ? 6 : 8} days</motion.p>
        <p role="status" className="mt-1 text-sm font-medium">{{ draft: "Ready to apply.", review: "Waiting for the manager.", approved: "Approved. 2 days deducted.", rejected: "Rejected. The balance is unchanged." }[state]}</p>
        <div className="mt-4 flex justify-center gap-3">
          {state === "draft" && <button className="btn" onClick={() => setState("review")}><Send size={15} /> Apply for leave</button>}
          {state === "review" && (
            <>
              <button className="btn !bg-emerald-700" onClick={() => setState("approved")}><Check size={15} /> Approve</button>
              <button className="btn !bg-red-700" onClick={() => setState("rejected")}><X size={15} /> Reject</button>
            </>
          )}
          {decided && <button className="btn-ghost" onClick={() => setState("draft")}><RotateCcw size={15} /> Try again</button>}
        </div>
      </div>
    </section>
  );
}
