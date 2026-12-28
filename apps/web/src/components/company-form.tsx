"use client";
import { useState } from "react";

const plans = ["Basic", "Advance", "Business", "Business Pro", "Enterprise"];
const industries = ["IT and Software", "Education", "Health", "Banking and Finance", "Manufacturing", "Retail and Trading", "Hospitality", "Other"];
const sizes = ["1–10", "11–50", "51–200", "201–500", "More than 500"];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-slate-700">{label}<span className="mt-1 block">{children}</span></label>;
}

export function CompanyForm({ plan }: { plan?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (submitted)
    return (
      <div role="status" className="card mx-auto my-12 max-w-xl p-8 text-center">
        <h2 className="text-xl font-bold text-brand">Application received</h2>
        <p className="mt-3 text-sm text-slate-600">Your company application is pending review. The Nexora team will contact you using the details provided.</p>
      </div>
    );

  return (
    <form className="card mx-auto my-12 max-w-2xl space-y-6 p-6 sm:p-8"
      onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setError("");
        const form = e.currentTarget;
        const data = new FormData(form);
        try {
          const res = await fetch("/api/backend/public/company-applications", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ companyName: data.get("company"), industry: data.get("industry"), employeeSize: data.get("size"), address: data.get("address"), contactName: data.get("name"), email: data.get("email"), phone: data.get("phone"), plan: data.get("plan"), website: data.get("website") }) });
          if (!res.ok) { const body = await res.json().catch(() => null); throw new Error(body?.error ?? "Could not submit your application. Please try again."); }
          setSubmitted(true);
        } catch (err) { setError(err instanceof Error ? err.message : "Could not submit your application."); }
        finally { setBusy(false); }
      }}>
      <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-800">Your application will be reviewed by the Nexora team before a company account is created.</p>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 font-bold text-brand">Company</legend>
        <Field label="Company name"><input name="company" className="field" required maxLength={120} autoComplete="organization" /></Field>
        <Field label="Industry">
          <select name="industry" className="field" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {industries.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>
        <Field label="Number of employees">
          <select name="size" className="field" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {sizes.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>
        <Field label="Address"><input name="address" className="field" required maxLength={200} autoComplete="street-address" /></Field>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 font-bold text-brand">Contact person</legend>
        <Field label="Full name"><input name="name" className="field" required maxLength={120} autoComplete="name" /></Field>
        <Field label="Work email"><input name="email" type="email" className="field" required autoComplete="email" /></Field>
        <Field label="Phone"><input name="phone" type="tel" className="field" required pattern="[0-9+ \-]{7,20}" title="7 to 20 digits" autoComplete="tel" /></Field>
        <Field label="Plan">
          <select name="plan" className="field" defaultValue={plans.includes(plan ?? "") ? plan : "Basic"}>
            {plans.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>
      </fieldset>

      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button type="submit" className="btn w-full" disabled={busy}>{busy ? "Submitting…" : "Submit application"}</button>
    </form>
  );
}
