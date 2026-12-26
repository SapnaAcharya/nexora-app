"use client";
import { useRouter } from "next/navigation";
import { Check, Mail, Phone, Trash2 } from "lucide-react";
import { formatDate } from "@/lib/types";

export type Enquiry = { id: string; name: string; company: string; email: string; phone: string; message: string; handled: boolean; createdAt: string };

export function EnquiryList({ items }: { items: Enquiry[] }) {
  const router = useRouter();
  async function act(path: string, method: string) {
    const res = await fetch(`/api/backend/admin/enquiries/${path}`, { method });
    if (!res.ok) return alert("That did not work. Sign in again if your session ended.");
    router.refresh();
  }
  return (
    <ul className="mt-6 space-y-3">
      {items.length === 0 && <li className="card p-8 text-center text-slate-500">No demo requests yet.</li>}
      {items.map((e) => (
        <li key={e.id} className={`card p-4 ${e.handled ? "opacity-60" : "border-l-4 border-l-brand-500"}`}>
          <p className="font-semibold">{e.name} <span className="text-sm font-normal text-slate-500">{e.company} · {formatDate(e.createdAt)}</span></p>
          <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{e.message}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <a className="flex items-center gap-1 text-brand-500" href={`mailto:${e.email}`}><Mail size={14} /> {e.email}</a>
            {e.phone && <a className="flex items-center gap-1 text-brand-500" href={`tel:${e.phone}`}><Phone size={14} /> {e.phone}</a>}
            <button className="ml-auto flex items-center gap-1 text-emerald-700" onClick={() => act(`${e.id}/toggle`, "POST")}><Check size={14} /> {e.handled ? "Reopen" : "Mark handled"}</button>
            <button className="flex items-center gap-1 text-red-600" onClick={() => confirm(`Delete the request from ${e.name}?`) && act(e.id, "DELETE")}><Trash2 size={14} /> Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
