"use client";
import { motion } from "motion/react";
import { BarChart3, CalendarCheck, Clock, Fingerprint, Palmtree, Users, Wallet } from "lucide-react";

const bob = (i: number) => ({ animate: { y: [0, -10, 0] }, transition: { duration: 3, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" as const } });

/** Module icons floating in a row. */
export function ModuleRow() {
  return (
    <ul className="flex flex-wrap justify-center gap-3" aria-hidden>
      {[Users, Fingerprint, CalendarCheck, Clock, Palmtree, Wallet, BarChart3].map((Icon, i) => (
        <motion.li key={i} {...bob(i)} className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand shadow-xl"><Icon size={26} /></motion.li>
      ))}
    </ul>
  );
}

/** Nexora in the middle with customer offices linked around it. */
export function PartnerScene() {
  const offices = [[60, 46], [340, 46], [44, 206], [356, 206], [200, 250]];
  return (
    <svg viewBox="0 0 400 290" className="mx-auto w-full max-w-md" role="img" aria-label="A reseller supports several customer offices.">
      {offices.map(([x, y], i) => (
        <g key={i}>
          <path d={`M200 140 L${x} ${y}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} strokeDasharray="4 6" />
          <circle r={5} fill="#fff" className="motion-reduce:hidden"><animateMotion path={`M200 140 L${x} ${y}`} dur="2.2s" begin={`-${i * 0.45}s`} repeatCount="indefinite" /></circle>
          <circle cx={x} cy={y} r={30} fill="#fff" />
          <path d={`M${x - 12} ${y + 14} v-24 h16 v24 M${x + 4} ${y - 2} h10 v16 M${x - 17} ${y + 14} h36`} fill="none" stroke="#1e3a8a" strokeWidth={3} />
        </g>
      ))}
      <motion.circle cx={200} cy={140} r={46} fill="#93c5fd" opacity={0.35} animate={{ r: [46, 58, 46] }} transition={{ duration: 3, repeat: Infinity }} />
      <circle cx={200} cy={140} r={40} fill="#fff" />
      <text x={200} y={145} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e3a8a">Nexora</text>
    </svg>
  );
}
