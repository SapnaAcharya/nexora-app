"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Menu, UserRound, X } from "lucide-react";

// The live site's menu, plus the blog.
const nav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Pricing", "/pricing"],
  ["Privacy Policy", "/privacy"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  const links = (className: string) =>
    nav.map(([label, href]) => {
      const active = href === "/" ? path === "/" : path.startsWith(href);
      return (
        <Link key={label} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`group relative font-medium hover:text-brand ${active ? "text-brand" : "text-slate-600"} ${className}`}>
          {label}
          <span className={`absolute -bottom-1 left-0 hidden h-0.5 bg-brand-500 transition-all group-hover:w-full lg:block ${active ? "w-full" : "w-0"}`} />
        </Link>
      );
    });

  return (
    <header className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-xl transition-shadow ${scrolled ? "border-slate-200 shadow-lg shadow-slate-900/5" : "border-transparent"}`}>
      <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-all ${scrolled ? "py-1.5" : "py-3"}`}>
        <Link href="/" aria-label="Nexora HRMS home">
          <Image src="/brand/logo.png" alt="Nexora HRMS" width={120} height={48} className="h-11 w-auto object-contain" priority />
        </Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex">
          {links("")}
          <Link href="/login" className="btn"><UserRound size={16} /> Customer Login <ArrowRight size={15} /></Link>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-navy lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-slate-100 lg:hidden">
            <div className="flex flex-col gap-1 px-5 py-3">
              {links("rounded-lg px-2 py-2.5 text-base hover:bg-blue-50")}
              <Link href="/login" className="btn mt-2">Customer Login</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
