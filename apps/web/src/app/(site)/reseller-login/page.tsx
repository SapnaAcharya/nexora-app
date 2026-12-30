"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import LoginLayout from "@/components/LoginLayout";

// Design only: nothing typed here is sent or saved.
// The inputs have no names on purpose, so a password can never end up in the address bar.
const RESELLER_LOGIN = "https://nexorahrms.com/login/hrms?type=partner";

export default function ResellerLoginPage() {
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);

  return (
    <LoginLayout title="Reseller Login" subtitle="Sign in to your Nexora reseller account.">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setTried(true); }}>
        <label className="block text-sm font-medium text-slate-700">
          Username
          <span className="relative mt-1 block">
            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
            <input className="field !h-11 !pl-10" type="text" autoComplete="username" required />
          </span>
        </label>

        <div>
          <label htmlFor="reseller-password" className="block text-sm font-medium text-slate-700">
            Password
          </label>
          <div className="relative mt-1">
            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
            <input
              id="reseller-password"
              className="field !h-11 !pl-10 !pr-11"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <div className="mt-2 text-right">
            <a href={RESELLER_LOGIN} className="text-sm font-semibold text-brand hover:underline">
              Forgot password?
            </a>
          </div>
        </div>

        <button className="btn !h-11 w-full">Sign In</button>

        {tried && (
          <p role="status" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            Sign-in is not connected on this page yet. Please use the{" "}
            <a href={RESELLER_LOGIN} className="font-semibold underline">current reseller login</a>.
          </p>
        )}
      </form>

      <p className="mt-5 border-t border-slate-100 pt-4 text-center text-sm">
        <Link href="/login" className="font-semibold text-slate-600 hover:text-brand">
          Customer Login
        </Link>
      </p>
    </LoginLayout>
  );
}