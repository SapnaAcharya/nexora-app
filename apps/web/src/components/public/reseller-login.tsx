"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { Handshake } from "lucide-react";
import { PartnerScene } from "./page-art";

export function ResellerLogin() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  return (
    <section className="bg-hero grid min-h-[36rem] items-center justify-items-center gap-8 px-5 py-12 lg:grid-cols-2">
      <div className="order-2 w-full lg:order-1"><PartnerScene /></div>
      <motion.form initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} onSubmit={(e) => { e.preventDefault(); router.push("/reseller"); }}
        className="order-1 w-full max-w-sm space-y-4 lg:order-2 rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-brand text-white"><Handshake /></div>
        <h1 className="text-center text-xl font-bold text-brand">Reseller Login</h1>
        <p className="rounded-lg bg-amber-50 p-2 text-center text-xs text-amber-800">Design demo. Nothing is checked, so do not enter a real password.</p>
        <input className="field" type="email" placeholder="Email" aria-label="Email" autoComplete="off" />
        <input className="field" type={show ? "text" : "password"} placeholder="Password" aria-label="Password" autoComplete="off" />
        <label className="flex items-center gap-2 text-xs text-slate-600"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
        <button className="btn w-full">Open demo dashboard</button>
      </motion.form>
    </section>
  );
}
