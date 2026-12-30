// "use client";
// import Link from "next/link";
// import { forwardRef, useState, type MouseEvent } from "react";
// import {
//   AnimatePresence, motion, MotionConfig, useMotionTemplate, useMotionValue, useScroll, useSpring,
// } from "motion/react";
// import {
//   ArrowRight, CalendarCheck, Clock, FileText, LayoutGrid, Monitor, Plane, Search, UserPlus, Wallet, X,
// } from "lucide-react";
// import { CategoryArt } from "@/components/public/blog-art";
// import { formatDate, type PostSummary } from "@/lib/types";

// const ICONS: Record<string, typeof FileText> = {
//   Attendance: CalendarCheck, "HR Software": Monitor, Leave: Plane,
//   Onboarding: UserPlus, Payroll: Wallet, Shifts: Clock,
// };

// export function Cover({ url, category, className = "" }: { url: string | null; category: string; className?: string }) {
//   return url ? (
//     // eslint-disable-next-line @next/next/no-img-element
//     <img src={url} alt="" className={`object-cover ${className}`} />
//   ) : (
//     <CategoryArt category={category} className={className} />
//   );
// }

// type CardProps = { post: PostSummary; featured: boolean; index: number };

// const Card = forwardRef<HTMLElement, CardProps>(function Card({ post, featured, index }, ref) {
//   const Icon = ICONS[post.category] ?? FileText;

//   // Mouse-following light and a gentle 3D tilt
//   const x = useMotionValue(0);
//   const y = useMotionValue(0);
//   const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
//   const rotateY = useSpring(0, { stiffness: 200, damping: 20 });
//   const light = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgb(37 99 235 / 0.14), transparent 70%)`;
//   const follow = (e: MouseEvent<HTMLElement>) => {
//     const box = e.currentTarget.getBoundingClientRect();
//     x.set(e.clientX - box.left);
//     y.set(e.clientY - box.top);
//     const tilt = featured ? 3 : 7;
//     rotateX.set((0.5 - (e.clientY - box.top) / box.height) * tilt);
//     rotateY.set(((e.clientX - box.left) / box.width - 0.5) * tilt);
//   };
//   const reset = () => {
//     rotateX.set(0);
//     rotateY.set(0);
//   };

//   return (
//     <motion.article ref={ref} layout onMouseMove={follow} onMouseLeave={reset}
//       style={{ rotateX, rotateY, transformPerspective: 900 }}
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0, transition: { delay: (index % 3) * 0.1 } }}
//       viewport={{ once: true, amount: 0.2 }}
//       exit={{ opacity: 0, scale: 0.9 }}
//       whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }}
//       className={`group relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-xl ${featured ? "sm:col-span-2 lg:col-span-3" : ""}`}>
//       <motion.div aria-hidden style={{ background: light }}
//         className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity group-hover:opacity-100" />
//       <Link href={`/blog/${post.slug}`} className={featured ? "grid lg:grid-cols-2" : "block"}>
//         <div className="relative overflow-hidden">
//           <Cover url={post.coverUrl} category={post.category} className={`w-full transition-transform duration-500 group-hover:scale-110 ${featured ? "h-64 lg:h-80" : "h-44"}`} />
//           <motion.span aria-hidden animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
//             className="absolute right-4 top-4 rounded-xl bg-white p-2.5 text-brand shadow-lg">
//             <Icon size={20} />
//           </motion.span>
//         </div>
//         <div className={featured ? "self-center p-8" : "p-5"}>
//           <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
//             <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-brand">{post.category}</span>
//             {formatDate(post.publishAt)}
//           </p>
//           <h2 className={`mt-3 font-bold text-brand ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>{post.title}</h2>
//           <p className="mt-2 line-clamp-3 text-sm text-slate-500">{post.excerpt}</p>
//           <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
//             Read article
//             <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
//           </span>
//         </div>
//       </Link>
//     </motion.article>
//   );
// });

// export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("");
//   const term = search.trim().toLowerCase();
//   const categories = [...new Set(posts.map((p) => p.category))].sort();
//   const items = posts.filter(
//     (p) => (!category || p.category === category) && `${p.title} ${p.excerpt}`.toLowerCase().includes(term),
//   );
//   const filtered = term || category;
//   const { scrollYProgress } = useScroll();
//   const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

//   return (
//     <MotionConfig reducedMotion="user">
//       <motion.div aria-hidden style={{ scaleX: progress }}
//         className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-amber-400" />
//       <div className="mx-auto max-w-6xl px-5 py-10">
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex flex-wrap gap-2">
//             {["", ...categories].map((c) => {
//               const Icon = c ? ICONS[c] ?? FileText : LayoutGrid;
//               return (
//                 <motion.button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
//                   whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }}
//                   className={`relative rounded-full px-4 py-1.5 text-sm font-medium ${category === c ? "text-white" : "bg-white text-slate-600 hover:text-brand"}`}>
//                   {category === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-brand" />}
//                   <span className="relative flex items-center gap-1.5">
//                     <Icon size={15} aria-hidden />
//                     {c || "All"}
//                   </span>
//                 </motion.button>
//               );
//             })}
//           </div>
//           <label className="relative sm:w-72">
//             <Search size={16} className="absolute left-3 top-3 text-slate-400" />
//             <input className="field !pl-9 !pr-9" placeholder="Search articles" aria-label="Search articles" value={search} onChange={(e) => setSearch(e.target.value)} />
//             {search && (
//               <button type="button" aria-label="Clear search" onClick={() => setSearch("")} className="absolute right-3 top-3 text-slate-400 hover:text-brand">
//                 <X size={16} />
//               </button>
//             )}
//           </label>
//         </div>

//         <p aria-live="polite" className="mt-4 text-sm text-slate-500">
//           {items.length} {items.length === 1 ? "article" : "articles"}
//         </p>

//         {items.length === 0 && (
//           <div className="mt-10 text-center">
//             <motion.div aria-hidden animate={{ x: [-30, 30, -30], rotate: [-12, 12, -12] }} transition={{ duration: 3, repeat: Infinity }}
//               className="mx-auto w-fit rounded-full bg-blue-50 p-6 text-brand">
//               <Search size={48} />
//             </motion.div>
//             <p className="mt-4 text-slate-500">{filtered ? "No articles match your search." : "The first article is coming soon."}</p>
//           </div>
//         )}

//         <motion.div layout className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           <AnimatePresence mode="popLayout">
//             {items.map((p, i) => <Card key={p.id} post={p} index={i} featured={i === 0 && !filtered} />)}
//           </AnimatePresence>
//         </motion.div>
//       </div>
//     </MotionConfig>
//   );
// }

"use client";
import Link from "next/link";
import { forwardRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence, motion, MotionConfig, useMotionTemplate, useMotionValue, useScroll, useSpring,
} from "motion/react";
import {
  ArrowRight, CalendarCheck, Clock, FileText, LayoutGrid, Monitor, Plane, Search, UserPlus, Wallet, X,
} from "lucide-react";
import { CategoryArt } from "@/components/public/blog-art";
import { formatDate, type PostSummary } from "@/lib/types";

const ICONS: Record<string, typeof FileText> = {
  Attendance: CalendarCheck, "HR Software": Monitor, Leave: Plane,
  Onboarding: UserPlus, Payroll: Wallet, Shifts: Clock,
};

export function Cover({ url, category, className = "" }: { url: string | null; category: string; className?: string }) {
  return url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" className={`object-cover ${className}`} />
  ) : (
    <CategoryArt category={category} className={className} />
  );
}

type CardProps = { post: PostSummary; featured: boolean; index: number };

const Card = forwardRef<HTMLElement, CardProps>(function Card({ post, featured, index }, ref) {
  const Icon = ICONS[post.category] ?? FileText;

  // Mouse-following light and a gentle 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });
  const light = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgb(37 99 235 / 0.14), transparent 70%)`;
  const follow = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - box.left);
    y.set(e.clientY - box.top);
    const tilt = featured ? 3 : 7;
    rotateX.set((0.5 - (e.clientY - box.top) / box.height) * tilt);
    rotateY.set(((e.clientX - box.left) / box.width - 0.5) * tilt);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article ref={ref} layout onMouseMove={follow} onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0, transition: { delay: (index % 3) * 0.1 } }}
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }}
      className={`group relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-xl ${featured ? "sm:col-span-2 lg:col-span-3" : ""}`}>
      <motion.div aria-hidden style={{ background: light }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity group-hover:opacity-100" />
      <Link href={`/blog/${post.slug}`} className={featured ? "grid lg:grid-cols-2" : "block"}>
        <div className="relative overflow-hidden">
          <Cover url={post.coverUrl} category={post.category} className={`w-full transition-transform duration-500 group-hover:scale-110 ${featured ? "h-64 lg:h-80" : "h-44"}`} />
          <motion.span aria-hidden animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
            className="absolute right-4 top-4 rounded-xl bg-white p-2.5 text-brand shadow-lg">
            <Icon size={20} />
          </motion.span>
        </div>
        <div className={featured ? "self-center p-8" : "p-5"}>
          <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-brand">{post.category}</span>
            {formatDate(post.publishAt)}
          </p>
          <h2 className={`mt-3 font-bold text-brand ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>{post.title}</h2>
          <p className="mt-2 line-clamp-3 text-sm text-slate-500">{post.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
            Read article
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
});

function BlogHero({ latest }: { latest: PostSummary[] }) {
  return (
    <header className="border-b border-slate-200 bg-white px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-extrabold text-brand sm:text-4xl">Nexora Blog</h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Practical advice on attendance, leave, payroll and the everyday work of managing a team.
        </p>

        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {latest.map((post, i) => (
            <motion.li key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="overflow-hidden rounded-xl">
                  <Cover url={post.coverUrl} category={post.category}
                    className="h-44 w-full transition-transform duration-500 group-hover:scale-105" />
                </div>
                <p className="mt-3 text-xs text-slate-500">{post.category}, {formatDate(post.publishAt)}</p>
                <h2 className="mt-1 font-bold text-brand group-hover:underline">{post.title}</h2>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const term = search.trim().toLowerCase();
  const categories = [...new Set(posts.map((p) => p.category))].sort();
  const items = posts.filter(
    (p) => (!category || p.category === category) && `${p.title} ${p.excerpt}`.toLowerCase().includes(term),
  );
  const filtered = term || category;
  // The three newest posts sit in the heading, so the grid leaves them out until you filter
  const latest = [...posts]
    .sort((a, b) => new Date(b.publishAt ?? 0).getTime() - new Date(a.publishAt ?? 0).getTime())
    .slice(0, 3);
  const shown = filtered ? items : items.filter((p) => !latest.includes(p));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div aria-hidden style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-amber-400" />
      <BlogHero latest={latest} />
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["", ...categories].map((c) => {
              const Icon = c ? ICONS[c] ?? FileText : LayoutGrid;
              return (
                <motion.button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
                  whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium ${category === c ? "text-white" : "bg-white text-slate-600 hover:text-brand"}`}>
                  {category === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-brand" />}
                  <span className="relative flex items-center gap-1.5">
                    <Icon size={15} aria-hidden />
                    {c || "All"}
                  </span>
                </motion.button>
              );
            })}
          </div>
          <label className="relative sm:w-72">
            <Search size={16} className="absolute left-3 top-3 text-slate-400" />
            <input className="field !pl-9 !pr-9" placeholder="Search articles" aria-label="Search articles" value={search} onChange={(e) => setSearch(e.target.value)} />
            {search && (
              <button type="button" aria-label="Clear search" onClick={() => setSearch("")} className="absolute right-3 top-3 text-slate-400 hover:text-brand">
                <X size={16} />
              </button>
            )}
          </label>
        </div>

        <p aria-live="polite" className={`mt-4 text-sm text-slate-500 ${shown.length ? "" : "sr-only"}`}>
          {shown.length} {filtered ? "matching" : "more"} {shown.length === 1 ? "article" : "articles"}
        </p>

        {items.length === 0 && (
          <div className="mt-10 text-center">
            <motion.div aria-hidden animate={{ x: [-30, 30, -30], rotate: [-12, 12, -12] }} transition={{ duration: 3, repeat: Infinity }}
              className="mx-auto w-fit rounded-full bg-blue-50 p-6 text-brand">
              <Search size={48} />
            </motion.div>
            <p className="mt-4 text-slate-500">{filtered ? "No articles match your search." : "The first article is coming soon."}</p>
          </div>
        )}

        <motion.div layout className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => <Card key={p.id} post={p} index={i} featured={false} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </MotionConfig>
  );
}