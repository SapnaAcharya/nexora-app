import { BarChart3, Clock, UserRound, Users, Wallet } from "lucide-react";

const items = [
  ["Smart Attendance", Clock],
  ["Workforce Management", Users],
  ["Employee Management", UserRound],
  ["Payroll Automation", Wallet],
  ["Real-Time Reporting", BarChart3],
] as const;

/**
 * A band of product areas moving left to right. The track holds two identical halves and
 * slides by exactly one of them, so the loop has no gap or jump. CSS only; pauses on hover.
 */
export function Marquee() {
  return (
    <div className="marquee overflow-hidden border-y border-slate-200 bg-white py-4">
      <p className="sr-only">{items.map(([label]) => label).join(", ")}</p>
      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((half) => (
          <ul key={half} className="marquee-half flex shrink-0">
            {/* Listed twice so that one half is wider than very large screens. */}
            {[...items, ...items].map(([label, Icon], i) => (
              <li key={i} className={`flex items-center gap-3 pr-8 ${i >= items.length ? "marquee-copy" : ""}`}>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-brand"><Icon size={17} /></span>
                <span className="font-display whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.16em] text-navy">{label}</span>
                <span className="ml-5 h-1.5 w-1.5 rotate-45 bg-brand-500" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
