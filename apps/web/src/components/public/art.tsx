"use client";
import { motion } from "motion/react";

// Small decorative drawings used on the home page. All share a 200 x 120 canvas.
const Art = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 200 120" className={`w-full ${className}`} aria-hidden>{children}</svg>
);
const grow = (delay: number) => ({ initial: { scale: 0, opacity: 0 }, whileInView: { scale: 1, opacity: 1 }, viewport: { once: true }, transition: { delay, type: "spring" as const } });
const float = { animate: { y: [0, -5, 0] }, transition: { duration: 3, repeat: Infinity, ease: "easeInOut" as const } };

const Tick = ({ x, y, delay = 0.6 }: { x: number; y: number; delay?: number }) => (
  <motion.g {...grow(delay)}>
    <circle cx={x} cy={y} r={14} fill="#1baf7a" />
    <path d={`M${x - 6} ${y} l4 5 l8 -10`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </motion.g>
);

/** A row of office buildings; used for "set up" and for plan size. */
export function Buildings({ count = 3, className }: { count?: number; className?: string }) {
  const all = [[72, 56], [20, 38], [128, 74]]; // x, height
  return (
    <Art className={className}>
      <rect x={10} y={108} width={180} height={4} rx={2} fill="#bfdbfe" />
      {all.slice(0, count).map(([x, h], b) => (
        <motion.g key={x} initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: b * 0.2 }}>
          <rect x={x} y={108 - h} width={52} height={h} rx={5} fill={["#1e3a8a", "#2563eb", "#60a5fa"][b]} />
          {Array.from({ length: Math.floor((h - 10) / 16) * 3 }, (_, i) => (
            <rect key={i} x={x + 8 + (i % 3) * 14} y={116 - h + Math.floor(i / 3) * 16} width={9} height={9} rx={2} fill="#dbeafe" />
          ))}
        </motion.g>
      ))}
    </Art>
  );
}

export function ConnectArt() {
  return (
    <Art>
    <g transform="translate(-12 0)">
      <rect x={30} y={26} width={48} height={70} rx={9} fill="#1e3a8a" />
      <path d="M43 62 a11 11 0 0 1 22 0 M48 67 v-5 a6 6 0 0 1 12 0 v8 M54 63 v9" fill="none" stroke="#7dd3fc" strokeWidth={2} strokeLinecap="round" />
      <path d="M82 61 H138" stroke="#2563eb" strokeWidth={2} strokeDasharray="4 6" />
      <circle r={5} fill="#2563eb" className="motion-reduce:hidden"><animateMotion path="M82 61 H138" dur="1.4s" repeatCount="indefinite" /></circle>
      <motion.path {...float} d="M146 80 a17 17 0 0 1 2-34 20 20 0 0 1 36 0 17 17 0 0 1-2 34 Z" fill="#dbeafe" stroke="#2563eb" strokeWidth={3} />
    </g>
    </Art>
  );
}

export function CalendarArt() {
  return (
    <Art>
      <rect x={45} y={10} width={110} height={100} rx={10} fill="#fff" stroke="#1e3a8a" strokeWidth={3} />
      <path d="M45 34 H155" stroke="#1e3a8a" strokeWidth={3} />
      {Array.from({ length: 15 }, (_, i) => (
        <motion.rect key={i} {...grow(i * 0.05)} x={55 + (i % 5) * 19} y={44 + Math.floor(i / 5) * 20} width={13} height={13} rx={3} fill={i === 7 ? "#eda100" : i === 12 ? "#f87171" : "#60a5fa"} />
      ))}
      <Tick x={155} y={100} />
    </Art>
  );
}

export function LeaveArt() {
  return (
    <Art>
      <motion.circle {...float} cx={150} cy={32} r={18} fill="#eda100" />
      <path d="M20 108 Q100 82 180 108 Z" fill="#fde68a" />
      <path d="M92 98 Q86 66 100 44" fill="none" stroke="#a16207" strokeWidth={6} strokeLinecap="round" />
      {["M100 44 Q72 26 52 48 Q78 40 100 44", "M100 44 Q96 14 66 14 Q88 24 100 44", "M100 44 Q116 16 142 22 Q116 28 100 44", "M100 44 Q130 38 142 62 Q120 46 100 44"].map((d) => (
        <motion.path key={d} d={d} fill="#1baf7a" animate={{ rotate: [0, 3, 0] }} transition={{ duration: 4, repeat: Infinity }} />
      ))}
      <Tick x={150} y={88} />
    </Art>
  );
}

export function PayslipArt() {
  return (
    <Art>
      <rect x={40} y={8} width={70} height={104} rx={8} fill="#fff" stroke="#1e3a8a" strokeWidth={3} />
      {[28, 44, 60, 76].map((y, i) => (
        <motion.path key={y} d={`M52 ${y} h${i % 2 ? 32 : 46}`} stroke="#93c5fd" strokeWidth={5} strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.ellipse key={i} {...grow(0.4 + i * 0.1)} cx={148} cy={102 - i * 10} rx={22} ry={8} fill="#eda100" stroke="#a16207" />
      ))}
      <Tick x={108} y={98} />
    </Art>
  );
}

export function ShiftArt() {
  return (
    <Art>
      <circle cx={52} cy={60} r={36} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={4} />
      <path d="M52 60 h16" stroke="#1e3a8a" strokeWidth={4} strokeLinecap="round" />
      <path d="M52 60 v-26" stroke="#2563eb" strokeWidth={3} strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 52 60" to="360 52 60" dur="5s" repeatCount="indefinite" />
      </path>
      {[[34, 104, "#60a5fa"], [54, 126, "#2563eb"], [74, 148, "#1e3a8a"]].map(([y, x, c], i) => (
        <motion.rect key={c} x={x} y={y} width={44} height={13} rx={4} fill={c as string} {...grow(i * 0.2)} />
      ))}
    </Art>
  );
}

export function SupportArt() {
  return (
    <Art className="max-w-xs">
      <path d="M58 68 V54 a42 42 0 0 1 84 0 v14" fill="none" stroke="#1e3a8a" strokeWidth={7} strokeLinecap="round" />
      <rect x={46} y={58} width={22} height={36} rx={9} fill="#2563eb" />
      <rect x={132} y={58} width={22} height={36} rx={9} fill="#2563eb" />
      <path d="M143 94 q0 16 -32 16" fill="none" stroke="#1e3a8a" strokeWidth={4} />
      <circle cx={106} cy={110} r={7} fill="#1e3a8a" />
      <motion.g {...float}>
        <rect x={78} y={38} width={44} height={30} rx={9} fill="#dbeafe" />
        {[90, 100, 110].map((x, i) => (
          <motion.circle key={x} cx={x} cy={53} r={3} fill="#2563eb" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }} />
        ))}
      </motion.g>
    </Art>
  );
}

export const moduleArt: Record<string, () => React.ReactNode> = { Attendance: CalendarArt, Leave: LeaveArt, Payroll: PayslipArt, Shifts: ShiftArt };
