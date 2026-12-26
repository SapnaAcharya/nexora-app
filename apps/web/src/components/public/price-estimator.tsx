"use client";
import { useState } from "react";
import { motion } from "motion/react";

// Monthly estimate from the per-user prices in the pricing table.
const priced = [["Advance", 100], ["Business", 150], ["Business Pro", 200]] as const;
const MAX = 500;
const rupees = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;

export function PriceEstimator() {
  const [users, setUsers] = useState(50);
  const top = priced[priced.length - 1][1] * MAX;
  return (
    <div className="card mx-auto mt-8 max-w-3xl p-6">
      <label htmlFor="users" className="flex flex-wrap items-baseline justify-between gap-2 font-bold text-brand">
        Estimate your monthly cost <span className="text-2xl tabular-nums">{users} users</span>
      </label>
      <input id="users" type="range" min={5} max={MAX} step={5} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="mt-4 w-full accent-blue-700" />
      <ul className="mt-5 space-y-3">
        {priced.map(([name, price]) => (
          <li key={name} className="grid grid-cols-[6rem_1fr_6.5rem] items-center gap-3 text-xs">
            <span className="font-medium text-slate-700">{name}</span>
            <span className="h-4 rounded bg-slate-100">
              <motion.span className="block h-full rounded bg-brand-500" initial={{ width: 0 }} animate={{ width: `${(price * users * 100) / top}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
            </span>
            <span className="text-right font-bold tabular-nums text-slate-800">{rupees(price * users)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
