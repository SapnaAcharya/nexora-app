"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileText, Network, Wallet } from "lucide-react";
import { ReadingText } from "./reading-text";
import { useStill } from "@/components/ds/use-still";

// One tab for each About paragraph, in order.
const tabs = [["Connectivity", Network], ["Schedules and reports", FileText], ["Payroll", Wallet]] as const;
const SECONDS = 10; // long enough to read the longest paragraph

export function AboutTabs({ paragraphs, active, onSelect, playing, onPause }: {
  paragraphs: { text: string }[]; active: number; onSelect: (i: number) => void; playing: boolean; onPause: (paused: boolean) => void;
}) {
  const still = useStill();
  const count = Math.min(tabs.length, paragraphs.length);
  const auto = playing && !still;

  // Moves to the next tab by itself until the reader takes over.
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => onSelect((active + 1) % count), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [auto, active, count, onSelect]);

  return (
    <div className="mt-6" onPointerEnter={() => onPause(true)} onPointerLeave={() => onPause(false)}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="About Nexora">
        {tabs.slice(0, count).map(([label, Icon], i) => (
          <button key={label} type="button" aria-pressed={active === i} onClick={() => { onSelect(i); onPause(true); }}
            className={`relative overflow-hidden rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${active === i ? "border-white bg-white text-brand" : "border-white/25 text-white hover:bg-white/10"}`}>
            <span className="flex items-center gap-2"><Icon size={16} /> {label}</span>
            {active === i && auto && <motion.span key={active} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SECONDS, ease: "linear" }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-sky-400" />}
          </button>
        ))}
      </div>
      {/* A fixed minimum height stops the page below from jumping between tabs. */}
      <div className="mt-4 min-h-44 sm:min-h-32">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <ReadingText text={paragraphs[active]?.text ?? ""} className="text-lg leading-8 text-blue-100" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
