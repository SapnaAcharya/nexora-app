"use client";
import { useState } from "react";

const types = ["Reseller", "IT company", "Consultant", "Other"];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<span className="mt-1 block">{children}</span></label>;
}

// Front end only: partner applications are not stored yet, so nothing is sent or saved.
export function PartnerForm({ phone }: { phone: string }) {
  const [done, setDone] = useState(false);

  if (done)
    return (
      <div role="status" className="card mx-auto mt-8 max-w-xl p-8 text-center">
        <h3 className="text-xl font-bold text-brand">Your application was not sent</h3>
        <p className="mt-3 text-sm text-slate-600">Online applications are not open yet, so your details were not sent or saved. To apply now, call <a href={`tel:${phone}`} className="font-semibold text-brand-500">{phone}</a>.</p>
        <button type="button" onClick={() => setDone(false)} className="btn-ghost mt-6">Back to the form</button>
      </div>
    );

  return (
    <form className="card mx-auto mt-8 max-w-2xl space-y-4 p-6 sm:p-8" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Preview: online applications are not open yet. Nothing you type here is sent or saved.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name"><input name="name" className="field" required maxLength={120} autoComplete="name" /></Field>
        <Field label="Company name"><input name="company" className="field" required maxLength={120} autoComplete="organization" /></Field>
        <Field label="Email"><input name="email" type="email" className="field" required autoComplete="email" /></Field>
        <Field label="Phone"><input name="phone" type="tel" className="field" required pattern="[0-9+ \-]{7,20}" title="7 to 20 digits" autoComplete="tel" /></Field>
        <Field label="City"><input name="city" className="field" required maxLength={80} autoComplete="address-level2" /></Field>
        <Field label="Partner type">
          <select name="type" className="field" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {types.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>
      </div>
      <Field label="About your business (optional)"><textarea name="about" className="field" rows={3} maxLength={1000} /></Field>
      <button type="submit" className="btn w-full">Apply to become a partner</button>
    </form>
  );
}
