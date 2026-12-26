"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Plus, Search, X } from "lucide-react";
import { Badge, Tabs } from "@/components/ui";
import type { Content } from "@/lib/content-defaults";
import { formatDate, type PostSummary } from "@/lib/types";
import { Buildings, moduleArt } from "./art";
import { CategoryArt } from "./blog-art";

const subscribe = () => () => {};
const Heading = ({ title, text }: { title: string; text: string }) => (
  <header className="text-center">
    <h2 className="text-3xl font-bold text-brand">{title}</h2>
    <p className="mt-2 text-slate-500">{text}</p>
  </header>
);

export function AnnouncementBar({ announcement }: { announcement: Content["announcement"] }) {
  const key = `announcement:${announcement.text}`;
  // Stays closed for the rest of the visit once dismissed.
  const dismissed = useSyncExternalStore(subscribe, () => sessionStorage.getItem(key) !== null, () => false);
  const [closed, setClosed] = useState(false);
  return (
    <AnimatePresence initial={false}>
      {!dismissed && !closed && (
        <motion.div exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-slate-900 text-sm text-white">
          <p className="relative px-10 py-2.5 text-center">
            {announcement.text} <a href={announcement.href} className="ml-2 font-semibold text-sky-300 hover:underline">{announcement.linkText} →</a>
            <button className="absolute right-3 top-3" aria-label="Close announcement" onClick={() => { sessionStorage.setItem(key, "1"); setClosed(true); }}><X size={16} /></button>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ModuleShowcase({ modules }: { modules: Content["modules"] }) {
  const [name, setName] = useState(modules[0]?.name);
  const active = modules.find((m) => m.name === name) ?? modules[0];
  if (!active) return null;
  const Picture = moduleArt[active.name] ?? Buildings;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <Heading title="Everything HR needs" text="Choose a module to preview it." />
      <div className="mt-8 flex justify-center"><Tabs id="modules" tabs={modules.map((m) => m.name)} value={name} onChange={setName} /></div>
      <motion.div key={name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid items-center gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">{active.name}</h3>
          <p className="mt-2 text-slate-600">{active.text}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {active.points.map((p) => <li key={p} className="flex items-center gap-3"><Check size={16} className="text-brand-500" /> {p}</li>)}
          </ul>
          <Link href="/features" className="btn-ghost mt-6">All features <ArrowRight size={15} /></Link>
        </div>
        <div className="bg-hero rounded-3xl p-5 sm:p-8">
          <div className="rounded-2xl bg-white p-4 shadow-2xl">
            <div className="mx-auto max-w-xs"><Picture /></div>
            <p className="mt-3 text-xs font-semibold text-slate-400">{active.name} · sample preview</p>
            <ul className="mt-2 divide-y divide-slate-100">
              {active.preview.map(({ label, status }, i) => (
                <motion.li key={label} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="flex items-center justify-between gap-3 py-3 text-sm">
                  {label} <Badge>{status}</Badge>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function LatestPosts({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <Heading title="From the blog" text="Weekly articles on HR, attendance and payroll." />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {posts.map((p, i) => (
          <motion.article key={p.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Link href={`/blog/${p.slug}`} className="card card-hover group block h-full overflow-hidden">
              {p.coverUrl
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={p.coverUrl} alt="" className="h-40 w-full object-cover" />
                : <CategoryArt category={p.category} className="h-40" />}
              <div className="p-5">
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-brand">{p.category}</span>
                <span className="ml-2 text-xs text-slate-400">{formatDate(p.publishAt)}</span>
                <h3 className="mt-3 font-bold text-brand">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{p.excerpt}</p>
                <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-brand-500">Read more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Faq({ faqs }: { faqs: Content["faqs"] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(faqs[0]?.question ?? null);
  const found = faqs.filter(({ question: q, answer: a }) => `${q} ${a}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <Heading title="Frequently asked questions" text="Search or tap a question." />
      <label className="relative mt-8 block">
        <Search size={16} className="absolute left-3 top-3.5 text-slate-400" />
        <input className="field !py-3 !pl-9" placeholder="Search questions" aria-label="Search questions" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <ul className="mt-4 space-y-3">
        {found.map(({ question: q, answer: a }) => (
          <li key={q} className="card overflow-hidden">
            <button className="flex w-full items-center justify-between gap-3 p-4 text-left font-semibold" aria-expanded={open === q} onClick={() => setOpen(open === q ? null : q)}>
              {q} <motion.span animate={{ rotate: open === q ? 45 : 0 }} className="text-brand-500"><Plus size={18} /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === q && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                  <p className="px-4 pb-4 text-sm text-slate-600">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      {found.length === 0 && <p className="mt-6 text-center text-sm text-slate-500">No matching question. <Link href="/contact" className="text-brand-500 underline">Ask us</Link>.</p>}
    </section>
  );
}
