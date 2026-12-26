"use client";
import { useState } from "react";
import { useToast } from "@/components/ui";

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [toast, notify] = useToast();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    const res = await fetch("/api/backend/public/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) {
      form.reset();
      return notify("Thank you. We will contact you.");
    }
    notify(res?.status === 429 ? "Too many messages just now. Try again in a minute." : "Not sent. Please call us or try again.");
  }

  return (
    <form className="card space-y-4 p-6" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="field" name="name" placeholder="Name" aria-label="Name" maxLength={100} required />
        <input className="field" name="company" placeholder="Company" aria-label="Company" maxLength={150} />
        <input className="field" name="email" type="email" placeholder="Email" aria-label="Email" maxLength={200} required />
        <input className="field" name="phone" type="tel" placeholder="Phone" aria-label="Phone" maxLength={30} />
      </div>
      <textarea className="field" name="message" rows={5} placeholder="How can we help?" aria-label="Message" maxLength={2000} required />
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <p className="text-xs text-slate-500">We use these details only to reply to your request.</p>
      <button className="btn" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
      {toast}
    </form>
  );
}
