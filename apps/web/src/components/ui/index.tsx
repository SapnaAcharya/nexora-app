"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, X } from "lucide-react";

const tones = {
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-800",
  red: "bg-red-50 text-red-700",
  blue: "bg-blue-50 text-blue-800",
  grey: "bg-slate-100 text-slate-600",
};

const statusTone: Record<string, keyof typeof tones> = {
  Active: "green", Present: "green", Approved: "green", Paid: "green", Online: "green", Completed: "green", Done: "green",
  Pending: "amber", Late: "amber", Trial: "amber", "Due soon": "amber", "In progress": "amber", Interview: "amber",
  Absent: "red", Rejected: "red", Overdue: "red", Offline: "red", Expired: "red",
  "On leave": "blue", Scheduled: "blue", Open: "blue", Screening: "blue",
};

export function Badge({ children }: { children: string }) {
  return <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${tones[statusTone[children] ?? "grey"]}`}>{children}</span>;
}

export const isStatus = (v: string) => v in statusTone;

export function Tabs({ tabs, value, onChange, id }: { tabs: string[]; value: string; onChange: (t: string) => void; id: string }) {
  return (
    <div role="tablist" className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
      {tabs.map((t) => (
        <button key={t} role="tab" aria-selected={value === t} onClick={() => onChange(t)}
          className={`relative whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-medium ${value === t ? "text-brand" : "text-slate-500 hover:text-slate-800"}`}>
          {value === t && <motion.span layoutId={`tab-${id}`} className="absolute inset-0 rounded-lg bg-white shadow-sm" />}
          <span className="relative">{t}</span>
        </button>
      ))}
    </div>
  );
}

export function Dropdown({ label, items, align = "right" }: { label: React.ReactNode; items: { label: string; onClick?: () => void }[]; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative inline-block">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100">
        {label} <ChevronDown size={14} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className={`card absolute z-30 mt-1 min-w-44 p-1 text-left shadow-xl ${align === "right" ? "right-0" : "left-0"}`}>
            {items.map((i) => (
              <li key={i.label}>
                <button onClick={() => { setOpen(false); i.onClick?.(); }} className="w-full rounded-lg px-3 py-2 text-left text-sm font-normal text-slate-700 hover:bg-blue-50">{i.label}</button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Native <dialog>: focus trapping and Escape come from the browser. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-2xl p-0 shadow-2xl backdrop:bg-slate-900/50">
      {open && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <header className="bg-hero flex items-center justify-between px-6 py-4 text-white">
            <h2 className="font-bold">{title}</h2>
            <button onClick={onClose} aria-label="Close"><X size={18} /></button>
          </header>
          <div className="p-6">{children}</div>
        </motion.div>
      )}
    </dialog>
  );
}

export function useToast() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 2800);
    return () => clearTimeout(t);
  }, [message]);
  const toast = (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl">
            <CheckCircle2 size={16} className="text-emerald-400" /> {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
  return [toast, setMessage] as const;
}
