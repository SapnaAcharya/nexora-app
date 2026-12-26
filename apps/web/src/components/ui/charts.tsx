"use client";
import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Fixed categorical order, checked for colour-blind separation.
export const COLORS = ["#2563eb", "#1baf7a", "#eda100", "#4a3aa7"];
export type Point = { label: string; value: number };

const axis = { fontSize: 12, fill: "#64748b" };

export function ChartCard({ title, data, kind = "bar" }: { title: string; data: Point[]; kind?: "bar" | "area" | "donut" }) {
  const [table, setTable] = useState(false);
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <section className="card p-5">
      <header className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <button onClick={() => setTable(!table)} className="text-xs font-medium text-brand-500">{table ? "Show chart" : "Show table"}</button>
      </header>
      {table ? (
        <table className="w-full text-sm">
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="border-b border-slate-100"><th className="py-1.5 text-left font-normal text-slate-600">{d.label}</th><td className="text-right tabular-nums">{d.value}</td></tr>
            ))}
          </tbody>
        </table>
      ) : (
        <>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 400, height: 224 }}>
              {kind === "donut" ? (
                <PieChart>
                  <Pie data={data} dataKey="value" nameKey="label" innerRadius="60%" outerRadius="90%" stroke="#fff" strokeWidth={2}>
                    {data.map((d, i) => <Cell key={d.label} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              ) : kind === "area" ? (
                <AreaChart data={data} margin={{ left: -20, right: 8 }}>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={false} />
                  <YAxis tick={axis} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area dataKey="value" name={title} type="monotone" stroke={COLORS[0]} strokeWidth={2} fill={COLORS[0]} fillOpacity={0.12} />
                </AreaChart>
              ) : (
                <BarChart data={data} margin={{ left: -20, right: 8 }}>
                  <CartesianGrid stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="label" tick={axis} tickLine={false} axisLine={false} />
                  <YAxis tick={axis} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: "#eff6ff" }} />
                  <Bar dataKey="value" name={title} fill={COLORS[0]} radius={[4, 4, 0, 0]} maxBarSize={28} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
          {kind === "donut" && (
            <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600">
              {data.map((d, i) => (
                <li key={d.label} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  {d.label}: {d.value} ({Math.round((d.value / total) * 100)}%)
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
