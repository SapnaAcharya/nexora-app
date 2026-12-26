"use client";
import { useEffect, useState } from "react";
import { useStill } from "@/components/ds/use-still";
import { motion } from "motion/react";
import { Banknote, Briefcase, CalendarCheck, Check, Fingerprint, ListChecks, TrendingUp, UserRound } from "lucide-react";

// One employee's journey through the system. Names, sites, figures and rates are sample values.
const STEP_MS = 7000;

function Hire() {
  const [hired, setHired] = useState(false);
  return (
    <div className="space-y-2 text-xs">
      <p className="font-bold text-brand">Opening: Accounts Officer · sample</p>
      {["Applicant A", "Applicant B", "Applicant C"].map((name, i) => (
        <motion.div key={name} initial={{ opacity: 0, x: -40 }} animate={{ opacity: hired && i !== 1 ? 0.35 : 1, x: 0 }} transition={{ delay: hired ? 0 : i * 0.35 }}
          className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${hired && i === 1 ? "border-emerald-500 bg-emerald-50" : "border-slate-200"}`}>
          <UserRound size={18} className="text-brand-500" /> <span className="flex-1 font-medium">{name}</span>
          <span className="text-slate-500">{hired && i === 1 ? "Joined" : "Applied"}</span>
        </motion.div>
      ))}
      <button type="button" onClick={() => setHired(!hired)} className="btn w-full !py-2 text-xs">{hired ? "Start again" : "Hire Applicant B"}</button>
    </div>
  );
}

// y is the row's height as a percentage of the diagram.
const sites = [
  { name: "Head office", net: "LAN", y: 12 },
  { name: "Branch", net: "WAN", y: 37 },
  { name: "Warehouse", net: "Wi-Fi", y: 63 },
  { name: "Field site", net: "GPRS·3G·4G", y: 88 },
];

function Attend() {
  const [scan, setScan] = useState(0);
  const still = useStill();
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(() => setScan((s) => s + 1), 1700);
    return () => clearTimeout(timer);
  }, [scan, still]);
  const current = scan % sites.length;
  return (
    <>
      <div className="relative h-52">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {sites.map((s, i) => (
            <path key={s.name} d={`M32 ${s.y} C 41 ${s.y}, 39 50, 49 50 L 62 50`} fill="none" stroke={i === current ? "#2563eb" : "#cbd5e1"} strokeWidth={i === current ? 2.5 : 1.5} vectorEffect="non-scaling-stroke" />
          ))}
          <ellipse key={scan} rx={1.2} ry={2.2} fill="#2563eb" className="motion-reduce:hidden">
            <animate attributeName="opacity" values="1;1" dur="1.2s" />
            <animateMotion path={`M32 ${sites[current].y} C 41 ${sites[current].y}, 39 50, 49 50 L 62 50`} dur="1.2s" begin="indefinite" fill="freeze" ref={(el) => (el as SVGAnimationElement | null)?.beginElement()} />
          </ellipse>
        </svg>
        <span className="bg-hero absolute left-[49%] top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[10px] font-bold text-white shadow-[0_0_0_6px_#2563eb1a]">Nexora</span>
        {sites.map((s, i) => (
          <button key={s.name} type="button" onClick={() => setScan(i)} style={{ top: `${s.y}%` }}
            className={`absolute left-0 flex w-[32%] -translate-y-1/2 items-center gap-1.5 rounded-lg border px-2 py-1 text-left text-[11px] ${i === current ? "border-brand bg-brand text-white" : "border-slate-200 bg-white text-slate-700"}`}>
            <Fingerprint size={16} className="shrink-0" />
            <span className="leading-tight"><b className="block">{s.name}</b><span className="text-[9px] opacity-70">{s.net}</span></span>
          </button>
        ))}
        <div className="absolute right-0 top-1/2 w-[38%] -translate-y-1/2 overflow-hidden rounded-lg border border-slate-200 text-[11px] shadow-md">
          <p className="border-b border-slate-100 bg-slate-50 px-2 py-1.5 font-bold text-brand">Web browser · sample</p>
          {sites.map((s, i) => (
            <p key={s.name} className={`flex items-center justify-between gap-1 px-2 py-1.5 transition-colors ${i === current ? "bg-emerald-50" : ""}`}>
              <span className="truncate">{s.name}</span>
              <Check size={13} className={scan >= i ? "text-emerald-600" : "text-slate-200"} />
            </p>
          ))}
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] font-semibold text-brand">Thousands of T&amp;A terminals, one screen</p>
    </>
  );
}

function Leave() {
  const [approved, setApproved] = useState(false);
  return (
    <div className="text-xs">
      <p className="font-bold text-brand">Leave request · sample</p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-lg border border-slate-200 p-3">
        <p className="flex justify-between"><span className="font-medium">Sample Employee · 2 days</span>
          <span className={`rounded-full px-2 py-0.5 font-semibold ${approved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>{approved ? "Approved" : "Pending"}</span>
        </p>
      </motion.div>
      <ol className="mt-4 flex items-center">
        {["Applied", "Supervisor", "HR"].map((name, i) => {
          const done = i === 0 || approved;
          return (
            <li key={name} className="flex flex-1 flex-col items-center gap-1">
              <motion.span animate={{ scale: done ? [1, 1.25, 1] : 1 }} transition={{ delay: i * 0.3 }} className={`grid h-9 w-9 place-items-center rounded-full ${done ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"}`}><Check size={16} /></motion.span>
              {name}
            </li>
          );
        })}
      </ol>
      <button type="button" onClick={() => setApproved(!approved)} className="btn mt-5 w-full !py-2 text-xs">{approved ? "Reset" : "Approve request"}</button>
    </div>
  );
}

const tasks = ["Month-end report", "Team meeting, 10:00", "Update employee files", "Plan next week's shifts"];

function Work() {
  const [done, setDone] = useState<string[]>([tasks[0]]);
  return (
    <div className="text-xs">
      <p className="flex justify-between font-bold text-brand">Tasks &amp; meetings · sample <span>{done.length}/{tasks.length}</span></p>
      <span className="mt-2 block h-2 overflow-hidden rounded bg-slate-100"><motion.span className="block h-full bg-emerald-500" animate={{ width: `${(done.length / tasks.length) * 100}%` }} /></span>
      {tasks.map((task, i) => (
        <motion.label key={task} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2">
          <input type="checkbox" checked={done.includes(task)} onChange={() => setDone(done.includes(task) ? done.filter((t) => t !== task) : [...done, task])} className="accent-emerald-600" />
          <span className={done.includes(task) ? "text-slate-400 line-through" : "font-medium"}>{task}</span>
        </motion.label>
      ))}
    </div>
  );
}

const RATE = 200;

function Pay() {
  const [hours, setHours] = useState(180);
  return (
    <div className="text-xs">
      <label htmlFor="hours" className="flex justify-between font-bold text-brand">Hours worked this month <span className="tabular-nums">{hours} h</span></label>
      <input id="hours" type="range" min={40} max={240} step={4} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-2 w-full accent-blue-700" />
      <motion.div initial={{ opacity: 0, rotateX: 60 }} animate={{ opacity: 1, rotateX: 0 }} className="mx-auto mt-3 max-w-xs rounded-xl border-2 border-brand p-3">
        <p className="font-bold text-brand">Payslip · sample</p>
        <p className="mt-2 flex justify-between text-slate-500"><span>Hours</span><span className="tabular-nums">{hours}</span></p>
        <p className="flex justify-between text-slate-500"><span>Rate</span><span>Rs. {RATE}/h</span></p>
        <p className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-800"><span>Wages</span>
          <motion.span key={hours} initial={{ scale: 1.25 }} animate={{ scale: 1 }} className="tabular-nums">Rs. {(hours * RATE).toLocaleString("en-IN")}</motion.span>
        </p>
      </motion.div>
    </div>
  );
}

const goals = [["Attendance", 92], ["Task completion", 78], ["Teamwork", 85], ["Training", 60]] as const;

function Grow() {
  return (
    <div className="text-xs">
      <p className="font-bold text-brand">Performance appraisal · sample</p>
      {goals.map(([name, score], i) => (
        <div key={name} className="mt-3">
          <p className="flex justify-between"><span>{name}</span><b className="tabular-nums text-slate-800">{score}%</b></p>
          <span className="mt-1 block h-3 overflow-hidden rounded bg-slate-100">
            <motion.span className="block h-full rounded bg-brand-500" initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ delay: i * 0.2, duration: 0.8 }} />
          </span>
        </div>
      ))}
    </div>
  );
}

// The text under each stage comes from the feature descriptions.
const stages: { name: string; icon: typeof Check; Scene: () => React.ReactNode; text: string }[] = [
  { name: "Hire", icon: Briefcase, Scene: Hire, text: "Post job openings, manage applicants, and streamline your entire hiring process." },
  { name: "Attend", icon: Fingerprint, Scene: Attend, text: "Seamless sync with Face, Fingerprint, Palm, and Card biometric devices." },
  { name: "Leave", icon: CalendarCheck, Scene: Leave, text: "Configurable leave policies, approval workflows, and leave balance tracking." },
  { name: "Work", icon: ListChecks, Scene: Work, text: "Assign tasks, schedule meetings, and track to-dos — all in one collaborative workspace." },
  { name: "Pay", icon: Banknote, Scene: Pay, text: "Automated salary calculation, payslip generation, and payroll reports in minutes." },
  { name: "Grow", icon: TrendingUp, Scene: Grow, text: "Set goals, conduct appraisals, and track employee performance with structured reviews." },
];

export function EmployeeJourney() {
  const [step, setStep] = useState(1);
  const [touched, setTouched] = useState(false);
  const [hover, setHover] = useState(false);
  const still = useStill();
  // Plays by itself until the visitor takes over; pauses while the pointer is on it.
  const playing = !touched && !hover && !still;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % stages.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const node = (i: number) => {
    const { name, icon: Icon } = stages[i];
    const on = step === i;
    return (
      <button key={name} type="button" data-stage={name} onClick={() => { setStep(i); setTouched(true); }} aria-pressed={on} className="relative z-10 flex flex-col items-center gap-1 text-xs font-bold">
        <span className={`relative grid h-11 w-11 place-items-center rounded-full transition ${on ? "scale-110 bg-white text-brand shadow-[0_0_0_6px_#ffffff40]" : "bg-blue-500 hover:bg-blue-400"}`}>
          <Icon size={20} />
          {/* The employee moves from stage to stage. */}
          {on && <motion.span layoutId="employee" transition={{ type: "spring", stiffness: 70, damping: 14 }} className="absolute -right-3 -top-3 grid h-6 w-6 place-items-center rounded-full bg-amber-400 text-slate-900 shadow-lg"><UserRound size={14} /></motion.span>}
        </span>
        {name}
      </button>
    );
  };

  const stage = stages[step];
  return (
    <div className="mt-6" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onPointerDown={() => setTouched(true)} onKeyDown={() => setTouched(true)}>
      {/* A loop: left to right along the top, right to left along the bottom. */}
      <div className="relative grid grid-cols-3">
        <span className="absolute inset-x-[16%] top-[22px] border-t-2 border-dashed border-white/40" aria-hidden />
        {[0, 1, 2].map(node)}
      </div>

      <div className="relative mx-[16%] h-3 border-x-2 border-dashed border-white/40" aria-hidden />
      <div className="relative min-h-[17rem] rounded-2xl bg-white p-4 text-slate-700 shadow-2xl sm:p-5">
        <motion.div key={step} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <stage.Scene />
        </motion.div>
      </div>
      <div className="mx-[16%] h-3 border-x-2 border-dashed border-white/40" aria-hidden />

      <div className="relative grid grid-cols-3">
        <span className="absolute inset-x-[16%] top-[22px] border-t-2 border-dashed border-white/40" aria-hidden />
        {[5, 4, 3].map(node)}
      </div>

      <p className="mt-4 text-center leading-7 text-blue-100 sm:min-h-14">{stage.text}</p>
    </div>
  );
}
