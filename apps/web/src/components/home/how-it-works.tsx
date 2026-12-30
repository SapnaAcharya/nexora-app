"use client";
import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { CalendarCheck, Check, Fingerprint, GraduationCap, Target, UserPlus, UserRound, Users, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/ds";

// A scroll story through the seven capabilities. Every name and figure in the pictures is sample data.
const rise = (i: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 + i * 0.18 } });
const row = "flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2.5 text-sm";

function Meter({ label, value, i }: { label: string; value: number; i: number }) {
  return (
    <div>
      <p className="flex justify-between text-xs text-slate-600">{label}<b className="text-navy">{value}%</b></p>
      <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-slate-100">
        <motion.span className="block h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ delay: 0.2 + i * 0.2, duration: 0.8 }} />
      </span>
    </div>
  );
}

function Profile() {
  return (
    <div>
      <motion.div {...rise(0)} className="flex items-center gap-3">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-violet-600 text-white"><UserRound size={26} /></span>
        <p className="text-sm text-slate-500"><b className="block text-base text-navy">Sample Employee</b>Employee profile</p>
      </motion.div>
      <div className="mt-4 space-y-2">
        {[["Department", "Finance"], ["Designation", "Officer"], ["Documents", "3 on file"]].map(([k, v], i) => <motion.p key={k} {...rise(i + 1)} className={row}><span className="text-slate-500">{k}</span><b className="text-navy">{v}</b></motion.p>)}
      </div>
    </div>
  );
}

function Payslip() {
  return (
    <div className="rounded-2xl border-2 border-brand p-4">
      <p className="font-bold text-navy">Payslip · sample</p>
      {[["Salary", "Rs. 30,000"], ["Allowances", "+ Rs. 5,000"], ["Deductions", "− Rs. 2,000"]].map(([k, v], i) => <motion.p key={k} {...rise(i)} className="mt-3 flex justify-between text-sm text-slate-500"><span>{k}</span><span className="tabular-nums">{v}</span></motion.p>)}
      <motion.p {...rise(4)} className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-lg font-bold text-navy"><span>Net pay</span><span>Rs. 33,000</span></motion.p>
    </div>
  );
}

function Attendance() {
  return (
    <div className="text-center">
      <span className="relative mx-auto grid h-24 w-24 place-items-center overflow-hidden rounded-3xl bg-navy text-sky-300">
        <Fingerprint size={62} strokeWidth={1.2} />
        <motion.span className="absolute inset-x-3 h-0.5 bg-emerald-300 shadow-[0_0_12px_3px_#6ee7b7]" initial={{ top: "14%" }} animate={{ top: ["14%", "86%", "14%"] }} transition={{ duration: 1.6 }} />
      </span>
      <div className="mt-4 space-y-2 text-left">
        {[["Check-in", "9:00 AM"], ["Check-out", "5:00 PM"], ["Working hours", "8h 00m"]].map(([k, v], i) => <motion.p key={k} {...rise(i + 3)} className={row}><span className="text-slate-500">{k}</span><b className="tabular-nums text-navy">{v}</b></motion.p>)}
      </div>
    </div>
  );
}

function Appraisal() {
  return (
    <div className="space-y-5">
      {[["Goals met", 80], ["Teamwork", 72], ["Task completion", 90]].map(([label, value], i) => <Meter key={label} label={label as string} value={value as number} i={i} />)}
      <motion.p {...rise(5)} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2.5 text-sm font-semibold text-emerald-700"><Check size={16} /> Review completed</motion.p>
    </div>
  );
}

function Training() {
  return (
    <div>
      <p className="text-xs font-bold text-navy">Training schedule</p>
      <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-[11px] text-slate-500">
        {["Sun", "Mon", "Tue", "Wed", "Thu"].map((d) => <span key={d}>{d}</span>)}
        {Array.from({ length: 10 }, (_, i) => {
          const on = [1, 3, 7].indexOf(i);
          return <span key={i} className="h-12 rounded-lg bg-slate-100">{on >= 0 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + on * 0.3, type: "spring" }} className="grid h-full place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-600 text-white"><GraduationCap size={18} /></motion.span>}</span>;
        })}
      </div>
      <div className="mt-5"><Meter label="Learning progress" value={65} i={3} /></div>
    </div>
  );
}

function Vacancy() {
  return (
    <div>
      <motion.p {...rise(0)} className="rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-semibold text-navy">Job opening · Accounts Officer</motion.p>
      <div className="mt-3 space-y-2">
        {[["Applicant A", "Applied", "bg-slate-100 text-slate-600"], ["Applicant B", "Shortlisted", "bg-violet-100 text-violet-700"], ["Applicant C", "Interview", "bg-blue-100 text-brand"], ["Applicant D", "Selected", "bg-emerald-100 text-emerald-700"]].map(([name, stage, tone], i) => (
          <motion.p key={name} {...rise(i + 1)} className={row}><span className="flex items-center gap-2 text-slate-700"><UserRound size={15} className="text-slate-400" /> {name}</span><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{stage}</span></motion.p>
        ))}
      </div>
    </div>
  );
}

function Onboarding() {
  return (
    <div>
      <p className="text-xs font-bold text-navy">New joiner checklist</p>
      <div className="mt-3 space-y-2">
        {["Registration", "Documents collected", "Department assigned", "Onboarding complete"].map((item, i) => (
          <p key={item} className={`${row} !justify-start gap-3 text-slate-700`}>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-slate-100"><motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.4, type: "spring" }} className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white"><Check size={13} /></motion.span></span>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

const steps = [
  { name: "HR", title: "Human Resource Management", icon: Users, Scene: Profile, points: ["Employee profiles and records", "Department and designation management", "Employee information and documentation"] },
  { name: "Payroll", title: "Payroll Management", icon: Wallet, Scene: Payslip, points: ["Salary processing", "Allowances and deductions", "Payslip management"] },
  { name: "Attendance", title: "Attendance Management", icon: CalendarCheck, Scene: Attendance, points: ["Check-in and check-out", "Shift and working-hour management", "Attendance tracking", "ZKTeco and Hikvision device compatibility"] },
  { name: "Appraisal", title: "Performance Appraisal", icon: Target, Scene: Appraisal, points: ["Employee performance evaluation", "Goals and KPI tracking", "Performance reviews"] },
  { name: "Training", title: "Training and Resources", icon: GraduationCap, Scene: Training, points: ["Employee training", "Learning and development", "Training schedules and resources"] },
  { name: "Vacancies", title: "Vacancy Management", icon: UserPlus, Scene: Vacancy, points: ["Job openings", "Recruitment tracking", "Candidate management"] },
  { name: "Onboarding", title: "Employee Onboarding", icon: Check, Scene: Onboarding, points: ["New employee registration", "Employee documentation", "Onboarding process management"] },
];
type Step = (typeof steps)[number];

function Text({ step }: { step: Step }) {
  return (
    <div>
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 text-white"><step.icon size={23} /></span>
      <h3 className="font-display mt-4 text-2xl font-extrabold text-navy">{step.title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
        {step.points.map((point) => <li key={point} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand-500" />{point}</li>)}
      </ul>
    </div>
  );
}

const Picture = ({ step }: { step: Step }) => (
  <figure className="card flex min-h-[22rem] flex-col p-5 shadow-xl shadow-blue-900/10">
    <div className="flex flex-1 flex-col justify-center" aria-hidden><step.Scene /></div>
    <figcaption className="mt-3 text-right text-[10px] text-slate-400">Sample data</figcaption>
  </figure>
);

/** Phones and tablets: one module after another, each picture playing as it comes into view. */
function Stacked({ step }: { step: Step }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return (
    <li ref={ref} className="space-y-4">
      <Text step={step} />
      <div className="min-h-[22rem]">{seen && <Picture step={step} />}</div>
    </li>
  );
}

export function HowItWorks() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const filled = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(steps.length - 1, Math.floor(p * steps.length))));

  // Choosing a tab scrolls to the middle of that module's part of the story.
  const go = (i: number) => {
    const el = track.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / steps.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const step = steps[active];

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-slate-50 px-5 pt-14">
        <SectionHeading eyebrow="How it works" title="One Platform. Every HR Operation." text="From managing employees and payroll to tracking attendance, performance, training and recruitment, Nexora brings every essential workforce operation together." />

        {/* The tall track gives the scroll distance; the panel inside stays on screen. */}
        <div ref={track} className="relative hidden h-[310vh] lg:block">
          <div className="sticky top-24 mx-auto max-w-5xl">
            <div className="flex justify-between gap-2" role="group" aria-label="Module">
              {steps.map((s, i) => (
                <button key={s.name} type="button" onClick={() => go(i)} aria-pressed={active === i} className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold ${active === i ? "text-white" : "text-slate-500 hover:text-brand"}`}>
                  {active === i && <motion.span layoutId="story-tab" className="absolute inset-0 rounded-full bg-brand" />}
                  <s.icon size={15} className="relative" /><span className="relative">{s.name}</span>
                </button>
              ))}
            </div>
            <span className="mt-3 block h-1 overflow-hidden rounded-full bg-slate-200" aria-hidden><motion.span style={{ width: filled }} className="block h-full bg-gradient-to-r from-brand-500 to-violet-500" /></span>
            <div className="mt-6 min-h-[22rem]">
              <AnimatePresence mode="wait">
                <motion.div key={step.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.25 }} className="grid grid-cols-2 items-center gap-12">
                  <Text step={step} />
                  <Picture step={step} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ol className="mx-auto mt-10 max-w-md space-y-10 pb-14 lg:hidden">
          {steps.map((s) => <Stacked key={s.name} step={s} />)}
        </ol>
      </section>
    </MotionConfig>
  );
}
