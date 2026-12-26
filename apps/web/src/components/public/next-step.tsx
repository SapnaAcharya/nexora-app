"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

// The order a visitor is guided through the site.
const path = [
  { href: "/", label: "Home" },
  { href: "/about", label: "See how it connects" },
  { href: "/features", label: "Explore the features" },
  { href: "/pricing", label: "Compare the plans" },
  { href: "/contact", label: "Talk to us" },
];

export function NextStep() {
  const pathname = usePathname();
  const here = path.findIndex((p) => p.href === pathname);
  const next = here >= 0 ? path[here + 1] : undefined;
  if (!next) return null;
  return (
    <div className="bg-hero px-5 py-10 text-center text-white">
      <div className="mb-4 flex justify-center gap-2" aria-hidden>
        {path.map((p, i) => <span key={p.href} className={`h-2 rounded-full ${i <= here ? "w-8 bg-white" : "w-2 bg-white/40"}`} />)}
      </div>
      <Link href={next.href} className="btn !bg-white !text-brand">
        {next.label}
        <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity }}><ArrowRight size={16} /></motion.span>
      </Link>
    </div>
  );
}
