"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Tabs } from "@/components/ui";
import { Buildings, CalendarArt, LeaveArt, PayslipArt } from "./art";

const groups: Record<string, string[]> = {
  Attendance: ["Daily and monthly views", "Shift and timetable planning", "Manual entry and corrections", "Terminal list by branch"],
  Leave: ["Leave types and balances", "Apply from employee self-service", "Approval flow", "Leave calendar"],
  Payroll: ["Salary structure", "Attendance-based inputs", "Payslips", "Monthly summaries"],
  People: ["Employee directory", "Departments and branches", "Recruitment and training", "Performance reviews"],
};

const art: Record<string, () => React.ReactNode> = { Attendance: CalendarArt, Leave: LeaveArt, Payroll: PayslipArt, People: () => <Buildings /> };

export function FeatureTabs() {
  const [tab, setTab] = useState("Attendance");
  const Picture = art[tab];
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <div className="flex justify-center"><Tabs id="features" tabs={Object.keys(groups)} value={tab} onChange={setTab} /></div>
      <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid items-center gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-blue-50 p-5"><Picture /></div>
        <ul className="space-y-3">
        {groups[tab].map((f) => <li key={f} className="card flex items-center gap-3 p-4 text-sm"><Check size={16} className="text-brand-500" /> {f}</li>)}
      </ul>
      </motion.div>
    </div>
  );
}
