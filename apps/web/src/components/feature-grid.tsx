// import Image from "next/image";
import { Briefcase, CalendarCheck, FileText, GraduationCap, Sparkles, TrendingUp, UserPlus, Users, Wallet } from "lucide-react";

const modules = [
  { name: "HR", icon: Users, tone: "bg-blue-100 text-blue-600" },
  { name: "Attendance", icon: CalendarCheck, tone: "bg-emerald-100 text-emerald-600" },
  { name: "Performance Appraisal", icon: TrendingUp, tone: "bg-violet-100 text-violet-600" },
  { name: "Training", icon: GraduationCap, tone: "bg-sky-100 text-sky-700" },
  { name: "Resources", icon: FileText, tone: "bg-rose-100 text-rose-600" },
  { name: "Vacancies", icon: Briefcase, tone: "bg-amber-100 text-amber-600" },
  { name: "Onboarding", icon: UserPlus, tone: "bg-teal-100 text-teal-600" },
  { name: "Payroll", icon: Wallet, tone: "bg-indigo-100 text-indigo-600" },
  { name: "AI Assistant", icon: Sparkles, tone: "bg-violet-100 text-violet-600" },
];

export function FeatureGrid() {
  return (
    <div className="mx-auto w-full max-w-lg text-center">
      {/* <Image src="/brand/logo.png" alt="Nexora HRMS" width={160} height={79} className="mx-auto mix-blend-multiply" /> */}
      <h2 className="font-display mt-3 text-3xl font-extrabold text-navy">A Complete HR Solution</h2>
      <p className="mt-2 text-slate-600">From people management to performance, all in one place.</p>

      <ul className="mt-4 grid grid-cols-3 gap-3">
        {modules.map((m) => (
          <li key={m.name} className="flex flex-col items-center gap-2 rounded-2xl bg-white px-2 py-3 shadow-sm">
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${m.tone}`}>
              <m.icon size={22} aria-hidden />
            </span>
            <span className="text-sm font-bold text-navy">{m.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}