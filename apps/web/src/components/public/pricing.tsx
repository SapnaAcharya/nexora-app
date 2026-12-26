"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Tabs } from "@/components/ui";
import { Buildings } from "./art";
import type { Content } from "@/lib/content-defaults";

type Plans = Content["plans"];


/** Each plan includes everything in the plans before it. */
export function PlanMatrix({ plans }: { plans: Plans }) {
  const rows = plans.flatMap((p, level) => p.items.filter((i) => !i.startsWith("Everything")).map((item) => ({ item, level })));
  return (
    <section className="mx-auto max-w-3xl px-5 pb-16">
      <h2 className="text-center text-2xl font-bold text-brand">Compare plans</h2>
      <div className="card mt-6 overflow-x-auto p-3">
        <table className="w-full text-sm">
          <thead><tr><th className="p-2 text-left">Feature</th>{plans.map((p) => <th key={p.name} className="p-2 text-brand">{p.name}</th>)}</tr></thead>
          <tbody>
            {rows.map(({ item, level }) => (
              <tr key={item} className="border-t border-slate-100 hover:bg-blue-50">
                <th className="p-2 text-left font-normal text-slate-600">{item}</th>
                {plans.map((p, i) => (
                  <td key={p.name} className="p-2 text-center">
                    {i >= level ? (
                      <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="inline-grid h-6 w-6 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                        <Check size={14} aria-label="Included" />
                      </motion.span>
                    ) : <span className="text-slate-300" aria-label="Not included">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Pricing({ plans }: { plans: Plans }) {
  const [cycle, setCycle] = useState("Monthly");
  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex justify-center"><Tabs id="cycle" tabs={["Monthly", "Yearly"]} value={cycle} onChange={setCycle} /></div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <article key={p.name} className={`card card-hover p-6 ${p.featured ? "ring-2 ring-brand-500" : ""}`}>
            <Buildings count={plans.indexOf(p) + 1} className="mb-4" />
            <h2 className="text-lg font-bold text-brand">{p.name}</h2>
            <p className="text-sm text-slate-500">{p.audience}</p>
            <p className="mt-4 text-3xl font-extrabold">NPR {(cycle === "Monthly" ? p.monthly : p.yearly) || "—"}<span className="text-sm font-normal text-slate-500"> / {cycle === "Monthly" ? "month" : "year"}</span></p>
            {!(cycle === "Monthly" ? p.monthly : p.yearly) && <p className="text-xs text-slate-400">Price to be announced</p>}
            <ul className="my-5 space-y-2 text-sm">
              {p.items.map((i) => <li key={i} className="flex gap-2"><Check size={16} className="text-brand-500" /> {i}</li>)}
            </ul>
            <Link href="/contact" className={`${p.featured ? "btn" : "btn-ghost"} w-full`}>Contact sales</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
