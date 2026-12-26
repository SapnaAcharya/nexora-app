"use client";
import { motion } from "motion/react";

// Hand-drawn SVG scenes. Decorative shapes only; the labels carry the meaning.
const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

const Label = ({ x, y, children, fill = "#dbeafe" }: { x: number; y: number; children: string; fill?: string }) => (
  <text x={x} y={y} textAnchor="middle" fontSize="12" className="max-sm:text-[21px]" fontWeight="700" fill={fill}>{children}</text>
);

/** A dashed track with a packet travelling along it. */
function Track({ d, color, dur = 2.4, begin = 0 }: { d: string; color: string; dur?: number; begin?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="4 6" />
      <circle r={5} fill={color} className="motion-reduce:hidden">
        <animateMotion path={d} dur={`${dur}s`} begin={`-${begin}s`} repeatCount="indefinite" />
      </circle>
    </g>
  );
}

function Person({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 196)`}>
      <circle cy={-4} r={9} fill="#fde0c5" />
      <path d="M-12 34 V18 a12 12 0 0 1 24 0 V34 Z" fill={color} />
      <path d="M-7 34 V48 M7 34 V48" stroke="#0f172a" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

export function OfficeScene() {
  return (
    <svg viewBox="0 0 640 290" className="w-full" role="img" aria-label="Employees check in at a terminal in the office; records travel to the cloud and appear on a manager's screen.">
      <rect y={244} width={640} height={6} rx={3} fill="#fff" opacity={0.25} />

      {/* Office building with windows lighting up */}
      <rect x={14} y={70} width={120} height={174} rx={8} fill="#e0e7ff" />
      <rect x={30} y={54} width={88} height={20} rx={4} fill="#c7d2fe" />
      {Array.from({ length: 12 }, (_, i) => (
        <motion.rect key={i} x={30 + (i % 3) * 32} y={88 + Math.floor(i / 3) * 32} width={24} height={20} rx={3} fill="#2563eb"
          animate={{ opacity: [0.25, 1, 0.25] }} transition={loop(4, (i * 0.7) % 4)} />
      ))}
      <Label x={74} y={272}>Office</Label>

      {/* Employees walking to the terminal */}
      {[["#38bdf8", 0], ["#34d399", 2], ["#fbbf24", 4]].map(([color, delay]) => (
        <motion.g key={color} initial={{ x: 0, opacity: 0 }} animate={{ x: [0, 82], opacity: [0, 1, 1, 0] }} transition={{ duration: 6, delay: delay as number, repeat: Infinity, ease: "linear" }}>
          <Person x={140} color={color as string} />
        </motion.g>
      ))}

      {/* Terminal */}
      <rect x={246} y={150} width={50} height={70} rx={10} fill="#0f172a" />
      <rect x={253} y={158} width={36} height={32} rx={5} fill="#0c4a6e" />
      <motion.path d="M262 180 a9 9 0 0 1 18 0 M266 184 v-4 a5 5 0 0 1 10 0 v6 M271 180 v8" fill="none" stroke="#7dd3fc" strokeWidth={2} strokeLinecap="round"
        animate={{ opacity: [0.3, 1, 0.3] }} transition={loop(2)} />
      <motion.circle cx={271} cy={204} r={5} fill="#34d399" animate={{ opacity: [0.2, 1, 0.2] }} transition={loop(2, 1)} />
      <rect x={266} y={220} width={10} height={24} fill="#94a3b8" />
      <Label x={271} y={272}>Check in</Label>

      {/* Cloud */}
      <motion.g animate={{ y: [0, -7, 0] }} transition={loop(4)}>
        <path d="M322 92 a26 26 0 0 1 6-51 34 34 0 0 1 64-6 28 28 0 0 1 8 57 Z" fill="#fff" />
        <Label x={362} y={76} fill="#1e3a8a">Nexora</Label>
      </motion.g>
      <Track d="M271 146 C 272 100, 290 72, 312 68" color="#fff" />
      <Track d="M412 70 C 470 62, 512 90, 514 128" color="#fff" begin={1.2} />

      {/* Manager's screen */}
      <rect x={420} y={134} width={190} height={100} rx={10} fill="#0f172a" />
      <rect x={428} y={142} width={174} height={84} rx={4} fill="#fff" />
      {[38, 56, 46, 66, 52].map((h, i) => (
        <motion.rect key={i} x={440 + i * 18} width={11} rx={2} fill="#2563eb"
          initial={{ height: 0, y: 214 }} animate={{ height: [0, h, h, 0], y: [214, 214 - h, 214 - h, 214] }} transition={{ ...loop(6, i * 0.1), times: [0, 0.3, 0.9, 1] }} />
      ))}
      <circle cx={564} cy={184} r={22} fill="none" stroke="#e2e8f0" strokeWidth={9} />
      <motion.circle cx={564} cy={184} r={22} fill="none" stroke="#1baf7a" strokeWidth={9} transform="rotate(-90 564 184)"
        initial={{ pathLength: 0 }} animate={{ pathLength: [0, 0.8, 0.8, 0] }} transition={{ ...loop(6), times: [0, 0.35, 0.9, 1] }} />
      <path d="M404 244 h222 l-10 -10 h-202 Z" fill="#cbd5e1" />
      <Label x={515} y={272}>Reports</Label>
    </svg>
  );
}

export function SyncScene() {
  return (
    <svg viewBox="0 0 640 210" className="mx-auto w-full max-w-3xl" role="img" aria-label="Terminals and the server exchange records in both directions.">
      {[20, 82, 144].map((y, i) => (
        <g key={y}>
          <rect x={40} y={y} width={62} height={48} rx={10} fill="#1e3a8a" />
          <path d={`M60 ${y + 28} a11 11 0 0 1 22 0 M65 ${y + 33} v-5 a6 6 0 0 1 12 0 v8 M71 ${y + 29} v9`} fill="none" stroke="#7dd3fc" strokeWidth={2} strokeLinecap="round" />
          <Track d={`M106 ${y + 18} C 260 ${y + 18}, 330 94, 468 94`} color="#2563eb" begin={i * 0.7} />
          <Track d={`M468 116 C 330 116, 260 ${y + 34}, 106 ${y + 34}`} color="#1baf7a" begin={i * 0.9} dur={3} />
        </g>
      ))}
      <rect x={474} y={50} width={120} height={110} rx={14} fill="#1e3a8a" />
      {[64, 94, 124].map((y, i) => (
        <g key={y}>
          <rect x={488} y={y} width={92} height={22} rx={5} fill="#fff" opacity={0.14} />
          <motion.circle cx={501} cy={y + 11} r={4} fill="#34d399" animate={{ opacity: [1, 0.2, 1] }} transition={loop(1.4, i * 0.4)} />
          <path d={`M514 ${y + 11} h52`} stroke="#bfdbfe" strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      <Label x={71} y={208} fill="#1e3a8a">Terminals</Label>
      <Label x={534} y={182} fill="#1e3a8a">Server</Label>
    </svg>
  );
}

export function PayrollScene() {
  return (
    <svg viewBox="0 0 640 200" className="mx-auto mt-4 w-full max-w-3xl" role="img" aria-label="Worked hours are calculated into wages and produce a payslip.">
      {/* Clock */}
      <circle cx={90} cy={88} r={52} fill="#eff6ff" stroke="#1e3a8a" strokeWidth={6} />
      <path d="M90 88 h24" stroke="#1e3a8a" strokeWidth={5} strokeLinecap="round" />
      <path d="M90 88 v-36" stroke="#2563eb" strokeWidth={4} strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 90 88" to="360 90 88" dur="4s" repeatCount="indefinite" />
      </path>
      <Label x={90} y={180} fill="#1e3a8a">Hours worked</Label>
      <Track d="M158 88 H 250" color="#2563eb" dur={1.6} />

      {/* Coins stacking */}
      {[[282, 4], [320, 6], [358, 8]].map(([x, n], column) =>
        Array.from({ length: n }, (_, i) => (
          <motion.ellipse key={`${x}-${i}`} cx={x} cy={138 - i * 11} rx={17} ry={7} fill="#eda100" stroke="#a16207" strokeWidth={1.5}
            initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: column * 0.3 + i * 0.08 }} />
        )),
      )}
      <Label x={320} y={180} fill="#1e3a8a">Wage calculation</Label>
      <Track d="M394 88 H 486" color="#2563eb" dur={1.6} begin={0.8} />

      {/* Payslip drawing itself */}
      <rect x={502} y={20} width={96} height={132} rx={10} fill="#fff" stroke="#1e3a8a" strokeWidth={4} />
      {[44, 62, 80, 98].map((y, i) => (
        <motion.path key={y} d={`M518 ${y} h${i % 2 ? 46 : 64}`} stroke="#93c5fd" strokeWidth={6} strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.2 }} />
      ))}
      <motion.g initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.8, type: "spring" }}>
        <circle cx={574} cy={130} r={16} fill="#1baf7a" />
        <path d="M566 130 l6 6 l10 -12" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <Label x={550} y={180} fill="#1e3a8a">Payslip</Label>
    </svg>
  );
}
