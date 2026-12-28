"use client";
import { motion } from "motion/react";
import { Banknote, FileText, Fingerprint, ScanFace, Server } from "lucide-react";

// Illustrates the About text: terminals sync to Nexora, which produces reports and payroll.
const wires = ["M70 74 C70 108 180 88 180 118", "M290 74 C290 108 180 88 180 118", "M180 162 C180 194 70 172 70 204", "M180 162 C180 194 290 172 290 204"];
const nodes = [
  { x: 70, y: 30, label: "Fingerprint", icon: Fingerprint },
  { x: 290, y: 30, label: "Face terminal", icon: ScanFace },
  { x: 180, y: 140, label: "Nexora", icon: Server, main: true },
  { x: 70, y: 248, label: "Reports", icon: FileText },
  { x: 290, y: 248, label: "Payroll", icon: Banknote },
];

// The nodes that belong to each About tab: connectivity, reports, payroll.
const lit = [["Fingerprint", "Face terminal", "Nexora"], ["Nexora", "Reports"], ["Nexora", "Payroll"]];

export function SyncDiagram({ topic }: { topic: number }) {
  return (
    <svg viewBox="0 0 360 275" className="mx-auto w-full max-w-sm" role="img" aria-label="Attendance terminals sync with Nexora, which produces reports and payroll.">
      {wires.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#93c5fd" strokeOpacity={0.45} strokeWidth={2} />
          {/* A short bright dash travelling along the wire. */}
          <motion.path d={d} fill="none" stroke="#e0f2fe" strokeWidth={3.5} strokeLinecap="round" pathLength={100} strokeDasharray="8 100" initial={{ strokeDashoffset: 8 }} animate={{ strokeDashoffset: -100 }} transition={{ duration: 1.8, delay: i < 2 ? i * 0.3 : 0.9 + i * 0.2, repeat: Infinity, repeatDelay: 0.6, ease: "linear" }} />
        </g>
      ))}
      <motion.circle cx={180} cy={140} fill="none" stroke="#bae6fd" initial={{ r: 30, opacity: 0.8 }} animate={{ r: [30, 56], opacity: [0.8, 0] }} transition={{ duration: 2.4, repeat: Infinity }} />
      {nodes.map(({ x, y, label, icon: Icon, main }) => (
        <motion.g key={label} initial={false} animate={{ opacity: lit[topic]?.includes(label) ? 1 : 0.3 }}>
          <circle cx={x} cy={y} r={main ? 30 : 23} fill="#fff" />
          <Icon x={x - (main ? 16 : 12)} y={y - (main ? 16 : 12)} width={main ? 32 : 24} height={main ? 32 : 24} color="#1e3a8a" />
          <text x={main ? x + 40 : x} y={main ? y + 5 : y < 100 ? y - 28 + 66 : y - 30} textAnchor={main ? "start" : "middle"} fontSize={main ? 14 : 11} fontWeight={700} fill="#fff">{label}</text>
        </motion.g>
      ))}
    </svg>
  );
}
