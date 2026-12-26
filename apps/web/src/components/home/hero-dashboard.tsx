"use client";
import { useEffect, useState } from "react";
import { useStill } from "@/components/ds/use-still";
import { AnimatePresence, animate, motion } from "motion/react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Banknote, CalendarCheck, Clock, Fingerprint, LayoutDashboard, Table2, Users, Wifi } from "lucide-react";

// A working dashboard preview. Every name, branch and figure is demonstration data.
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
// Per day: [on time, late, on leave]. The last day is "today".
const branches = {
  "Head office": [[26, 3, 2], [28, 2, 1], [27, 2, 2], [29, 1, 1], [27, 3, 1], [27, 2, 2]],
  Branch: [[14, 2, 1], [15, 1, 1], [13, 3, 1], [16, 1, 0], [15, 1, 1], [15, 2, 1]],
} as const;
const views = ["All branches", "Head office", "Branch"] as const;
const staff = { "All branches": 50, "Head office": 32, Branch: 18 };
const series = [["onTime", "On time", "#2a78d6"], ["late", "Late", "#eda100"], ["leave", "On leave", "#4a3aa7"]] as const;

const arrivals = [
  { name: "Employee A", branch: "Head office", time: "9:00 AM", via: "LAN" },
  { name: "Employee B", branch: "Branch", time: "9:02 AM", via: "WAN" },
  { name: "Employee C", branch: "Head office", time: "9:04 AM", via: "Wi-Fi" },
  { name: "Employee D", branch: "Branch", time: "9:07 AM", via: "GPRS" },
  { name: "Employee E", branch: "Head office", time: "9:09 AM", via: "LAN" },
];

function Count({ to }: { to: number }) {
  const still = useStill();
  const [value, setValue] = useState(0);
  useEffect(() => {
    const run = animate(0, to, { duration: still ? 0 : 1.1, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => run.stop();
  }, [to, still]);
  return <span className="tabular-nums">{value}</span>;
}

export function HeroDashboard() {
  const [view, setView] = useState<(typeof views)[number]>("All branches");
  const [table, setTable] = useState(false);
  const [tick, setTick] = useState(2);
  const still = useStill();

  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setTick((t) => t + 1), 2800);
    return () => clearInterval(timer);
  }, [still]);

  const names = view === "All branches" ? (["Head office", "Branch"] as const) : ([view] as const);
  const data = days.map((day, d) => {
    const sum = (i: number) => names.reduce((total, n) => total + branches[n][d][i], 0);
    return { day, onTime: sum(0), late: sum(1), leave: sum(2) };
  });
  const today = data[data.length - 1];
  const stats = [["Employees", staff[view]], ["Present", today.onTime + today.late], ["Late", today.late], ["On leave", today.leave]] as const;
  const feed = [0, 1, 2].map((i) => ({ ...arrivals[(tick - i) % arrivals.length], key: tick - i }));

  return (
    <div className="overflow-hidden rounded-2xl bg-white text-left text-slate-700 shadow-[0_50px_100px_-20px_#000a] ring-1 ring-white/30">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
        <p className="flex items-center gap-2 text-xs font-bold text-navy">
          <span className="flex gap-1" aria-hidden>{["bg-red-400", "bg-amber-400", "bg-emerald-400"].map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />)}</span>
          Attendance overview
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-brand">Demonstration data</span>
        </p>
        <div className="flex gap-1" role="group" aria-label="Branch">
          {views.map((v) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${view === v ? "bg-brand text-white" : "text-slate-500 hover:bg-slate-200"}`}>{v}</button>
          ))}
        </div>
      </div>

      <div className="flex">
        <div className="hidden flex-col items-center gap-3 border-r border-slate-100 px-3 py-4 md:flex" aria-hidden>
          {[LayoutDashboard, Clock, CalendarCheck, Banknote, Users].map((Icon, i) => <span key={i} className={`grid h-9 w-9 place-items-center rounded-xl ${i ? "text-slate-400" : "bg-blue-50 text-brand"}`}><Icon size={18} /></span>)}
        </div>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-100 p-3">
                <p className="text-[11px] text-slate-500">{label} {label !== "Employees" && "today"}</p>
                <p className="font-display mt-1 text-2xl font-extrabold text-navy"><Count to={value} /></p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.7fr_1fr]">
            <div className="min-w-0 rounded-xl border border-slate-100 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-navy">This week</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  {series.map(([key, label, color]) => <span key={key} className="flex items-center gap-1"><span style={{ background: color }} className="h-2.5 w-2.5 rounded-sm" />{label}</span>)}
                  <button type="button" onClick={() => setTable(!table)} aria-pressed={table} className="flex items-center gap-1 font-semibold text-brand-500 hover:underline"><Table2 size={12} /> {table ? "Chart" : "Table"}</button>
                </div>
              </div>
              <div className="mt-2 h-48">
                {table ? (
                  <table className="w-full text-center text-xs">
                    <thead><tr className="text-slate-500"><th className="py-1 text-left font-medium">Day</th>{series.map(([key, label]) => <th key={key} className="font-medium">{label}</th>)}</tr></thead>
                    <tbody>{data.map((row) => <tr key={row.day} className="border-t border-slate-100"><th className="py-1 text-left font-medium">{row.day}</th>{series.map(([key]) => <td key={key} className="tabular-nums">{row[key]}</td>)}</tr>)}</tbody>
                  </table>
                ) : (
                  <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 500, height: 192 }}>
                    <BarChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: -28 }} barCategoryGap="30%">
                      <CartesianGrid vertical={false} stroke="#eef2f7" />
                      <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
                      <Tooltip cursor={{ fill: "#eff6ff" }} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} itemStyle={{ color: "#334155" }} />
                      {series.map(([key, label, color], i) => <Bar key={key} dataKey={key} name={label} stackId="day" fill={color} stroke="#fff" strokeWidth={1} maxBarSize={34} radius={i === series.length - 1 ? [4, 4, 0, 0] : 0} isAnimationActive={!still} />)}
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 p-3">
              <p className="flex items-center justify-between text-xs font-bold text-navy">Device check-ins <span className="flex items-center gap-1 text-[10px] text-emerald-700"><Wifi size={11} /> Syncing</span></p>
              <ul className="mt-2 space-y-2">
                <AnimatePresence initial={false} mode="popLayout">
                  {feed.map((a) => (
                    <motion.li layout key={a.key} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px]">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-navy text-sky-300"><Fingerprint size={17} /></span>
                      <span className="min-w-0 flex-1"><b className="block truncate text-slate-800">{a.name}</b><span className="text-slate-500">{a.branch} · {a.via}</span></span>
                      <span className="tabular-nums text-slate-500">{a.time}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
