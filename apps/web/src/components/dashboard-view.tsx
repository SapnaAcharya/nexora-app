"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { PanelsTopLeft, CalendarCheck, Fingerprint, Palmtree, Users, Wallet, Newspaper, Building2 } from "lucide-react";

const modules = [
  { name: "Weekly Blog", icon: Newspaper, href: "/admin/blog", note: "Write and schedule articles" },
  { name: "Website", icon: PanelsTopLeft, href: "/admin/website", note: "Edit text, plans and FAQ" },
  { name: "Company applications", icon: Building2, href: "/admin/companies", note: "Review onboarding requests" },
  { name: "Employees", icon: Users },
  { name: "Attendance", icon: CalendarCheck },
  { name: "Leave", icon: Palmtree },
  { name: "Payroll", icon: Wallet },
  { name: "Devices", icon: Fingerprint },
];

export function DashboardView({ name }: { name: string }) {
  return (
    <>
      <h1 className="text-2xl font-bold text-brand">Namaste, {name}</h1>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map((m, i) => {
          const card = (
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              whileHover={m.href ? { y: -5 } : undefined}
              className={`h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm ${m.href ? "hover:shadow-xl" : "opacity-60"}`}>
              <m.icon className="text-brand-500" />
              <p className="mt-4 font-semibold">{m.name}</p>
              <p className="text-xs text-slate-500">{m.note ?? "Not built yet"}</p>
            </motion.div>
          );
          return m.href ? <Link key={m.name} href={m.href}>{card}</Link> : <div key={m.name}>{card}</div>;
        })}
      </div>
    </>
  );
}
