"use client";
import { SectionHeading } from "@/components/ds";
import { CinematicHero } from "@/components/home/cinematic-hero";
import { EmployeeJourney } from "@/components/public/employee-journey";
import { FeatureExplorer } from "@/components/home/feature-explorer";
import { BiometricStory } from "@/components/home/biometric-story";
import { PriceEstimator } from "@/components/public/price-estimator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Content } from "@/lib/content-defaults";
import Link from "next/link";
import { motion, useScroll } from "motion/react";
import * as L from "lucide-react";
import { formatDate, type PostSummary } from "@/lib/types";

// An animated copy of the current nexorahrms.com login page. The wording, prices and order
// are the live page's own; the only addition is the blog.
const SITE = "https://nexorahrms.com";
const Y = true;
const N = false;
const plans = ["Basic", "Advance", "Business", "Business Pro", "Enterprise"];
const rows: [string, (boolean | string)[]][] = [
  ["Attendance", [Y, Y, Y, Y, Y]],
  ["Leave Management", [Y, Y, Y, Y, Y]],
  ["Payroll", [N, N, Y, Y, Y]],
  ["Human Resource", [N, Y, N, Y, Y]],
  ["Performance Appraisal", [N, N, N, N, Y]],
  ["Task Management", [N, N, N, N, Y]],
  ["Training Management", [N, N, N, N, Y]],
  ["Employee App", ["Basic", Y, Y, Y, Y]],
  ["Hosting", ["SAAS", "SAAS", "SAAS", "SAAS", "SAAS / In House"]],
  ["Space", ["5 GB", "10 GB", "10 GB", "15 GB", "25 GB+"]],
  ["Support", ["Basic", "Standard", "Standard", "Standard", "Premium"]],
];
const prices = ["—", "Rs. 100/user", "Rs. 150/user", "Rs. 200/user", "Contact Admin"];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, type: "spring" as const, stiffness: 90, damping: 16 },
});
export function CurrentPage({ posts, login, contacts }: { posts: PostSummary[]; login: Content["login"]; contacts: Content["contacts"] }) {
  const { scrollYProgress } = useScroll();
  return (
    <div className="scroll-smooth bg-slate-50">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-sky-400" />
      <SiteHeader />

      <CinematicHero badge={login.badge} contacts={contacts} />

      <div id="story" className="scroll-mt-16">
        <BiometricStory title={login.title} paragraphs={login.paragraphs} />
      </div>

      <section className="bg-brand px-5 py-20 text-white">
        <SectionHeading dark eyebrow="Employee lifecycle" title="One employee, from hire to growth" text="Choose a stage to see how it works. Everything shown is sample data." />
        <div className="mx-auto max-w-2xl"><EmployeeJourney /></div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading eyebrow="Features" title="Everything Your Team Needs" text="From biometric sync to multi-branch payroll — Nexora HRMS covers the full lifecycle of workforce management." />
        <FeatureExplorer />
      </section>

      <section id="pricing" className="scroll-mt-16 bg-white px-5 py-20">
        <motion.div {...reveal()} className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand"><L.CreditCard size={13} /> Pricing</p>
          <h2 className="mt-4 text-3xl font-bold text-brand sm:text-4xl">Plans That Grow With You</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">Start free and move up as your team grows. Every plan is billed per user per month, with no setup fee.</p>
        </motion.div>
        <motion.div {...reveal(0.1)} className="mx-auto mt-10 max-w-7xl overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[44rem] text-center text-xs">
            <thead className="bg-brand text-white">
              <tr><th className="p-4 text-left">S.N</th><th className="p-4 text-left">Modules</th>{plans.map((p) => <th key={p} className="p-4">{p}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map(([name, cells], r) => (
                <motion.tr key={name} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: r * 0.05 }} className="border-t border-slate-100 even:bg-slate-50 hover:bg-blue-50">
                  <td className="p-3 pl-4 text-left text-slate-400">{r + 1}</td>
                  <th className="p-3 text-left font-medium text-slate-800">{name}</th>
                  {cells.map((cell, i) => (
                    <td key={i} className="p-3 text-slate-600">
                      {cell === true ? (
                        <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + r * 0.05 + i * 0.07, type: "spring" }} className="inline-block text-emerald-500"><L.Check size={16} aria-label="Included" /></motion.span>
                      ) : cell === false ? <span className="text-slate-300" aria-label="Not included">—</span> : cell}
                    </td>
                  ))}
                </motion.tr>
              ))}
              <tr className="border-t-2 border-blue-200 bg-blue-50 font-bold">
                <td colSpan={2} className="p-4 text-left text-brand">Per user / month</td>
                {prices.map((p, i) => <td key={i} className="p-4 text-emerald-700"><motion.span initial={{ scale: 0.4, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.12, type: "spring" }} className="inline-block">{p}</motion.span></td>)}
              </tr>
            </tbody>
          </table>
        </motion.div>
        <PriceEstimator />
        <motion.div {...reveal()} className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="tel:9802265909" className="btn"><L.Phone size={16} /> Talk to Sales</a>
          <a href={`${SITE}/signup`} className="btn-ghost">Start Free <L.ArrowRight size={16} /></a>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <motion.h2 {...reveal()} className="text-center text-3xl font-bold text-brand">From the Blog</motion.h2>
        {posts.length === 0 ? (
          <motion.p {...reveal(0.1)} className="mt-4 text-center text-slate-500">Weekly articles are coming soon. <Link href="/blog" className="text-brand-500 hover:underline">Visit the blog</Link></motion.p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((p, i) => (
              <motion.div key={p.id} {...reveal(i * 0.12)} whileHover={{ y: -8 }}>
                <Link href={`/blog/${p.slug}`} className="card block h-full p-6 hover:shadow-xl">
                  <p className="text-xs font-semibold text-brand-500">{p.category} · {formatDate(p.publishAt)}</p>
                  <h3 className="mt-2 font-bold text-brand">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{p.excerpt}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <section className="relative overflow-hidden bg-brand px-5 py-20 text-center text-white">
        <div className="blob left-1/4 top-0 h-60 w-60 bg-sky-400/30" />
        <motion.div {...reveal()} className="relative">
          <h2 className="text-3xl font-bold">Ready to modernise your attendance system?</h2>
          <p className="mt-3 text-blue-200">Join hundreds of Nepali companies already using Nexora HRMS.</p>
          <motion.a href={`${SITE}/signup`} animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2, repeat: Infinity }} className="btn mt-8 !bg-white !px-8 !py-3.5 !text-brand">Get Started <L.ArrowRight size={18} /></motion.a>
        </motion.div>
      </section>

      <SiteFooter />
    </div>
  );
}
