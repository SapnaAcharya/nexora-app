// "use client";

// import { useState, type MouseEvent } from "react";
// import { AnimatePresence, motion, MotionConfig, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
// import { CalendarCheck, Check, Plane, Wallet } from "lucide-react";

// // Sample figures for the preview only, not real data
// const TABS = [
//   { name: "Attendance", icon: CalendarCheck, bars: [70, 90, 80, 95, 60], note: "Checked in at 9:02 AM" },
//   { name: "Leave", icon: Plane, bars: [30, 55, 20, 45, 75], note: "Leave request approved" },
//   { name: "Payroll", icon: Wallet, bars: [50, 60, 65, 80, 90], note: "Payslip is ready" },
// ];

// function Preview() {
//   const [active, setActive] = useState(0);
//   const tab = TABS[active];

//   return (
//     <div className="rounded-xl bg-white/10 p-4">
//       <div className="flex flex-wrap gap-1">
//         {TABS.map((t, i) => (
//           <button key={t.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}
//             className={`relative rounded-full px-3 py-1 text-xs font-semibold ${active === i ? "text-navy" : "text-white"}`}>
//             {active === i && <motion.span layoutId="demo-tab" className="absolute inset-0 rounded-full bg-white" />}
//             <span className="relative flex items-center gap-1">
//               <t.icon size={13} aria-hidden /> {t.name}
//             </span>
//           </button>
//         ))}
//       </div>

//       <div aria-hidden className="mt-4 flex h-24 items-end gap-2">
//         {tab.bars.map((height, i) => (
//           <motion.span key={i} className="flex-1 rounded-t-md bg-sky-300"
//             initial={{ height: 0 }} animate={{ height: `${height}%` }}
//             transition={{ type: "spring", delay: i * 0.06 }} />
//         ))}
//       </div>

//       <AnimatePresence mode="wait">
//         <motion.p key={tab.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
//           className="mt-3 flex items-center gap-2 rounded-lg bg-white p-2.5 text-sm font-semibold text-navy">
//           <span className="rounded-full bg-green-500 p-0.5 text-white">
//             <Check size={12} aria-hidden />
//           </span>
//           {tab.note}
//         </motion.p>
//       </AnimatePresence>
//       <p className="mt-2 text-center text-xs text-slate-300">Demo view with sample data</p>
//     </div>
//   );
// }

// // Scrolls to the form, picks the subject and focuses the name field
// function requestDemo(e: MouseEvent<HTMLAnchorElement>) {
//   const form = document.querySelector("#contact-form form");
//   const subject = form?.querySelector<HTMLSelectElement>('select[name="subject"]');
//   const name = form?.querySelector<HTMLInputElement>('input[name="name"]');
//   if (!form || !subject || !name) return; // the plain link still works

//   e.preventDefault();
//   subject.value = "Request a demo";
//   name.focus({ preventScroll: true });
//   document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
// }

// export default function DemoCta() {
//   // Spotlight position
//   const x = useMotionValue(-300);
//   const y = useMotionValue(-300);
//   const light = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgb(96 165 250 / 0.22), transparent 70%)`;

//   // Magnetic button offset
//   const bx = useSpring(0, { stiffness: 250, damping: 15 });
//   const by = useSpring(0, { stiffness: 250, damping: 15 });

//   const spotlight = (e: MouseEvent<HTMLDivElement>) => {
//     const box = e.currentTarget.getBoundingClientRect();
//     x.set(e.clientX - box.left);
//     y.set(e.clientY - box.top);
//   };
//   const pull = (e: MouseEvent<HTMLDivElement>) => {
//     const box = e.currentTarget.getBoundingClientRect();
//     bx.set((e.clientX - box.left - box.width / 2) * 0.25);
//     by.set((e.clientY - box.top - box.height / 2) * 0.35);
//   };
//   const release = () => {
//     bx.set(0);
//     by.set(0);
//   };

//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="px-5 pb-20">
//         <motion.div onMouseMove={spotlight}
//           initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
//           className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-2xl bg-navy p-8 md:grid-cols-[1fr_300px_auto]">
//           {["-left-20 -top-24", "-bottom-24 right-10"].map((pos, i) => (
//             <motion.div key={pos} aria-hidden className={`absolute h-56 w-56 rounded-full bg-blue-500/25 blur-3xl ${pos}`}
//               animate={{ x: [0, i ? -40 : 40, 0] }} transition={{ duration: 8, repeat: Infinity }} />
//           ))}
//           <motion.div aria-hidden style={{ background: light }} className="pointer-events-none absolute inset-0" />

//           <div className="relative">
//             <h2 className="text-2xl font-bold text-white">See Nexora HRMS in Action</h2>
//             <p className="mt-2 text-slate-300">Ask our team for a walkthrough.</p>
//           </div>

//           <div className="relative">
//             <Preview />
//           </div>

//           <div onMouseMove={pull} onMouseLeave={release} className="relative md:p-3">
//             <motion.a href="#contact-form" onClick={requestDemo} style={{ x: bx, y: by }} whileTap={{ scale: 0.95 }}
//               className="group relative flex items-center justify-center overflow-hidden whitespace-nowrap rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white">
//               <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 transition-all duration-700 group-hover:left-[130%]" />
//               Request a demo
//             </motion.a>
//           </div>
//         </motion.div>
//       </section>
//     </MotionConfig>
//   );
// }

"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence, motion, MotionConfig, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring,
} from "motion/react";
import { CalendarCheck, Check, Plane, Wallet } from "lucide-react";

// Sample content for the preview only, not real data
const TABS = [
  { name: "Attendance", icon: CalendarCheck, note: "Checked in at 9:02 AM" },
  { name: "Leave", icon: Plane, note: "Leave request approved" },
  { name: "Payroll", icon: Wallet, note: "Payslip is ready" },
];
const FEATURES = ["Track attendance", "Manage leave requests", "Prepare payroll"];
const SECONDS = 4;

function Graphic({ name }: { name: string }) {
  if (name === "Attendance") {
    return (
      <div className="flex h-full items-end gap-2">
        {[70, 90, 80, 95, 60].map((height, i) => (
          <motion.span key={i} className="flex-1 rounded-t-md bg-sky-300"
            initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ type: "spring", delay: i * 0.06 }} />
        ))}
      </div>
    );
  }

  if (name === "Leave") {
    return (
      <div className="grid h-full grid-cols-7 content-center gap-1.5">
        {Array.from({ length: 21 }, (_, i) => (
          <motion.span key={i}
            className={`flex h-8 items-center justify-center rounded-md text-xs font-semibold ${i >= 9 && i <= 11 ? "bg-amber-300 text-navy" : "bg-white/15 text-white"}`}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.02 }}>
            {i + 1}
          </motion.span>
        ))}
      </div>
    );
  }

  // Payslip sliding up, with placeholder lines instead of amounts
  return (
    <motion.div initial={{ y: 100 }} animate={{ y: 0 }} transition={{ type: "spring", damping: 16 }}
      className="mx-auto flex h-full w-3/4 flex-col justify-center gap-3 rounded-t-xl bg-white px-5">
      <p className="text-sm font-bold text-navy">Payslip</p>
      {["w-full", "w-4/5", "w-3/5"].map((width, i) => (
        <motion.span key={width} className={`h-2 origin-left rounded-full bg-blue-200 ${width}`}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3 + i * 0.15 }} />
      ))}
    </motion.div>
  );
}

function Preview() {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();
  const playing = inView && !stopped && !reduced;
  const tab = TABS[active];

  // Move to the next tab until the visitor takes over
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % TABS.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [active, playing]);

  const stop = () => setStopped(true);

  return (
    <div ref={ref} onMouseEnter={stop} onFocus={stop} onClick={stop} className="rounded-xl bg-white/10 p-4">
      <div className="grid grid-cols-3 gap-1">
        {TABS.map((t, i) => (
          <button key={t.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}
            className={`relative overflow-hidden rounded-full px-2 py-1.5 text-xs font-semibold ${active === i ? "text-navy" : "text-white"}`}>
            {active === i && <motion.span layoutId="demo-tab" className="absolute inset-0 rounded-full bg-white" />}
            <span className="relative flex items-center justify-center gap-1">
              <t.icon size={13} aria-hidden /> {t.name}
            </span>
            {active === i && playing && (
              <motion.span aria-hidden className="absolute inset-x-3 bottom-0.5 h-0.5 origin-left bg-brand-500"
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SECONDS, ease: "linear" }} />
            )}
          </button>
        ))}
      </div>

      <div aria-hidden className="mt-4 h-32 overflow-hidden">
        <Graphic key={tab.name} name={tab.name} />
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={tab.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          className="mt-3 flex items-center gap-2 rounded-lg bg-white p-2.5 text-sm font-semibold text-navy">
          <span className="rounded-full bg-green-500 p-0.5 text-white">
            <Check size={12} aria-hidden />
          </span>
          {tab.note}
        </motion.p>
      </AnimatePresence>
      <p className="mt-2 text-center text-xs text-slate-300">Demo view with sample data</p>
    </div>
  );
}

// Scrolls to the form, picks the subject and focuses the name field
function requestDemo(e: MouseEvent<HTMLAnchorElement>) {
  const form = document.querySelector("#contact-form form");
  const subject = form?.querySelector<HTMLSelectElement>('select[name="subject"]');
  const name = form?.querySelector<HTMLInputElement>('input[name="name"]');
  if (!form || !subject || !name) return; // the plain link still works

  e.preventDefault();
  subject.value = "Request a demo";
  name.focus({ preventScroll: true });
  document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
}

export default function DemoCta() {
  // Spotlight position
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const light = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgb(96 165 250 / 0.22), transparent 70%)`;

  // Magnetic button offset
  const bx = useSpring(0, { stiffness: 250, damping: 15 });
  const by = useSpring(0, { stiffness: 250, damping: 15 });

  const spotlight = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
  };
  const pull = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    bx.set((e.clientX - box.left - box.width / 2) * 0.25);
    by.set((e.clientY - box.top - box.height / 2) * 0.35);
  };
  const release = () => {
    bx.set(0);
    by.set(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="px-5 pb-20">
        <motion.div onMouseMove={spotlight}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
          className="relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-2xl bg-navy p-8 md:grid-cols-2 lg:p-10">
          {["-left-20 -top-24", "-bottom-24 right-10"].map((pos, i) => (
            <motion.div key={pos} aria-hidden className={`absolute h-56 w-56 rounded-full bg-blue-500/25 blur-3xl ${pos}`}
              animate={{ x: [0, i ? -40 : 40, 0] }} transition={{ duration: 8, repeat: Infinity }} />
          ))}
          <motion.div aria-hidden style={{ background: light }} className="pointer-events-none absolute inset-0" />

          <div className="relative">
            <h2 className="text-3xl font-bold text-white">See Nexora HRMS in Action</h2>
            <p className="mt-2 text-slate-300">Ask our team for a walkthrough.</p>

            <ul className="mt-6 space-y-3">
              {FEATURES.map((feature, i) => (
                <motion.li key={feature} className="flex items-center gap-3 text-white"
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.25 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" strokeWidth="2.5" aria-hidden>
                    <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.25, duration: 0.4 }} />
                  </svg>
                  {feature}
                </motion.li>
              ))}
            </ul>

            <div onMouseMove={pull} onMouseLeave={release} className="mt-6 inline-block py-2">
              <motion.a href="#contact-form" onClick={requestDemo} style={{ x: bx, y: by }} whileTap={{ scale: 0.95 }}
                className="group relative flex items-center justify-center overflow-hidden whitespace-nowrap rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white">
                <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 transition-all duration-700 group-hover:left-[130%]" />
                Request a demo
              </motion.a>
            </div>
          </div>

          <div className="relative">
            <Preview />
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}