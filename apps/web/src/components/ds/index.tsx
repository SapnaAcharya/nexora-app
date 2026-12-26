"use client";
import Link from "next/link";
import { motion } from "motion/react";

// Shared building blocks of the public site's design system.

const buttons = {
  primary: "bg-brand text-white shadow-lg shadow-blue-950/20 hover:bg-brand-600",
  electric: "bg-gradient-to-r from-electric to-brand-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50",
  light: "bg-white text-navy shadow-lg hover:bg-blue-50",
  outline: "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
};

export function Button({ href, variant = "primary", className = "", children }: { href: string; variant?: keyof typeof buttons; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric ${buttons[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, text, dark = false }: { eyebrow: string; title: string; text?: string; dark?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-2xl text-center">
      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-sky-300" : "text-brand-500"}`}>{eyebrow}</p>
      <h2 className={`font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-4 leading-7 ${dark ? "text-blue-200" : "text-slate-600"}`}>{text}</p>}
    </motion.div>
  );
}

export function Glass({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`glass rounded-2xl ${className}`}>{children}</div>;
}
