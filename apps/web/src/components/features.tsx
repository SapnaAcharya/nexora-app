"use client";
import { motion } from "motion/react";
import { BarChart3, Building2, CalendarClock, CheckCheck, Fingerprint, Palmtree, UserRound, Wallet } from "lucide-react";

const features = [
  [Fingerprint, "Auto-Sync Devices", "Keep data between terminals and server in step."],
  [Wallet, "Payroll Management", "Turn worked hours into wages with less effort."],
  [Palmtree, "Flexible Leave", "Leave types and balances that match your policy."],
  [CalendarClock, "Shift Scheduling", "Plan timetables and rotating shifts."],
  [Building2, "Multi Branch", "Manage every location from one place."],
  [CheckCheck, "Multi-Level Approvals", "Route requests to the right people."],
  [UserRound, "Self-Service", "Employees see attendance and apply for leave."],
  [BarChart3, "Reports", "Clear attendance reports and dashboards."],
] as const;

export function Features() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-center text-3xl font-bold text-brand">Everything HR needs</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(([Icon, title, text], i) => (
          <motion.article key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.07 }} whileHover={{ y: -6 }}
            className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-xl">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white"><Icon size={20} /></span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
