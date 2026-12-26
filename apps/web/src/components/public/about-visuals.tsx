"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { CreditCard, Globe, Network, Phone, RadioTower, Server, Signal, UserPlus, Wifi, Wrench } from "lucide-react";
import { PayrollScene, SyncScene } from "./illustrations";
import type { Content } from "@/lib/content-defaults";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { delay },
});

// x and y are percentages of the diagram.
const links = [
  { name: "LAN", icon: Network, x: 12, y: 20, text: "Devices on your office network" },
  { name: "WAN", icon: Globe, x: 88, y: 20, text: "Branches in other locations" },
  { name: "Wi-Fi", icon: Wifi, x: 8, y: 75, text: "Wireless terminals" },
  { name: "GPRS", icon: RadioTower, x: 50, y: 88, text: "Mobile data connection" },
  { name: "3G / 4G", icon: Signal, x: 92, y: 75, text: "Sites without a fixed line" },
];

export function NetworkDiagram() {
  const [active, setActive] = useState(links[0]);
  return (
    <section className="mx-auto max-w-4xl px-5 py-16">
      <h2 className="text-center text-3xl font-bold text-brand">How your devices connect</h2>
      <div className="relative mt-8 h-80 sm:h-96">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {links.map((l, i) => {
            const d = `M${l.x} ${l.y} L50 45`;
            const on = active.name === l.name;
            return (
              <g key={l.name}>
                <path d={d} fill="none" stroke={on ? "#2563eb" : "#cbd5e1"} strokeWidth={on ? 2.5 : 1.5} vectorEffect="non-scaling-stroke" />
                <ellipse rx={0.8} ry={1.4} fill="#2563eb" className="motion-reduce:hidden">
                  <animateMotion path={d} dur="2.4s" begin={`-${i * 0.45}s`} repeatCount="indefinite" />
                </ellipse>
              </g>
            );
          })}
        </svg>
        <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="bg-hero mx-auto grid h-24 w-24 place-items-center rounded-full text-white shadow-[0_0_0_10px_#2563eb1a]"><Server size={34} /></div>
          <p className="mt-3 rounded-full bg-white px-3 text-xs font-bold text-brand">Nexora server</p>
        </div>
        {links.map((l) => (
          <button key={l.name} onClick={() => setActive(l)} onMouseEnter={() => setActive(l)} onFocus={() => setActive(l)} aria-pressed={active.name === l.name}
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center whitespace-nowrap rounded-2xl border px-3 py-2 text-xs font-semibold shadow-sm transition ${active.name === l.name ? "scale-110 border-brand bg-brand text-white" : "border-slate-200 bg-white text-slate-600"}`}>
            <l.icon size={20} /> {l.name}
          </button>
        ))}
      </div>
      <p role="status" className="text-center text-sm font-medium text-brand">{active.name}: {active.text}</p>
    </section>
  );
}

export function SyncStrip() {
  return (
    <section className="bg-white px-5 py-16">
      <h2 className="mb-10 text-center text-3xl font-bold text-brand">Automatic synchronization</h2>
      <SyncScene />
    </section>
  );
}

const shifts = [["Morning", 0, 50, "bg-blue-400"], ["General", 25, 50, "bg-blue-600"], ["Evening", 50, 50, "bg-blue-900"]] as const;
const bars = [70, 85, 60, 90, 75, 50];

export function FeatureBlocks() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 lg:grid-cols-2">
      <motion.article {...reveal()} className="card p-6">
        <h3 className="text-xl font-bold text-brand">Timetables and shifts</h3>
        <div className="mt-6 space-y-3">
          {shifts.map(([name, start, width, colour], i) => (
            <div key={name} className="flex items-center gap-3 text-xs">
              <span className="w-16 text-slate-600">{name}</span>
              <span className="relative h-6 flex-1 rounded bg-slate-100">
                <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.2 }}
                  style={{ left: `${start}%`, width: `${width}%` }} className={`absolute inset-y-0 origin-left rounded ${colour}`} />
              </span>
            </div>
          ))}
          <p className="flex justify-between pl-[4.75rem] text-[10px] text-slate-400"><span>06:00</span><span>14:00</span><span>22:00</span></p>
        </div>
      </motion.article>

      <motion.article {...reveal(0.15)} className="card p-6">
        <h3 className="text-xl font-bold text-brand">Attendance reports</h3>
        <p className="mt-1 text-sm text-slate-500">Sample chart</p>
        <div className="mt-6 flex h-28 items-end gap-3" aria-hidden>
          {bars.map((h, i) => (
            <motion.span key={i} style={{ height: `${h}%` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08 }}
              className="flex-1 origin-bottom rounded-t bg-brand-500" />
          ))}
        </div>
        <p className="mt-2 flex justify-between text-[10px] text-slate-400">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => <span key={d} className="flex-1 text-center">{d}</span>)}</p>
      </motion.article>

      <motion.article {...reveal()} className="card p-6 lg:col-span-2">
        <h3 className="flex flex-wrap items-center gap-3 text-xl font-bold text-brand">Payroll management <span className="rounded-full bg-blue-50 px-3 py-1 text-xs">Optional</span></h3>
        <PayrollScene />
      </motion.article>
    </section>
  );
}

const icons = [UserPlus, Wrench, CreditCard];

export function DevicesAndContacts({ contacts }: { contacts: Content["contacts"] }) {
  return (
    <section className="bg-white px-5 py-16">
      <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-500">Works with</h2>
      <div className="mt-5 flex flex-wrap justify-center gap-4">
        {["ZKTeco", "Hikvision"].map((b, i) => (
          <motion.div key={b} {...reveal(i * 0.15)} className="card card-hover px-8 py-4">
            <Image src={`/brand/${b.toLowerCase()}.png`} alt={b} width={160} height={60} className="h-12 w-36 object-contain" />
          </motion.div>
        ))}
      </div>
      <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-3">
        {contacts.map((c, i) => {
          const Icon = icons[i % icons.length];
          return (
          <motion.article key={c.title} {...reveal(i * 0.1)} className="bg-hero rounded-2xl p-5 text-white shadow-lg">
            <Icon size={24} />
            <h3 className="mt-3 text-sm font-bold uppercase">{c.title}</h3>
            {c.phones.map((p) => <a key={p} href={`tel:${p}`} className="mt-2 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20"><Phone size={14} /> {p}</a>)}
          </motion.article>
          );
        })}
      </div>
    </section>
  );
}
