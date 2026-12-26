"use client";
import { motion } from "motion/react";
import { Check, Cloud, Fingerprint, Palmtree, Wifi } from "lucide-react";

// An illustration of the product. All names and numbers are sample values.
const bars = [62, 80, 71, 92, 84, 55];
const rows = [["SA", "Sample Employee A", "09:58", "Present"], ["SB", "Sample Employee B", "10:21", "Late"]];

const pop = (delay: number) => ({
  initial: { opacity: 0, y: 18, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay, type: "spring" as const, stiffness: 120, damping: 16 },
});

const paths = ["M150 105 C 200 105, 215 60, 270 62", "M318 72 C 390 80, 405 120, 390 185"];

const Step = ({ children }: { children: string }) => (
  <span className="mt-2 block text-center text-[10px] font-bold uppercase tracking-widest text-blue-200">{children}</span>
);

export function AttendanceFlow() {
  return (
    <div role="img" aria-label="Illustration: a fingerprint terminal sends a check-in through the cloud to the attendance dashboard."
      className="mx-auto flex w-full max-w-[520px] flex-col items-center gap-5 md:relative md:block md:h-[460px]">
      <svg viewBox="0 0 520 460" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full md:block" aria-hidden>
        {paths.map((d, i) => (
          <g key={d}>
            <motion.path d={d} fill="none" stroke="#bfdbfe" strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="5 6"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 + i * 0.5 }} />
            {[0, 0.9].map((offset) => (
              <circle key={offset} r={4} fill="#fff" opacity={0} className="drop-shadow-[0_0_6px_#7dd3fc] motion-reduce:hidden">
                <animateMotion path={d} dur="1.8s" begin={`${1.5 + i * 0.5 + offset}s`} repeatCount="indefinite" />
                <set attributeName="opacity" to="1" begin={`${1.5 + i * 0.5 + offset}s`} />
              </circle>
            ))}
          </g>
        ))}
      </svg>

      {/* Fingerprint terminal */}
      <motion.div {...pop(0.3)} className="w-36 md:absolute md:left-0 md:top-3">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-slate-700 to-slate-950 p-3 shadow-[0_24px_40px_#02061766]">
          <div className="rounded-xl bg-gradient-to-b from-sky-950 to-slate-900 p-2 text-center ring-1 ring-sky-400/30">
            <p className="flex justify-between text-[9px] text-sky-200"><span>09:58</span><Wifi size={10} /></p>
            <div className="relative mx-auto my-2 h-14 w-14 overflow-hidden text-sky-300">
              <Fingerprint size={56} strokeWidth={1.2} />
              <motion.span className="absolute inset-x-0 h-0.5 bg-emerald-300 shadow-[0_0_10px_2px_#6ee7b7]"
                initial={{ top: "0%", opacity: 0 }} animate={{ top: ["0%", "100%", "0%"], opacity: [0, 1, 0] }} transition={{ delay: 0.7, duration: 1.2 }} />
            </div>
            <motion.p {...pop(1.6)} className="flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-300"><Check size={11} /> Verified</motion.p>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {Array.from({ length: 6 }, (_, i) => <span key={i} className="h-2 rounded-sm bg-white/10" />)}
          </div>
        </div>
        <Step>Scan</Step>
      </motion.div>

      {/* Cloud */}
      <motion.div {...pop(1.6)} className="md:absolute md:left-[52%] md:top-5">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-brand shadow-[0_0_0_8px_#ffffff1f,0_18px_30px_#02061755]">
          <Cloud size={28} />
        </div>
        <Step>Sync</Step>
      </motion.div>

      {/* Dashboard window */}
      <motion.div {...pop(2.3)} className="w-full max-w-[340px] md:absolute md:bottom-6 md:right-0">
        <div className="overflow-hidden rounded-2xl bg-white text-slate-700 shadow-[0_35px_60px_#02061766]">
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
            {["bg-red-400", "bg-amber-400", "bg-emerald-400"].map((c) => <span key={c} className={`h-2 w-2 rounded-full ${c}`} />)}
            <span className="ml-2 text-[10px] font-semibold text-slate-500">Today&apos;s attendance · sample</span>
          </div>
          <div className="grid grid-cols-[auto_1fr] gap-4 p-4">
            <div className="relative h-20 w-20">
              <svg viewBox="0 0 36 36" className="-rotate-90">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                <motion.circle cx="18" cy="18" r="15" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 0.81 }} transition={{ delay: 2.7, duration: 1 }} />
              </svg>
              <p className="absolute inset-0 grid place-content-center text-center text-lg font-extrabold leading-none text-brand">52<span className="text-[9px] font-medium text-slate-400">present</span></p>
            </div>
            <div className="flex h-20 items-end gap-2">
              {bars.map((h, i) => (
                <motion.span key={i} style={{ height: `${h}%` }} className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-blue-700 to-blue-400"
                  initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 2.7 + i * 0.08 }} />
              ))}
            </div>
          </div>
          <ul className="border-t border-slate-100 px-4 py-2">
            {rows.map(([initials, name, time, status], i) => (
              <motion.li key={name} {...pop(3 + i * 0.25)} className="flex items-center gap-2 py-1.5 text-[11px]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-blue-100 text-[9px] font-bold text-brand">{initials}</span>
                <span className="flex-1 font-medium">{name}</span>
                <span className="tabular-nums text-slate-400">{time}</span>
                <span className={`rounded-full px-2 py-0.5 font-semibold ${status === "Late" ? "bg-amber-50 text-amber-800" : "bg-emerald-50 text-emerald-700"}`}>{status}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        <Step>Report</Step>
      </motion.div>

      {/* Notification */}
      <motion.div {...pop(3.6)} className="md:absolute md:bottom-24 md:left-0">
        <motion.p animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 shadow-2xl">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><Palmtree size={15} /></span>
          Leave approved
        </motion.p>
      </motion.div>
    </div>
  );
}
