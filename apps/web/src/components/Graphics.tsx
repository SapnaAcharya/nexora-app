"use client";

import { motion, useReducedMotion } from "framer-motion";

const grow = (i: number) => ({ delay: 0.15 + i * 0.08, duration: 0.45 });

/* A small picture for each module, in the same order as the modules array */
export function ModuleGraphic({ active }: { active: number }) {
  return (
    <svg key={active} viewBox="0 0 240 70" aria-hidden className="mt-3 h-20 w-full">
      {/* HR Management: employee avatars */}
      {active === 0 && [0, 1, 2, 3, 4].map((i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={grow(i)} fill="#93C5FD">
          <circle cx={30 + i * 45} cy="24" r="10" />
          <rect x={16 + i * 45} y="38" width="28" height="22" rx="11" />
        </motion.g>
      ))}

      {/* Payroll: salary bars */}
      {active === 1 && [30, 42, 36, 52, 46, 64].map((h, i) => (
        <motion.rect key={i} x={14 + i * 37} width="24" rx="4" fill="#60A5FA"
          initial={{ y: 70, height: 0 }} animate={{ y: 70 - h, height: h }} transition={grow(i)} />
      ))}

      {/* Attendance: days being marked */}
      {active === 2 && Array.from({ length: 14 }, (_, i) => (
        <motion.rect key={i} x={10 + (i % 7) * 32} y={8 + Math.floor(i / 7) * 32} width="26" height="26" rx="6"
          initial={{ fill: "#31529B" }} animate={{ fill: i === 9 ? "#FBBF24" : "#34D399" }} transition={grow(i)} />
      ))}

      {/* Performance: goal rings */}
      {active === 3 && [0.9, 0.7, 0.8].map((value, i) => (
        <g key={i} transform={`translate(${50 + i * 70} 35) rotate(-90)`} fill="none" strokeWidth="7">
          <circle r="26" stroke="#31529B" />
          <motion.circle r="26" stroke="#60A5FA" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: value }} transition={{ ...grow(i), duration: 1 }} />
        </g>
      ))}

      {/* Training: course progress */}
      {active === 4 && [200, 140, 170].map((w, i) => (
        <g key={i}>
          <rect x="10" y={8 + i * 22} width="220" height="10" rx="5" fill="#31529B" />
          <motion.rect x="10" y={8 + i * 22} height="10" rx="5" fill="#A78BFA"
            initial={{ width: 0 }} animate={{ width: w }} transition={{ ...grow(i), duration: 0.9 }} />
        </g>
      ))}

      {/* Onboarding: applicant steps */}
      {active === 5 && (
        <>
          <motion.path d="M30 35H210" stroke="#60A5FA" strokeWidth="4"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
          {[0, 1, 2, 3].map((i) => (
            <motion.circle key={i} cx={30 + i * 60} cy="35" r="11" fill="#fff"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.3 }} />
          ))}
        </>
      )}
    </svg>
  );
}

const PATH = "M-20 620 C 220 480, 420 720, 660 560 S 1080 380, 1460 470";

/* Dotted line with dots travelling across the page background */
export function RouteLine() {
  const reduce = useReducedMotion();

  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <motion.path d={PATH} fill="none" stroke="#2860DC" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="6 10"
        animate={reduce ? undefined : { strokeDashoffset: [0, -32] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
      {!reduce && [0, 3, 6, 9].map((delay) => (
        <motion.circle key={delay} r="6" fill="#2860DC" style={{ offsetPath: `path("${PATH}")` }}
          initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%" }}
          transition={{ duration: 12, delay, repeat: Infinity, ease: "linear" }} />
      ))}
    </svg>
  );
}
