"use client";
import { motion } from "motion/react";
import { Buildings, CalendarArt, LeaveArt, PayslipArt, ShiftArt } from "./art";

const byCategory: Record<string, () => React.ReactNode> = { attendance: CalendarArt, leave: LeaveArt, payroll: PayslipArt, shifts: ShiftArt };

/** Drawing for a post without an uploaded cover, chosen by its category. */
export function CategoryArt({ category, className = "" }: { category: string; className?: string }) {
  const Picture = byCategory[category.toLowerCase()] ?? Buildings;
  return <div className={`grid place-items-center overflow-hidden bg-blue-50 p-3 ${className}`}><div className="w-full max-w-64"><Picture /></div></div>;
}

/** A week of days with an article card dropping in, to show the weekly rhythm. */
export function WeeklyScene() {
  return (
    <svg viewBox="0 0 420 190" className="mx-auto w-full max-w-md" role="img" aria-label="A new article is published every week.">
      {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
        <g key={i}>
          <motion.rect x={14 + i * 57} y={140} width={46} height={40} rx={10} fill="#fff"
            animate={{ opacity: [0.2, 0.9, 0.2] }} transition={{ duration: 3.5, delay: i * 0.5, repeat: Infinity }} />
          <text x={37 + i * 57} y={166} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e3a8a">{d}</text>
        </g>
      ))}
      {[[60, -6, 0], [170, 0, 0.6], [280, 6, 1.2]].map(([x, tilt, delay]) => (
        <motion.g key={x} animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeInOut" }}>
          <g transform={`rotate(${tilt} ${x + 40} 68)`}>
            <rect x={x} y={14} width={80} height={108} rx={10} fill="#fff" />
            <rect x={x + 8} y={22} width={64} height={40} rx={6} fill="#60a5fa" />
            <circle cx={x + 24} cy={36} r={7} fill="#fde68a" />
            <path d={`M${x + 8} 62 l22 -18 l16 14 l10 -7 l16 11 z`} fill="#1e3a8a" />
            {[76, 90, 104].map((y, i) => <rect key={y} x={x + 8} y={y} width={i === 2 ? 36 : 64} height={6} rx={3} fill="#bfdbfe" />)}
          </g>
        </motion.g>
      ))}
    </svg>
  );
}
