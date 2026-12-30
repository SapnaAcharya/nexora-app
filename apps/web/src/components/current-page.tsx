"use client";
import { Reveal } from "@/components/anim/reveal";
import { CinematicHero } from "@/components/home/cinematic-hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PricingCards } from "@/components/home/pricing-cards";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import Link from "next/link";
import { motion, useScroll } from "motion/react";
import * as L from "lucide-react";
import { formatDate, type PostSummary } from "@/lib/types";

// An animated copy of the current nexorahrms.com login page. The wording, prices and order
// are the live page's own; the only addition is the blog.
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, type: "spring" as const, stiffness: 90, damping: 16 },
});
export function CurrentPage({ posts }: { posts: PostSummary[] }) {
  const { scrollYProgress } = useScroll();
  return (
    <div className="scroll-smooth bg-slate-50">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-sky-400" />
      <SmoothScroll />
      <SiteHeader />

      <CinematicHero />

      <div id="story" className="scroll-mt-16">
        <HowItWorks />
      </div>

      <section className="bg-blue-50 px-5 py-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">About us</p>
          <h2 className="mt-4 text-3xl font-bold text-brand sm:text-4xl">About Nexora</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            RiddhaSoft Pvt. Ltd. created Nexora HRMS to bring everyday workforce operations together in one platform. Teams can manage employee records, attendance, leave, payroll, and other core HR work through Nexora.
          </p>
          <Link href="/about" className="btn mt-7">Read our story <L.ArrowRight size={18} /></Link>
        </Reveal>
      </section>

      <section id="pricing" className="scroll-mt-16 bg-white px-5 pb-20 pt-8">
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand"><L.CreditCard size={13} /> Pricing</p>
          <h2 className="mt-4 text-3xl font-bold text-brand sm:text-4xl">Plans That Grow With You</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">Move up as your team grows. Every plan is billed per user per month, with no setup fee.</p>
        </Reveal>
        <PricingCards />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <Reveal><h2 className="text-center text-3xl font-bold text-brand">From the Blog</h2></Reveal>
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
        <div className="mt-8 text-center">
          <Link href="/blog" className="btn">Browse all blogs <L.ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand px-5 py-20 text-center text-white">
        <div className="blob left-1/4 top-0 h-60 w-60 bg-sky-400/30" />
        <Reveal className="relative">
          <h2 className="text-3xl font-bold">Ready to modernise your attendance system?</h2>
          <p className="mt-3 text-blue-200">Join hundreds of Nepali companies already using Nexora HRMS.</p>
          {/* <a href="tel:9" className="btn mt-8 !bg-white !px-8 !py-3.5 !text-brand">Talk to Sales <L.ArrowRight size={18} /></a> */}
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  );
}
