"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Eye, EyeOff } from "lucide-react";

export function LoginCard() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    }).catch(() => null);
    if (res?.ok) {
      router.push("/dashboard");
      router.refresh();
      return;
    }
    setError((await res?.json().catch(() => null))?.error ?? "Sign in failed. Try again.");
    setBusy(false);
  }

  return (
    <div className="rounded-2xl bg-white p-6 text-slate-600 shadow-2xl">
      <h1 className="font-display text-xl font-extrabold text-navy">Admin sign in</h1>
      <p className="mt-1 text-sm">For website and blog administrators.</p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-slate-700">Email
          <input className="field mt-1" name="email" type="email" autoComplete="username" required autoFocus />
        </label>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
          <div className="relative mt-1">
            <input id="password" className="field pr-10" name="password" type={show ? "text" : "password"} autoComplete="current-password" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-slate-400" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        {error && <motion.p role="alert" initial={{ x: -8 }} animate={{ x: [8, -6, 4, 0] }} className="text-sm text-red-600">{error}</motion.p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Signing in…" : "Sign In"}</button>
      </form>
    </div>
  );
}
