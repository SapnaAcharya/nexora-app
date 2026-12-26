"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Tabs, useToast } from "@/components/ui";
import { defaults, type Content, type ContentKey } from "@/lib/content-defaults";

const titles: Record<ContentKey, string> = { announcement: "Announcement", hero: "Home hero", login: "Main page text", contacts: "Phone numbers", modules: "Modules", plans: "Plans", faqs: "FAQ" };
const label = (k: string) => k === "href" ? "Link address (#demo, /pricing or https://…)" : k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const blank = (s: unknown): unknown =>
  Array.isArray(s) ? [] : s && typeof s === "object" ? Object.fromEntries(Object.entries(s).map(([k, v]) => [k, blank(v)])) : typeof s === "boolean" ? false : "";

/** Draws form controls for any piece of content, using the built-in content as its pattern. */
function Field({ name, value, sample, onChange }: { name: string; value: unknown; sample: unknown; onChange: (v: unknown) => void }) {
  if (Array.isArray(sample)) {
    const list = value as unknown[];
    const move = (i: number, by: number) => {
      const next = [...list];
      [next[i], next[i + by]] = [next[i + by], next[i]];
      onChange(next);
    };
    return (
      <fieldset className="space-y-3">
        <legend className="mb-2 text-sm font-semibold text-brand">{label(name)}</legend>
        {list.map((v, i) => (
          <div key={i} className="rounded-xl border border-slate-200 p-3">
            <Field name={`${name} ${i + 1}`} value={v} sample={sample[0]} onChange={(n) => onChange(list.map((x, j) => (j === i ? n : x)))} />
            <div className="mt-2 flex justify-end gap-3 text-slate-500">
              <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className="disabled:opacity-30"><ArrowUp size={16} /></button>
              <button type="button" aria-label="Move down" disabled={i === list.length - 1} onClick={() => move(i, 1)} className="disabled:opacity-30"><ArrowDown size={16} /></button>
              <button type="button" aria-label="Remove" onClick={() => onChange(list.filter((_, j) => j !== i))} className="text-red-600"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
        <button type="button" className="btn-ghost !py-1.5" onClick={() => onChange([...list, blank(sample[0])])}><Plus size={14} /> Add</button>
      </fieldset>
    );
  }
  if (sample && typeof sample === "object") {
    const obj = value as Record<string, unknown>;
    return (
      <div className="space-y-3">
        {Object.entries(sample).map(([k, s]) => <Field key={k} name={k} value={obj[k]} sample={s} onChange={(v) => onChange({ ...obj, [k]: v })} />)}
      </div>
    );
  }
  if (typeof sample === "boolean") {
    return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value as boolean} onChange={(e) => onChange(e.target.checked)} /> {label(name)}</label>;
  }
  const text = value as string;
  const long = typeof sample === "string" && sample.length > 60;
  return (
    <label className="block text-xs font-medium text-slate-600">{label(name)}
      {long ? <textarea className="field mt-1" rows={4} value={text} onChange={(e) => onChange(e.target.value)} />
        : <input className="field mt-1" type={name.endsWith("Date") ? "date" : "text"} value={text} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

export function ContentEditor({ content }: { content: Content }) {
  const router = useRouter();
  const keys = Object.keys(titles) as ContentKey[];
  const [key, setKey] = useState<ContentKey>("announcement");
  const [draft, setDraft] = useState<Record<string, unknown>>(content);
  const [busy, setBusy] = useState(false);
  const [toast, notify] = useToast();

  async function send(method: "PUT" | "DELETE") {
    if (method === "DELETE" && !confirm(`Replace "${titles[key]}" with the original built-in text?`)) return;
    setBusy(true);
    const res = await fetch(`/api/backend/admin/content/${key}`, {
      method,
      headers: method === "PUT" ? { "content-type": "application/json" } : undefined,
      body: method === "PUT" ? JSON.stringify(draft[key]) : undefined,
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) return notify(res?.status === 401 ? "Session ended. Sign in again." : "Could not save. Please try again.");
    if (method === "DELETE") setDraft({ ...draft, [key]: defaults[key] });
    notify(method === "PUT" ? "Saved. The website is updated." : "Original text restored.");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold text-brand">Website content</h1>
      <Tabs id="content" tabs={keys.map((k) => titles[k])} value={titles[key]} onChange={(t) => setKey(keys.find((k) => titles[k] === t)!)} />
      <form className="card space-y-4 p-5" onSubmit={(e) => { e.preventDefault(); send("PUT"); }}>
        <Field key={key} name={key} value={draft[key]} sample={defaults[key]} onChange={(v) => setDraft({ ...draft, [key]: v })} />
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          <button className="btn" disabled={busy}>Save {titles[key]}</button>
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => send("DELETE")}>Restore original</button>
        </div>
      </form>
      {toast}
    </div>
  );
}
