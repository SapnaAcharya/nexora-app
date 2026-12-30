"use client";
import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { Briefcase, CalendarCheck, ChartNoAxesCombined, FileText, GraduationCap, UserPlus, Users, Wallet } from "lucide-react";

// Clockwise from the top. x and y are the card's centre, as a percentage of the drawing.
const cards = [
  { title: "HR", text: "Manage Your People", icon: Users, tone: "bg-blue-100 text-blue-600", x: 50, y: 9 },
  { title: "Attendance", text: "Track & Monitor", icon: CalendarCheck, tone: "bg-emerald-100 text-emerald-600", x: 78, y: 23.7 },
  { title: "Performance Appraisal", text: "Evaluate Growth", icon: ChartNoAxesCombined, tone: "bg-violet-100 text-violet-600", x: 86.5, y: 50 },
  { title: "Training", text: "Plan & Learn", icon: GraduationCap, tone: "bg-sky-100 text-sky-700", x: 78, y: 76.3 },
  { title: "Resources", text: "Access Resources", icon: FileText, tone: "bg-rose-100 text-rose-600", x: 50, y: 91 },
  { title: "Vacancies", text: "Find Opportunities", icon: Briefcase, tone: "bg-amber-100 text-amber-600", x: 22, y: 76.3 },
  { title: "Onboarding", text: "Welcome & Integrate", icon: UserPlus, tone: "bg-teal-100 text-teal-600", x: 13.5, y: 50 },
  { title: "Payroll", text: "Process Payroll", icon: Wallet, tone: "bg-indigo-100 text-indigo-600", x: 22, y: 23.7 },
];

// The cards lean a few pixels after the mouse.
function lean(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", `${((e.clientX - box.left) / box.width - 0.5) * 18}px`);
  e.currentTarget.style.setProperty("--py", `${((e.clientY - box.top) / box.height - 0.5) * 14}px`);
}

function settle(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty("--px");
  e.currentTarget.style.removeProperty("--py");
}

/** The product areas circling the Nexora logo. On phones the cards become a two-column list. */
export function HeroOrbit() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div onPointerMove={lean} onPointerLeave={settle} className="relative grid grid-cols-2 gap-2.5 [container-type:inline-size] sm:block sm:aspect-[8/5]">
      <span className="absolute -inset-x-3 -inset-y-4 rounded-3xl bg-[url(/hero/office-bg.svg)] bg-cover bg-center shadow-xl shadow-blue-900/10 ring-4 ring-white" aria-hidden />
      <svg viewBox="0 0 640 400" className="absolute inset-0 hidden h-full w-full text-blue-300 sm:block" fill="none" stroke="currentColor" aria-hidden>
        {cards.map((c, i) => <line key={c.title} className="orbit-pulse text-blue-600" x1="320" y1="200" x2={c.x * 6.4} y2={c.y * 4} pathLength={100} strokeWidth="3" strokeDasharray="10 200" strokeDashoffset="10" style={{ animationDelay: `${2 + i}s` }} />)}
        {cards.map((c) => <line key={c.title} className={`text-blue-600 transition-opacity duration-300 ${active === c.title ? "opacity-100" : "opacity-0"}`} x1="320" y1="200" x2={c.x * 6.4} y2={c.y * 4} strokeWidth="2.5" />)}
      </svg>

      <div className="orbit-pop col-span-2 mx-auto grid aspect-square w-40 place-items-center rounded-full bg-white shadow-2xl shadow-blue-900/15 ring-8 ring-blue-100/70 sm:absolute sm:left-1/2 sm:top-1/2 sm:w-[32%] sm:-translate-x-1/2 sm:-translate-y-1/2">
        <Image src="/brand/logo.png" alt="Nexora HRMS" width={3955} height={2003} priority className="h-auto w-[78%]" sizes="200px" />
      </div>

      {cards.map((c, i) => (
        <div key={c.title} onPointerEnter={() => setActive(c.title)} onPointerLeave={() => setActive(null)} style={{ "--x": `${c.x}%`, "--y": `${c.y}%`, "--dx": `${50 - c.x}cqw`, "--dy": `${(50 - c.y) * 0.625}cqw`, animationDelay: `${0.5 + i * 0.12}s` } as CSSProperties} className={`orbit-card transition-[translate,opacity] duration-300 ease-out sm:absolute sm:left-[var(--x)] sm:top-[var(--y)] sm:w-[27%] sm:translate-x-[calc(-50%+var(--px,0px))] sm:translate-y-[calc(-50%+var(--py,0px))] ${active && active !== c.title ? "opacity-50" : ""}`}>
          <div className="orbit-spot flex h-full items-center gap-2 rounded-2xl bg-white/95 p-2 shadow-lg shadow-blue-900/10 ring-1 ring-blue-100" style={{ animationDelay: `${2 + i}s` }}>
            <span style={{ animationDelay: `${2 + i}s` }} className={`orbit-lit grid h-10 w-10 shrink-0 place-items-center rounded-xl sm:h-[6.5cqw] sm:w-[6.5cqw] ${c.tone}`}><c.icon className="h-[55%] w-[55%]" aria-hidden /></span>
            <span className="min-w-0 leading-tight">
              <b className="block text-xs text-navy sm:text-[2.1cqw]">{c.title}</b>
              <span className="block text-[10px] text-slate-500 sm:text-[1.6cqw]">{c.text}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
