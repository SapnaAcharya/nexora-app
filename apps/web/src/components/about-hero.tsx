import Image from "next/image";
import { ArrowRight, Briefcase, CalendarCheck, ChartColumn, Database, GraduationCap, Headphones, Users } from "lucide-react";
import { Reveal } from "@/components/anim/reveal";

const heroCards = [
  { name: "HR", note: "Manage your people", icon: Users, color: "bg-blue-600", position: "lg:left-[18%] lg:top-[4%]" },
  { name: "Attendance", note: "Track and monitor", icon: CalendarCheck, color: "bg-purple-500", position: "lg:right-[6%] lg:top-0" },
  { name: "Payroll", note: "Process payroll", icon: Database, color: "bg-green-500", position: "lg:left-0 lg:top-[26%]" },
  { name: "Performance appraisal", note: "Evaluate growth", icon: ChartColumn, color: "bg-amber-500", position: "lg:right-0 lg:top-[26%]" },
  { name: "Training", note: "Plan and learn", icon: GraduationCap, color: "bg-violet-500", position: "lg:left-0 lg:bottom-[12%]" },
  { name: "Onboarding", note: "Welcome and integrate", icon: Briefcase, color: "bg-teal-500", position: "lg:right-0 lg:bottom-[12%]" },
];

export function AboutHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-blue-100 pb-28 pt-14 sm:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative z-10">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-brand">
              <Users size={16} aria-hidden /> About Nexora HRMS
            </p>
            <h1 className="font-display mt-6 text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
              {title.split(/(Nexora HRMS)/i).map((part, i) =>
                i % 2 ? <span key={i} className="text-brand underline decoration-brand-500/60 decoration-wavy decoration-2 underline-offset-8">{part}</span> : part,
              )}
            </h1>
            {children && <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">{children}</p>}
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#journey" className="btn !rounded-full">See what it covers <ArrowRight size={16} aria-hidden /></a>
              <a href="#talk" className="btn-ghost !rounded-full bg-white">Talk to our team <Headphones size={16} aria-hidden /></a>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-1/2 hidden aspect-square w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[28px] border-blue-200/40 lg:block" aria-hidden />
          <div className="relative lg:px-10 lg:pt-28">
            <Image src="/hero/office.jpg" alt="A team working together in an office" width={1200} height={800} priority className="h-auto w-full rounded-3xl object-cover [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_75%)]" />
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:contents">
            {heroCards.map((c) => (
              <li key={c.name} className={`flex items-center gap-3 rounded-xl border border-white bg-white/85 p-3 shadow-lg shadow-blue-900/5 backdrop-blur lg:absolute ${c.position}`}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white ${c.color}`}><c.icon size={20} aria-hidden /></span>
                <span>
                  <span className="block text-sm font-bold leading-tight text-navy">{c.name}</span>
                  <span className="block text-xs text-slate-500">{c.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full fill-white" aria-hidden>
        <path d="M0 40 C240 0 480 10 720 50 S1200 90 1440 30 V90 H0Z" />
      </svg>
    </section>
  );
}
