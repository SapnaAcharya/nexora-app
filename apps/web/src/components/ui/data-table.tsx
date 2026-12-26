"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpDown, MoreHorizontal, Search } from "lucide-react";
import { Badge, Dropdown, isStatus } from ".";

export type Row = string[];

export function DataTable({ columns, rows, onAction }: { columns: string[]; rows: Row[]; onAction: (action: string, row: Row) => void }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ col: number; dir: 1 | -1 } | null>(null);
  const [page, setPage] = useState(0);
  const size = 6;

  const filtered = rows.filter((r) => r.join(" ").toLowerCase().includes(query.toLowerCase()));
  if (sort) filtered.sort((a, b) => a[sort.col].localeCompare(b[sort.col], undefined, { numeric: true }) * sort.dir);
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages - 1);

  return (
    <div>
      <label className="relative mb-4 block sm:w-72">
        <Search size={15} className="absolute left-3 top-3 text-slate-400" />
        <input className="field !pl-9" placeholder="Search…" aria-label="Search table" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} />
      </label>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              {columns.map((c, i) => (
                <th key={c} className="px-3 py-3 font-semibold" aria-sort={sort?.col === i ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                  <button className="flex items-center gap-1 uppercase" onClick={() => setSort({ col: i, dir: sort?.col === i && sort.dir === 1 ? -1 : 1 })}>
                    {c} <ArrowUpDown size={12} />
                  </button>
                </th>
              ))}
              <th className="w-10"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {filtered.slice(current * size, (current + 1) * size).map((r) => (
                <motion.tr key={r.join("|")} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-100 hover:bg-blue-50/50">
                  {r.map((cell, i) => (
                    <td key={i} className={`px-3 py-3 ${i === 0 ? "font-medium text-slate-900" : "text-slate-600"}`}>
                      {isStatus(cell) ? <Badge>{cell}</Badge> : cell}
                    </td>
                  ))}
                  <td>
                    <Dropdown label={<MoreHorizontal size={16} aria-label="Row actions" />} items={["View", "Edit", "Remove"].map((a) => ({ label: a, onClick: () => onAction(a, r) }))} />
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No matching records.</p>}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>{filtered.length} records · page {current + 1} of {pages}</span>
        <span className="flex gap-2">
          <button className="btn-ghost !px-3 !py-1.5 disabled:opacity-40" disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</button>
          <button className="btn-ghost !px-3 !py-1.5 disabled:opacity-40" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</button>
        </span>
      </div>
    </div>
  );
}
