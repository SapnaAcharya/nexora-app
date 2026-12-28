"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as L from "lucide-react";
import { useStill } from "@/components/ds/use-still";

// The 16 features of the live site, grouped, each with a small product preview.
// Everything inside a preview is demonstration data.
const STEP_MS = 5000;

type Tone = "ok" | "wait" | "info";
type Preview =
  | { kind: "rows"; rows: [string, string, string, Tone][] }
  | { kind: "bars"; bars: [string, number, string][] }
  | { kind: "steps"; subject: string; steps: string[] }
  | { kind: "shifts" }
  | { kind: "dashboard" }
  | { kind: "roles" };
type Feature = { icon: L.LucideIcon; title: string; text: string; preview: Preview };

const categories: { name: string; icon: L.LucideIcon; features: Feature[] }[] = [
  {
    name: "Attendance",
    icon: L.Fingerprint,
    features: [
      { icon: L.Clock, title: "Web-Based T&A", text: "Access your time & attendance system from anywhere via browser — no installation needed.",
        preview: { kind: "rows", rows: [["Office computer", "Opened in the browser", "Online", "ok"], ["Laptop at home", "Opened in the browser", "Online", "ok"], ["Phone", "Opened in the browser", "Online", "ok"]] } },
      { icon: L.RefreshCw, title: "Auto-Sync Devices", text: "Seamless sync with Face, Fingerprint, Palm, and Card biometric devices.",
        preview: { kind: "rows", rows: [["Face terminal", "Head office", "Synced", "ok"], ["Fingerprint terminal", "Branch", "Synced", "ok"], ["Palm terminal", "Warehouse", "Syncing", "wait"], ["Card reader", "Main gate", "Synced", "ok"]] } },
      { icon: L.SlidersHorizontal, title: "Flexible Shift Scheduling", text: "Fixed, rotating, and dynamic shift rosters to match any work schedule.", preview: { kind: "shifts" } },
      { icon: L.FileText, title: "Attendance Reports", text: "Daily and monthly reports: late-in, early-out, absent, OT, and more.",
        preview: { kind: "bars", bars: [["On time", 84, "42"], ["Late in", 8, "4"], ["Early out", 4, "2"], ["Absent", 2, "1"], ["Overtime", 12, "6"]] } },
      { icon: L.Zap, title: "Real-Time Data", text: "Live attendance data transmission from devices to the cloud — no delays.",
        preview: { kind: "rows", rows: [["Employee A", "9:00 AM · Head office", "Received", "ok"], ["Employee B", "9:02 AM · Branch", "Received", "ok"], ["Employee C", "9:04 AM · Warehouse", "Received", "ok"]] } },
    ],
  },
  {
    name: "Payroll & Leave",
    icon: L.Wallet,
    features: [
      { icon: L.CircleDollarSign, title: "Payroll Management", text: "Automated salary calculation, payslip generation, and payroll reports in minutes.",
        preview: { kind: "rows", rows: [["Employee A", "Rs. 36,000", "Payslip ready", "ok"], ["Employee B", "Rs. 34,400", "Payslip ready", "ok"], ["Employee C", "Rs. 38,200", "Calculating", "wait"]] } },
      { icon: L.CalendarDays, title: "Flexible Leave", text: "Configurable leave policies, approval workflows, and leave balance tracking.",
        preview: { kind: "bars", bars: [["Casual leave", 60, "6 of 10 left"], ["Sick leave", 80, "8 of 10 left"], ["Annual leave", 45, "9 of 20 left"]] } },
      { icon: L.BadgeCheck, title: "Multi-Level Approvals", text: "Configurable approval chains for leave, overtime, and attendance requests.",
        preview: { kind: "steps", subject: "Overtime request · Employee A · 3 hours", steps: ["Requested", "Supervisor", "Branch manager", "HR"] } },
    ],
  },
  {
    name: "People & Work",
    icon: L.Users,
    features: [
      { icon: L.UserRound, title: "Employee Self-Service", text: "Empower employees to view attendance, apply for leave, and update profiles.",
        preview: { kind: "rows", rows: [["My attendance", "This month", "View", "info"], ["Apply for leave", "6 casual days left", "Apply", "info"], ["My profile", "Phone and address", "Update", "info"]] } },
      { icon: L.ClipboardList, title: "Tasks, Meetings & Todos", text: "Assign tasks, schedule meetings, and track to-dos — all in one collaborative workspace.",
        preview: { kind: "rows", rows: [["Month-end report", "Assigned to Employee A", "Done", "ok"], ["Team meeting", "Today, 10:00 AM", "Scheduled", "info"], ["Update employee files", "Due Friday", "To do", "wait"]] } },
      { icon: L.Briefcase, title: "Vacancies & Recruitment", text: "Post job openings, manage applicants, and streamline your entire hiring process.",
        preview: { kind: "steps", subject: "Accounts Officer · Applicant B", steps: ["Applied", "Shortlisted", "Interview", "Hired"] } },
    ],
  },
  {
    name: "Performance & Training",
    icon: L.TrendingUp,
    features: [
      { icon: L.Presentation, title: "Performance Appraisal", text: "Set goals, conduct appraisals, and track employee performance with structured reviews.",
        preview: { kind: "bars", bars: [["Attendance", 92, "92%"], ["Task completion", 78, "78%"], ["Teamwork", 85, "85%"], ["Goals met", 70, "70%"]] } },
      { icon: L.GraduationCap, title: "Training & Resources", text: "Manage employee training programs, track progress, and centralise learning resources.",
        preview: { kind: "bars", bars: [["Induction", 100, "Completed"], ["Device handling", 65, "65%"], ["Payroll basics", 30, "30%"]] } },
    ],
  },
  {
    name: "Platform & Admin",
    icon: L.ShieldCheck,
    features: [
      { icon: L.BarChart3, title: "Graphical Dashboard", text: "Visual analytics and real-time charts for instant insights on workforce performance.", preview: { kind: "dashboard" } },
      { icon: L.ShieldCheck, title: "Multiple Admin Privilege", text: "Role-based access control with granular permissions for each admin level.", preview: { kind: "roles" } },
      { icon: L.Building2, title: "Multi Branch Support", text: "Manage multiple branches and locations from a single centralized platform.",
        preview: { kind: "bars", bars: [["Head office", 94, "30 of 32"], ["Branch", 94, "17 of 18"], ["Warehouse", 80, "8 of 10"]] } },
    ],
  },
];

const tones: Record<Tone, string> = { ok: "bg-emerald-50 text-emerald-700", wait: "bg-amber-50 text-amber-800", info: "bg-blue-50 text-brand" };
const slide = (i: number) => ({ initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.1 + i * 0.1 } });

function Rows({ rows }: { rows: [string, string, string, Tone][] }) {
  return (
    <ul className="space-y-2.5">
      {rows.map(([title, meta, badge, tone], i) => (
        <motion.li key={title} {...slide(i)} className="flex items-center gap-3 rounded-xl border border-slate-100 px-3 py-3">
          <span className="min-w-0 flex-1"><b className="block text-sm text-slate-800">{title}</b><span className="text-xs text-slate-500">{meta}</span></span>
          <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{badge}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function Bars({ bars }: { bars: [string, number, string][] }) {
  return (
    <ul className="space-y-4">
      {bars.map(([label, value, text], i) => (
        <li key={label}>
          <p className="flex justify-between text-xs"><span className="text-slate-600">{label}</span><b className="tabular-nums text-slate-800">{text}</b></p>
          <span className="mt-1.5 block h-3 overflow-hidden rounded bg-slate-100">
            <motion.span className="block h-full rounded bg-brand-500" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ delay: 0.15 + i * 0.1, duration: 0.7 }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Steps({ subject, steps }: { subject: string; steps: string[] }) {
  return (
    <div>
      <p className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-800">{subject}</p>
      <ol className="mt-8 flex">
        {steps.map((name, i) => (
          <li key={name} className="relative flex flex-1 flex-col items-center gap-2 text-center text-xs">
            {i > 0 && <motion.span className="absolute right-1/2 top-[18px] h-0.5 w-full origin-left bg-emerald-500" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: i * 0.6, duration: 0.4 }} />}
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.6 + 0.3, type: "spring" }} className="relative grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white"><L.Check size={16} /></motion.span>
            {name}
          </li>
        ))}
      </ol>
    </div>
  );
}

const shifts = [["Fixed", [[25, 50]]], ["Rotating", [[0, 30], [35, 30], [70, 30]]], ["Dynamic", [[10, 20], [45, 45]]]] as const;

function Shifts() {
  return (
    <div className="space-y-4">
      {shifts.map(([name, blocks], i) => (
        <div key={name} className="flex items-center gap-3 text-xs">
          <span className="w-16 text-slate-600">{name}</span>
          <span className="relative h-7 flex-1 rounded bg-slate-100">
            {blocks.map(([left, width], j) => (
              <motion.span key={left} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: i * 0.25 + j * 0.15 }} style={{ left: `${left}%`, width: `${width}%` }} className="absolute inset-y-0 origin-left rounded bg-brand-500" />
            ))}
          </span>
        </div>
      ))}
      <p className="flex justify-between pl-[4.75rem] text-[10px] text-slate-400"><span>06:00</span><span>14:00</span><span>22:00</span></p>
    </div>
  );
}

const week = [["Sun", 88], ["Mon", 94], ["Tue", 90], ["Wed", 96], ["Thu", 92], ["Fri", 89]] as const;

function Dashboard() {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {[["Present", "46"], ["Late", "4"], ["On leave", "3"]].map(([label, value], i) => (
          <motion.div key={label} {...slide(i)} className="rounded-xl border border-slate-100 p-3"><p className="text-xs text-slate-500">{label}</p><p className="font-display text-2xl font-extrabold text-navy">{value}</p></motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-500">Attendance this week (%)</p>
      <div className="mt-2 flex h-32 items-end gap-3">
        {week.map(([day, value], i) => (
          <span key={day} className="flex h-full flex-1 flex-col justify-end text-center text-[10px] text-slate-500">
            {value}
            <motion.span style={{ height: `${value}%` }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.3 + i * 0.08 }} className="my-1 block origin-bottom rounded-t bg-brand-500" />
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

const roles: Record<string, boolean[]> = { Admin: [true, true, true, true], HR: [true, true, true, false], "Branch manager": [true, true, false, false], Employee: [true, false, false, false] };
const rights = ["View attendance", "Approve leave", "Run payroll", "Manage users"];

function Roles() {
  const [role, setRole] = useState("Admin");
  return (
    <div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Role">
        {Object.keys(roles).map((name) => <button key={name} type="button" onClick={() => setRole(name)} aria-pressed={role === name} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${role === name ? "bg-brand text-white" : "bg-slate-100 text-slate-600 hover:bg-blue-50"}`}>{name}</button>)}
      </div>
      <ul className="mt-4 space-y-2">
        {rights.map((right, i) => {
          const allowed = roles[role][i];
          return (
            <li key={right} className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-3 text-sm">
              <span className={allowed ? "text-slate-800" : "text-slate-400"}>{right}</span>
              <motion.span key={`${role}-${allowed}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }} className={`flex items-center gap-1 text-xs font-semibold ${allowed ? "text-emerald-700" : "text-slate-400"}`}>
                {allowed ? <><L.Check size={14} /> Allowed</> : <><L.Lock size={13} /> No access</>}
              </motion.span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Screen({ preview }: { preview: Preview }) {
  switch (preview.kind) {
    case "rows": return <Rows rows={preview.rows} />;
    case "bars": return <Bars bars={preview.bars} />;
    case "steps": return <Steps subject={preview.subject} steps={preview.steps} />;
    case "shifts": return <Shifts />;
    case "dashboard": return <Dashboard />;
    case "roles": return <Roles />;
  }
}

/** The product window showing one feature. */
function Panel({ feature }: { feature: Feature }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-blue-900/10">
      <figcaption className="flex items-center justify-between gap-3 bg-brand px-4 py-3 text-white">
        <span className="flex items-center gap-2 text-sm font-bold"><feature.icon size={16} /> {feature.title}</span>
        <span className="whitespace-nowrap rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">Demonstration data</span>
      </figcaption>
      <div className="min-h-[20rem] p-5">
        <AnimatePresence mode="wait">
          <motion.div key={feature.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <Screen preview={feature.preview} />
          </motion.div>
        </AnimatePresence>
      </div>
    </figure>
  );
}

export function FeatureExplorer() {
  const [category, setCategory] = useState(0);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const [hover, setHover] = useState(false);
  const still = useStill();
  const { features } = categories[category];
  const feature = features[index];
  // Walks through the category until the visitor takes over; pauses under the pointer.
  const playing = !touched && !hover && !still;

  useEffect(() => {
    // Not on small screens: the preview opens inside the list there, so the page would jump.
    if (!playing || !window.matchMedia("(min-width: 1024px)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % features.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, index, features.length]);

  // Pointing at a category or a feature shows it; on touch screens, tapping does.
  const pickCategory = (i: number) => {
    setCategory(i);
    setIndex(0);
  };

  return (
    <div className="mt-10" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onPointerDown={() => setTouched(true)} onKeyDown={() => setTouched(true)}>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Feature category">
        {categories.map((c, i) => (
          <button key={c.name} type="button" onClick={() => pickCategory(i)} onPointerEnter={(e) => e.pointerType === "mouse" && category !== i && pickCategory(i)} aria-pressed={category === i} className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ${category === i ? "text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-brand"}`}>
            {category === i && <motion.span layoutId="feature-category" className="absolute inset-0 rounded-full bg-brand" />}
            <c.icon size={16} className="relative" /> <span className="relative">{c.name}</span>
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl items-start gap-6 lg:grid-cols-[1fr_1.15fr]">
        <ul className="space-y-2">
          {features.map((f, i) => {
            const on = i === index;
            return (
              <li key={f.title}>
                <button type="button" onClick={() => setIndex(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setIndex(i)} onFocus={() => setIndex(i)} aria-pressed={on} className={`relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border p-4 text-left transition ${on ? "border-brand-500 bg-white shadow-lg shadow-blue-900/10" : "border-transparent hover:bg-white"}`}>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition ${on ? "bg-brand text-white" : "bg-blue-50 text-brand"}`}><f.icon size={20} /></span>
                  <span>
                    <span className="block font-bold text-slate-900">{f.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-500">{f.text}</span>
                  </span>
                  {on && playing && <motion.span key={`${category}-${i}`} className="absolute bottom-0 left-0 hidden h-1 w-full origin-left bg-brand-500 lg:block" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: STEP_MS / 1000, ease: "linear" }} />}
                </button>
                {on && <div className="mt-2 lg:hidden"><Panel feature={f} /></div>}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:sticky lg:top-24 lg:block"><Panel feature={feature} /></div>
      </div>
    </div>
  );
}
