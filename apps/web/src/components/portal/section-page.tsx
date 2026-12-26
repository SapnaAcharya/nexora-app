"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { Modal, Tabs, useToast } from "@/components/ui";
import { ChartCard } from "@/components/ui/charts";
import { DataTable, type Row } from "@/components/ui/data-table";
import type { Portal, Section } from "@/lib/portal";
import { AttendanceCalendar, NotificationsView, ProfileView, SettingsView, TasksView } from "./views";

export function SectionPage({ portal, section }: { portal: Portal; section: Section }) {
  const { table } = section;
  const [rows, setRows] = useState<Row[]>(table?.rows ?? []);
  const [tab, setTab] = useState("All");
  const [modal, setModal] = useState<{ title: string; row?: Row; readOnly?: boolean } | null>(null);
  const [toast, notify] = useToast();

  const tabColumn = table?.tabs ? table.columns.indexOf(table.tabs) : -1;
  const tabs = tabColumn >= 0 ? ["All", ...new Set(table!.rows.map((r) => r[tabColumn]))] : [];
  const visible = tab === "All" ? rows : rows.filter((r) => r[tabColumn] === tab);

  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = [...new FormData(e.currentTarget).values()].map(String);
    if (table && modal && !modal.readOnly) {
      setRows(modal.row ? rows.map((r) => (r === modal.row ? values : r)) : [values, ...rows]);
      notify("Updated on screen only. Nothing is saved.");
    } else notify("Demo only: nothing was sent.");
    setModal(null);
  }

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand">{section.title}</h1>
          <p className="text-sm text-slate-500">{section.description}</p>
        </div>
        {section.action && <button className="btn" onClick={() => setModal({ title: section.action! })}><Plus size={16} /> {section.action}</button>}
      </header>

      {section.stats && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {section.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card card-hover p-5">
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-xs text-slate-400">{s.note}</p>
            </motion.div>
          ))}
        </div>
      )}

      {section.charts && (
        <div className={`grid gap-5 ${section.charts.length > 1 ? "xl:grid-cols-[1.6fr_1fr]" : ""}`}>
          {section.charts.map((c) => <ChartCard key={c.title} {...c} />)}
        </div>
      )}

      {section.view === "attendance" && <AttendanceCalendar />}
      {section.view === "settings" && <SettingsView notify={notify} />}
      {section.view === "profile" && <ProfileView name={portal.user} role={portal.name} notify={notify} />}
      {section.view === "tasks" && <TasksView />}
      {section.view === "notifications" && <NotificationsView />}

      {table && (
        <section className="card p-5">
          <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold">{table.title}</h2>
            {tabs.length > 0 && <Tabs id={section.slug} tabs={tabs} value={tab} onChange={setTab} />}
          </header>
          <DataTable columns={table.columns} rows={visible}
            onAction={(action, row) => {
              if (action === "Remove") {
                setRows(rows.filter((r) => r !== row));
                notify("Removed from this view only.");
              } else setModal({ title: `${action}: ${row[0]}`, row, readOnly: action === "View" });
            }} />
        </section>
      )}

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.title ?? ""}>
        <form onSubmit={save} className="space-y-3">
          {(table?.columns ?? ["Date", "Details"]).map((column, i) => (
            <label key={column} className="block text-sm font-medium text-slate-700">{column}
              <input name={column} className="field mt-1" defaultValue={modal?.row?.[i]} readOnly={modal?.readOnly} required />
            </label>
          ))}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-ghost" onClick={() => setModal(null)}>Close</button>
            {!modal?.readOnly && <button className="btn">Save</button>}
          </div>
        </form>
      </Modal>
      {toast}
    </div>
  );
}
