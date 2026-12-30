"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { Bot, CalendarCheck, GraduationCap, Target, UserPlus, Users, Wallet } from "lucide-react";
import { RouteLine } from "./Graphics";
import { ModuleGraphic } from "./Graphics";

const modules = [
  { title: "HR Management", icon: Users, answer: "Keep employee records, documents and departments organised in one place." },
  { title: "Payroll", icon: Wallet, answer: "Prepare salaries, deductions and payslips for your team." },
  { title: "Attendance", icon: CalendarCheck, answer: "Track daily attendance, shifts and leave requests." },
  { title: "Performance Appraisal", icon: Target, answer: "Set goals, review progress and record appraisals." },
  { title: "Training & Resources", icon: GraduationCap, answer: "Plan training and share learning resources with staff." },
  { title: "Vacancy & Onboarding", icon: UserPlus, answer: "Post vacancies, follow applicants and welcome new employees." },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [typed, setTyped] = useState(0);
  const reduce = useReducedMotion();
  const { title, answer } = modules[active];
  const done = reduce || typed >= answer.length;

  // Typing effect
  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setTyped((n) => n + 1), 25);
    return () => clearTimeout(timer);
  }, [typed, done]);

  // Moves to the next module until the visitor picks one
  useEffect(() => {
    if (picked || reduce || !done) return;
    const timer = setTimeout(() => {
      setActive((i) => (i + 1) % modules.length);
      setTyped(0);
    }, 2200);
    return () => clearTimeout(timer);
  }, [picked, reduce, done]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="mb-3 text-xs font-bold tracking-widest text-[#2860DC]">
          WORKFORCE MANAGEMENT PLATFORM
        </p>
        <h2 className="font-serif text-4xl font-bold text-[#0d2563] lg:text-5xl">
          Your Complete HR <span className="text-[#2860DC]">Solution</span>
        </h2>
        <p className="mt-3 text-lg font-semibold text-[#173574]">
          Everything your organization needs to manage its workforce.
        </p>
        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
          Manage your entire workforce—from recruitment and onboarding to attendance, payroll,
          performance appraisals, training and employee resources—all in one integrated platform.
        </p>

        <div className="mt-6 grid gap-5 xl:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {modules.map((m, i) => (
              <motion.button key={m.title} type="button" aria-pressed={active === i}
                onClick={() => { setActive(i); setTyped(0); setPicked(true); }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: active === i ? 1.06 : 1 }}
                transition={{ opacity: { delay: i * 0.1 } }}
                whileHover={{ y: -5 }} whileTap={{ scale: 0.95 }}
                className={`relative flex flex-col items-center gap-2 overflow-hidden rounded-xl border p-3 text-center text-xs font-semibold transition-colors duration-500 ${
                  active === i ? "border-[#203F8B] bg-[#203F8B] text-white shadow-xl" : "border-blue-100 bg-white text-[#173574] shadow-sm"
                }`}>
                <m.icon size={24} aria-hidden />
                {m.title}
                {/* Timer bar while the modules auto-rotate */}
                {!picked && !reduce && active === i && (
                  <motion.span aria-hidden className="absolute bottom-0 left-0 h-1 w-full origin-left bg-sky-300"
                    initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                    transition={{ duration: (answer.length * 25 + 2200) / 1000, ease: "linear" }} />
                )}
              </motion.button>
            ))}
          </div>

          {/* Assistant preview: prepared answers, no AI service connected */}
          <div className="flex flex-col rounded-2xl bg-gradient-to-br from-[#203F8B] to-[#173574] p-4 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
                className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#2860DC]">
                <Bot size={24} aria-hidden />
              </motion.span>
              <div>
                <p className="font-bold">Nexora Assistant</p>
                <p className="text-xs text-blue-200">Guided preview</p>
              </div>
            </div>
            <motion.p key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="mt-4 self-end rounded-2xl rounded-br-sm bg-[#2860DC] px-3 py-2 text-sm">
              Tell me about {title}
            </motion.p>
            <p className="mt-3 min-h-24 rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm leading-6 text-[#173574]">
              <span className="sr-only">{answer}</span>
              <span aria-hidden>{reduce ? answer : answer.slice(0, typed)}{!done && "▍"}</span>
            </p>
            <ModuleGraphic active={active} />
            <p className="mt-auto pt-3 text-xs text-blue-200">Select a module to ask about it.</p>
          </div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}