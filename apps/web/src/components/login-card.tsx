"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff, FileText, ShieldCheck, Users, Zap } from "lucide-react";

export function LoginCard({ startOpen = false }: { startOpen?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(startOpen);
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
    <div className="rounded-2xl bg-white p-8 text-slate-600 shadow-2xl">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-brand text-white"><Users /></div>
      <h2 className="mt-4 text-center text-xl font-bold text-brand">Welcome Back</h2>
      <p className="mt-2 text-center text-sm">Sign in to access your Nexora HRMS account</p>

      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.button key="cta" exit={{ opacity: 0, scale: 0.96 }} onClick={() => setOpen(true)} className="btn mt-6 w-full !py-3">
            <Users size={18} /> Customer Login
          </motion.button>
        ) : (
          <motion.form key="form" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} onSubmit={submit} className="mt-6 space-y-3 overflow-hidden p-1">
            <input className="field" name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="username" required autoFocus />
            <div className="relative">
              <input className="field pr-10" name="password" type={show ? "text" : "password"} placeholder="Password" aria-label="Password" autoComplete="current-password" required />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-slate-400" aria-label={show ? "Hide password" : "Show password"}>
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && <motion.p role="alert" initial={{ x: -8 }} animate={{ x: [8, -6, 4, 0] }} className="text-sm text-red-600">{error}</motion.p>}
            <button className="btn w-full" disabled={busy}>{busy ? "Signing in…" : "Sign In"}</button>
          </motion.form>
        )}
      </AnimatePresence>

      <p className="mt-4 text-right text-sm">or <Link href="/reseller-login" className="ml-1 text-brand-500 hover:underline">Reseller Login</Link></p>

      <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-xs">
        {[
          [Zap, "Real-time biometric sync across all branches"],
          [ShieldCheck, "Secure role-based access control"],
          [FileText, "Complete attendance & payroll reports"],
        ].map(([Icon, text]) => {
          const I = Icon as typeof Zap;
          return <li key={text as string} className="flex items-center gap-2"><I size={13} className="text-brand-500" /> {text as string}</li>;
        })}
      </ul>
    </div>
  );
}
