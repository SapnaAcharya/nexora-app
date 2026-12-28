"use client";
import { AnimatePresence, motion } from "motion/react";
import { Bell, Clock, Lock, Mail, MapPin, ShieldCheck } from "lucide-react";

// Illustrative app screens for the privacy policy. The labels come from the policy's own wording.
const screens: Record<string, { title: string; icon?: typeof Lock; note?: string; rows?: string[] }> = {
  overview: { title: "Your privacy", icon: ShieldCheck, note: "We respect your privacy." },
  why: { title: "Why we collect", rows: ["Accounts", "Attendance", "Leave and payroll", "Communication", "HR reports", "App support", "Compliance"] },
  "data-0": { title: "Your profile", rows: ["Full name", "Employee ID", "Official email", "Mobile number", "Job title", "Department"] },
  "data-1": { title: "Attendance", icon: Clock, note: "Clock in / Clock out", rows: ["Work schedules", "Leave records"] },
  "data-2": { title: "Device and usage", rows: ["Device type", "OS version", "App usage logs", "Error reports"] },
  "data-3": { title: "Location", icon: MapPin, note: "Used with your permission to verify work-site presence." },
  disclosure: { title: "Who may receive it", rows: ["Your employer", "Service providers", "Legal authorities", "Business successor"] },
  security: { title: "Data security", icon: Lock, rows: ["Encryption", "Access controls", "Regular reviews"] },
  changes: { title: "Policy updates", icon: Bell, note: "Significant updates are notified in the app." },
  contact: { title: "Contact us", icon: Mail, note: "Ask our support team about your data." },
};

export function Phone({ screen }: { screen: string }) {
  const { title, icon: Icon, note, rows } = screens[screen] ?? screens.overview;
  return (
    <div aria-hidden="true" className="mx-auto h-[29rem] w-60 rounded-[2.5rem] border-[10px] border-slate-900 bg-slate-50 shadow-2xl shadow-blue-900/20 print:hidden">
      <div className="mx-auto h-5 w-24 rounded-b-2xl bg-slate-900" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={screen} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.22 }} className="px-4 py-4 text-center">
          <p className="text-sm font-extrabold text-brand">{title}</p>
          {Icon && (
            <motion.span animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity }} className="mx-auto mt-5 grid h-20 w-20 place-items-center rounded-full bg-brand text-white ring-8 ring-blue-100">
              <Icon size={34} />
            </motion.span>
          )}
          {note && <p className="mt-4 text-xs leading-5 text-slate-600">{note}</p>}
          <ul className="mt-4 space-y-2">
            {rows?.map((row, i) => (
              <motion.li key={row} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 shadow-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-500" />{row}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** On small screens there is no side column, so the phone sits next to its text. */
export function InlinePhone({ screen }: { screen: string }) {
  return <div className="mt-5 lg:hidden"><Phone screen={screen} /></div>;
}
