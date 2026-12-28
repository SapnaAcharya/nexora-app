"use client";

import { useState } from "react";

type Application = {
  id: string; companyName: string; industry: string; employeeSize: string; address: string;
  contactName: string; email: string; phone: string; plan: string; status: string;
  reviewNote?: string | null; createdAt: string; reviewedAt?: string | null;
};

const badge: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-800", Approved: "bg-emerald-50 text-emerald-700", Rejected: "bg-red-50 text-red-700",
};

export function CompanyApplications({ initial }: { initial: Application[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState("All");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const visible = items.filter((x) => filter === "All" || x.status === filter);

  async function review(item: Application, status: "Approved" | "Rejected") {
    setBusyId(item.id); setError("");
    try {
      const res = await fetch(`/api/backend/admin/company-applications/${item.id}/review`, {
        method: "PUT", headers: { "content-type": "application/json" },
        body: JSON.stringify({ status, reviewNote: notes[item.id] ?? "" }),
      });
      if (!res.ok) { const body = await res.json().catch(() => null); throw new Error(body?.error ?? "Review could not be saved."); }
      const updated: Application = await res.json();
      setItems((old) => old.map((x) => x.id === item.id ? updated : x));
    } catch (err) { setError(err instanceof Error ? err.message : "Review could not be saved."); }
    finally { setBusyId(""); }
  }

  return <div className="space-y-5">
    <header>
      <h1 className="text-2xl font-bold text-brand">Company applications</h1>
      <p className="text-sm text-slate-500">Review registration requests before creating company accounts.</p>
    </header>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter applications">
      {["All", "Pending", "Approved", "Rejected"].map((f) => <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === f ? "bg-brand text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}>{f} <span className="opacity-70">{f === "All" ? items.length : items.filter((x) => x.status === f).length}</span></button>)}
    </div>
    {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    {visible.length === 0 ? <section className="card p-8 text-center text-slate-500">No {filter === "All" ? "company" : filter.toLowerCase()} applications.</section> :
      <ul className="grid gap-4 xl:grid-cols-2">{visible.map((item) => <li key={item.id} className="card min-w-0 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0"><h2 className="break-words text-lg font-bold text-slate-900">{item.companyName}</h2><p className="text-sm text-slate-500">{item.industry} · {item.employeeSize} employees · {item.plan}</p></div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[item.status] ?? "bg-slate-100 text-slate-700"}`}>{item.status}</span>
        </div>
        <dl className="mt-5 grid gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
          <div><dt className="text-xs text-slate-500">Contact</dt><dd className="break-words font-medium">{item.contactName}</dd></div>
          <div><dt className="text-xs text-slate-500">Submitted</dt><dd>{new Date(item.createdAt).toLocaleString()}</dd></div>
          <div><dt className="text-xs text-slate-500">Email</dt><dd className="break-all"><a className="text-brand-500 hover:underline" href={`mailto:${item.email}`}>{item.email}</a></dd></div>
          <div><dt className="text-xs text-slate-500">Phone</dt><dd><a className="text-brand-500 hover:underline" href={`tel:${item.phone}`}>{item.phone}</a></dd></div>
          <div className="sm:col-span-2"><dt className="text-xs text-slate-500">Address</dt><dd className="break-words">{item.address}</dd></div>
        </dl>
        {item.reviewNote && <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm"><b>Review note:</b> {item.reviewNote}</p>}
        {item.status === "Pending" && <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
          <label className="block text-sm font-medium text-slate-700">Review note <span className="font-normal text-slate-400">(optional)</span><textarea className="field mt-1 min-h-20 resize-y" maxLength={1000} value={notes[item.id] ?? ""} onChange={(e) => setNotes((old) => ({ ...old, [item.id]: e.target.value }))} /></label>
          <div className="flex flex-wrap gap-2"><button type="button" className="btn" disabled={busyId === item.id} onClick={() => review(item, "Approved")}>{busyId === item.id ? "Saving…" : "Approve"}</button><button type="button" className="btn-ghost !border-red-200 !text-red-700" disabled={busyId === item.id} onClick={() => review(item, "Rejected")}>Reject</button></div>
        </div>}
      </li>)}</ul>}
  </div>;
}
