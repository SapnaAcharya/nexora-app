"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge, Tabs } from "@/components/ui";

type Notify = (message: string) => void;

const marks: Record<string, string> = { Present: "bg-emerald-50 text-emerald-700", Late: "bg-amber-50 text-amber-800", Absent: "bg-red-50 text-red-700", Off: "bg-slate-100 text-slate-500" };
// Deterministic sample pattern, so server and browser render the same thing.
const sample = (day: number, weekday: number) => (weekday === 6 ? "Off" : day % 11 === 0 ? "Absent" : day % 7 === 0 ? "Late" : "Present");

export function AttendanceCalendar() {
  const [offset, setOffset] = useState(0);
  const first = new Date(Date.UTC(2026, 11 + offset, 1));
  const count = new Date(Date.UTC(2026, 12 + offset, 0)).getUTCDate();
  const lead = first.getUTCDay();
  return (
    <section className="card p-5">
      <header className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">{first.toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}</h2>
        <span className="flex gap-1">
          <button className="btn-ghost !p-2" onClick={() => setOffset(offset - 1)} aria-label="Previous month"><ChevronLeft size={16} /></button>
          <button className="btn-ghost !p-2" onClick={() => setOffset(offset + 1)} aria-label="Next month"><ChevronRight size={16} /></button>
        </span>
      </header>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d} className="py-1 font-semibold text-slate-500">{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={`x${i}`} />)}
        {Array.from({ length: count }, (_, i) => {
          const status = sample(i + 1, (lead + i) % 7);
          return (
            <div key={i} className={`rounded-lg py-2 ${marks[status]}`}>
              <b>{i + 1}</b>
              <span className="hidden text-[10px] sm:block">{status}</span>
              <span className="block text-[10px] sm:hidden">{status[0]}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function SettingsView({ notify }: { notify: Notify }) {
  const [tab, setTab] = useState("General");
  const fields: Record<string, string[]> = { General: ["Organization name", "Contact email", "Phone"], Attendance: ["Office start time", "Grace minutes", "Weekly off"], Notifications: [] };
  const [on, setOn] = useState([true, false, true]);
  return (
    <section className="card max-w-2xl p-6">
      <Tabs id="settings" tabs={Object.keys(fields)} value={tab} onChange={setTab} />
      <form key={tab} className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); notify("Demo only: settings are not saved."); }}>
        {fields[tab].map((f) => <label key={f} className="block text-sm font-medium text-slate-700">{f}<input className="field mt-1" placeholder={f} /></label>)}
        {tab === "Notifications" && ["Email alerts", "SMS alerts", "Daily summary"].map((label, i) => (
          <div key={label} className="flex items-center justify-between text-sm">
            {label}
            <button type="button" role="switch" aria-checked={on[i]} aria-label={label} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}
              className={`flex h-6 w-11 rounded-full p-0.5 transition-colors ${on[i] ? "justify-end bg-brand-500" : "justify-start bg-slate-300"}`}>
              <motion.span layout className="h-5 w-5 rounded-full bg-white shadow" />
            </button>
          </div>
        ))}
        <button className="btn">Save changes</button>
      </form>
    </section>
  );
}

export function ProfileView({ name, role, notify }: { name: string; role: string; notify: Notify }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[18rem_1fr]">
      <section className="card p-6 text-center">
        <span className="bg-hero mx-auto grid h-20 w-20 place-items-center rounded-full text-2xl font-bold text-white">{name.split(" ").map((w) => w[0]).slice(-2).join("")}</span>
        <h2 className="mt-3 font-bold">{name}</h2>
        <p className="text-sm text-slate-500">{role}</p>
      </section>
      <form className="card grid gap-4 p-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); notify("Demo only: profile is not saved."); }}>
        {[["Full name", name], ["Email", "sample@example.com"], ["Phone", "98XXXXXXXX"], ["Address", "Sample address"]].map(([label, value]) => (
          <label key={label} className="text-sm font-medium text-slate-700">{label}<input className="field mt-1" defaultValue={value} /></label>
        ))}
        <div className="sm:col-span-2"><button className="btn">Update profile</button></div>
      </form>
    </div>
  );
}

export function TasksView() {
  const [tasks, setTasks] = useState([
    { title: "Submit citizenship copy", due: "Dec 28", done: false },
    { title: "Complete safety training", due: "Jan 05", done: false },
    { title: "Review December timesheet", due: "Dec 31", done: false },
    { title: "Read leave policy", due: "Dec 15", done: true },
  ]);
  const [tab, setTab] = useState("Open");
  return (
    <section className="card max-w-2xl p-5">
      <Tabs id="tasks" tabs={["Open", "Done"]} value={tab} onChange={setTab} />
      <ul className="mt-4 space-y-2">
        <AnimatePresence initial={false}>
          {tasks.filter((t) => t.done === (tab === "Done")).map((t) => (
            <motion.li layout key={t.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: 30 }} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
              <button role="checkbox" aria-checked={t.done} aria-label={t.title} onClick={() => setTasks(tasks.map((x) => (x === t ? { ...x, done: !x.done } : x)))}
                className={`grid h-5 w-5 place-items-center rounded border ${t.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300"}`}>
                {t.done && <Check size={13} />}
              </button>
              <span className={`flex-1 text-sm ${t.done ? "text-slate-400 line-through" : ""}`}>{t.title}</span>
              <Badge>{t.due}</Badge>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

export function NotificationsView() {
  const [read, setRead] = useState<number[]>([]);
  const items = ["Your leave request is awaiting approval.", "November payslip is available.", "Office closed on a sample holiday.", "Please update your profile photo."];
  return (
    <section className="card max-w-2xl p-5">
      <button className="mb-3 text-sm font-medium text-brand-500" onClick={() => setRead(items.map((_, i) => i))}>Mark all as read</button>
      <ul className="space-y-2">
        {items.map((text, i) => (
          <li key={text}>
            <button onClick={() => setRead([...read, i])} className={`flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm ${read.includes(i) ? "text-slate-500" : "bg-blue-50 font-medium"}`}>
              <Bell size={16} className="shrink-0 text-brand-500" /> <span className="flex-1">{text}</span>
              {!read.includes(i) && <span className="h-2 w-2 rounded-full bg-brand-500" aria-label="Unread" />}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
