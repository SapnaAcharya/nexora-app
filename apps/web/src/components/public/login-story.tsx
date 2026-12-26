"use client";
import { motion } from "motion/react";
import { Smartphone } from "lucide-react";

export function LoginStory() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-10">
      <div className="bg-hero flex flex-col items-center gap-4 rounded-2xl p-6 text-white sm:flex-row sm:justify-between">
        <p className="flex items-center gap-3 font-semibold">
          <motion.span animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}><Smartphone size={30} /></motion.span>
          Downloads
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {[["Android App", "https://play.google.com/store/apps/details?id=com.companyname.riddha.hamrohajirimobile&hl=en"], ["iOS App", "https://apps.apple.com/us/app/hamro-hajiri/id6502943997"]].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn !bg-white !text-brand">{label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
