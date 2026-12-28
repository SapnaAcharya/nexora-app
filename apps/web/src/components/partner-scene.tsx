"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Banknote, Building2, CalendarDays, Clock, Handshake, Server } from "lucide-react";

const stages = [
  { label: "Introduce", text: "You introduce Nexora to organisations you know." },
  { label: "Set up", text: "Nexora brings attendance, leave and payroll together." },
  { label: "Use", text: "Your customers manage their people in one place." },
];
const nodes = [
  { id: "you", label: "You", x: 70, y: 66, r: 30, icon: Handshake, on: [0] },
  { id: "customers", label: "Customers", x: 370, y: 66, r: 30, icon: Building2, on: [2] },
  { id: "nexora", label: "Nexora", x: 220, y: 150, r: 40, icon: Server, on: [0, 1, 2] },
  { id: "attendance", label: "Attendance", x: 90, y: 270, r: 25, icon: Clock, on: [1] },
  { id: "leave", label: "Leave", x: 220, y: 288, r: 25, icon: CalendarDays, on: [1] },
  { id: "payroll", label: "Payroll", x: 350, y: 270, r: 25, icon: Banknote, on: [1] },
];
const wires = [
  { d: "M70 66 Q150 66 220 150", on: 0 },
  { d: "M220 150 Q120 180 90 270", on: 1 },
  { d: "M220 150 L220 288", on: 1 },
  { d: "M220 150 Q320 180 350 270", on: 1 },
  { d: "M220 150 Q290 66 370 66", on: 2 },
];

export function PartnerScene() {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = useReducedMotion();

  useEffect(() => {
    if (still || paused) return;
    const t = setTimeout(() => setStage((s) => (s + 1) % stages.length), 3500);
    return () => clearTimeout(t);
  }, [stage, paused, still]);

  return (
    <div className="glass rounded-3xl p-4 text-center sm:p-6" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <svg viewBox="0 0 440 340" className="mx-auto w-full max-w-md" role="img" aria-label="You introduce Nexora, which brings attendance, leave and payroll to your customers.">
        {wires.map((w) => (
          <g key={w.d}>
            <path d={w.d} fill="none" stroke="#bfdbfe" strokeOpacity={stage === w.on ? 0.9 : 0.25} strokeWidth={2.5} />
            {stage === w.on && !still && (
              <motion.path d={w.d} fill="none" stroke="#fde68a" strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray="6 100" initial={{ strokeDashoffset: 6 }} animate={{ strokeDashoffset: -100 }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }} />
            )}
          </g>
        ))}
        {!still && <motion.circle cx={220} cy={150} fill="none" stroke="#bae6fd" initial={{ r: 40, opacity: 0.8 }} animate={{ r: [40, 72], opacity: [0.8, 0] }} transition={{ duration: 2.4, repeat: Infinity }} />}
        {nodes.map(({ id, label, x, y, r, icon: Icon, on }, i) => {
          const active = on.includes(stage);
          return (
            <motion.g key={id} initial={{ opacity: 0 }} animate={{ opacity: active ? 1 : 0.45, y: still ? 0 : [0, -5, 0] }}
              transition={{ opacity: { duration: 0.4 }, y: { duration: 3.4, delay: i * 0.35, repeat: Infinity, ease: "easeInOut" } }}>
              <circle cx={x} cy={y} r={r} fill="#fff" />
              <Icon x={x - r / 2} y={y - r / 2} width={r} height={r} color="#1e3a8a" />
              <text x={x} y={y + r + 17} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">{label}</text>
            </motion.g>
          );
        })}
      </svg>

      <div className="mt-2 flex justify-center gap-2" role="group" aria-label="How a partnership works">
        {stages.map((s, i) => (
          <button key={s.label} type="button" aria-pressed={stage === i} onClick={() => setStage(i)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${stage === i ? "bg-white text-brand" : "text-white ring-1 ring-white/30 hover:bg-white/10"}`}>
            {i + 1}. {s.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={stage} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-3 min-h-10 text-sm text-blue-100">{stages[stage].text}</motion.p>
      </AnimatePresence>
    </div>
  );
}
