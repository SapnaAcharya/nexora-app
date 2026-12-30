// "use client";
// import { useState } from "react";
// import { motion } from "motion/react";
// import { ChevronDown, ClipboardList, Clock, CalendarDays, GraduationCap, Presentation, TrendingUp, Users, Wallet } from "lucide-react";
// import { Button } from "@/components/ds";

// // Plans and prices as on the live pricing table. Task and Sales Management availability was changed on request.
// const plans = [
//   { name: "Basic", price: null, label: "—", space: 5, app: "Basic", hosting: "SAAS", support: "Basic" },
//   { name: "Advance", price: 100, label: "Rs. 100/user", space: 10, app: "Yes", hosting: "SAAS", support: "Standard" },
//   { name: "Business", price: 150, label: "Rs. 150/user", space: 10, app: "Yes", hosting: "SAAS", support: "Standard" },
//   { name: "Business Pro", price: 200, label: "Rs. 200/user", space: 15, app: "Yes", hosting: "SAAS", support: "Standard" },
//   { name: "Enterprise", price: null, label: "Contact Admin", space: 25, app: "Yes", hosting: "SAAS / In House", support: "Premium" },
// ];
// const Y = true;
// const N = false;
// const modules = [
//   { name: "Attendance", icon: Clock, in: [Y, Y, Y, Y, Y] },
//   { name: "Leave Management", icon: CalendarDays, in: [Y, Y, Y, Y, Y] },
//   { name: "Task Management", icon: ClipboardList, in: [N, Y, Y, Y, Y] },
//   { name: "Payroll", icon: Wallet, in: [N, N, Y, Y, Y] },
//   { name: "Human Resource", icon: Users, in: [N, Y, N, Y, Y] },
//   { name: "Performance Appraisal", icon: Presentation, in: [N, N, N, N, Y] },
//   { name: "Training Management", icon: GraduationCap, in: [N, N, N, N, Y] },
//   { name: "Sales Management", icon: TrendingUp, in: [N, N, N, N, Y] },
// ];
// const rupees = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;

// export function PricingCards() {
//   const [users, setUsers] = useState(50);
//   // Cards start half open. Hovering opens one for a moment; clicking keeps it open.
//   const [hover, setHover] = useState<number | null>(null);
//   const [pinned, setPinned] = useState<number | null>(null);
//   const toggle = (i: number) => {
//     setPinned(pinned === i ? null : i);
//     if (pinned === i) setHover(null);
//   };

//   return (
//     <div className="mx-auto mt-10 max-w-6xl">
//       <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-5">
//         <label htmlFor="team-size" className="flex items-baseline justify-between font-semibold text-navy">
//           Team size <span className="font-display text-2xl font-extrabold tabular-nums">{users} users</span>
//         </label>
//         <input id="team-size" type="range" min={5} max={500} step={5} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="mt-3 w-full accent-blue-700" />
//       </div>

//       <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 items-start">
//         {plans.map((plan, i) => {
//           const open = hover === i || pinned === i;
//           return (
//             <motion.li key={plan.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
//               onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)} onPointerLeave={() => setHover(null)}
//               onClick={(e) => { if (!(e.target as HTMLElement).closest("a, button")) toggle(i); }}
//               className={`flex cursor-pointer flex-col rounded-2xl border bg-white p-4 transition ${open ? "-translate-y-1 border-brand-500 shadow-xl shadow-blue-900/10" : "border-slate-200"}`}>
//               <h3 className="font-display text-lg font-extrabold text-navy">{plan.name}</h3>
//               <p className="mt-1 text-sm font-semibold text-brand-500">{plan.label}</p>
//               <p className="mt-3 min-h-14 border-y border-slate-100 py-2">
//                 {plan.price ? (
//                   <>
//                     <motion.span key={users} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} className="block font-display text-xl font-extrabold tabular-nums text-slate-900">{rupees(plan.price * users)}</motion.span>
//                     <span className="text-[11px] text-slate-500">per month</span>
//                   </>
//                 ) : (
//                   <span className="block pt-2 text-sm text-slate-500">{i === 0 ? "No price listed" : "Ask for a quote"}</span>
//                 )}
//               </p>

//               <motion.div id={`plan-${i}`} initial={false} animate={{ height: open ? "auto" : 130 }} transition={{ duration: 0.3 }}
//                 className={`overflow-hidden ${open ? "" : "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]"}`}>
//                 <ul className="mt-3 space-y-1.5">
//                   {modules.map((m) => {
//                     const has = m.in[i];
//                     // Pointing at a card marks what it adds over the plan before it.
//                     const added = open && has && i > 0 && !m.in[i - 1];
//                     return (
//                       <li key={m.name} className={`flex items-center gap-2 rounded-lg px-1.5 py-1 text-xs transition ${added ? "bg-emerald-50 font-semibold text-emerald-800" : has ? "text-slate-700" : "text-slate-400"}`}>
//                         <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${added ? "bg-emerald-600 text-white" : has ? "bg-blue-100 text-brand" : "bg-slate-100 text-slate-300"}`}><m.icon size={13} /></span>
//                         <span className={has ? "" : "line-through"}>{m.name}</span>
//                         <span className="sr-only">{has ? "included" : "not included"}</span>
//                       </li>
//                     );
//                   })}
//                 </ul>

//                 <div className="pt-4">
//                   <p className="flex justify-between text-[11px] text-slate-500"><span>Space</span><b className="text-slate-700">{plan.space} GB{i === 4 ? "+" : ""}</b></p>
//                   <span className="mt-1 block h-1.5 rounded bg-slate-100"><motion.span className="block h-full rounded bg-brand-500" initial={{ width: 0 }} whileInView={{ width: `${(plan.space / 25) * 100}%` }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }} /></span>
//                   <dl className="mt-2 space-y-1 text-[11px] text-slate-500">
//                     {[["Employee App", plan.app === "Yes" ? "Included" : plan.app], ["Hosting", plan.hosting], ["Support", plan.support]].map(([name, value]) => (
//                       <div key={name} className="flex justify-between gap-2"><dt>{name}</dt><dd className="text-right font-semibold text-slate-700">{value}</dd></div>
//                     ))}
//                   </dl>
//                 </div>
//               </motion.div>

//               <div className="mt-auto">
//                 <button type="button" onClick={() => toggle(i)} aria-expanded={open} aria-controls={`plan-${i}`} className="mt-2 flex w-full items-center justify-center gap-1 text-xs font-semibold text-brand-500 hover:underline">
//                   {open ? "Show less" : "View full plan"} <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
//                 </button>
//               </div>
//             </motion.li>
//           );
//         })}
//       </ul>

//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ClipboardList, Clock, CalendarDays, GraduationCap, Presentation, TrendingUp, Users, Wallet } from "lucide-react";

// Plans and prices as on the live pricing table. Task and Sales Management availability was changed on request.
const plans = [
  { name: "Basic", price: null, label: "—", space: 5, app: "Basic", hosting: "SAAS", support: "Basic" },
  { name: "Advance", price: 100, label: "Rs. 100/user", space: 10, app: "Yes", hosting: "SAAS", support: "Standard" },
  { name: "Business", price: 150, label: "Rs. 150/user", space: 10, app: "Yes", hosting: "SAAS", support: "Standard" },
  { name: "Business Pro", price: 200, label: "Rs. 200/user", space: 15, app: "Yes", hosting: "SAAS", support: "Standard" },
  { name: "Enterprise", price: null, label: "Contact Admin", space: 25, app: "Yes", hosting: "SAAS / In House", support: "Premium" },
];
const Y = true;
const N = false;
const modules = [
  { name: "Attendance", icon: Clock, in: [Y, Y, Y, Y, Y] },
  { name: "Leave Management", icon: CalendarDays, in: [Y, Y, Y, Y, Y] },
  { name: "Task Management", icon: ClipboardList, in: [N, Y, Y, Y, Y] },
  { name: "Payroll", icon: Wallet, in: [N, N, Y, Y, Y] },
  { name: "Human Resource", icon: Users, in: [N, Y, N, Y, Y] },
  { name: "Performance Appraisal", icon: Presentation, in: [N, N, N, N, Y] },
  { name: "Training Management", icon: GraduationCap, in: [N, N, N, N, Y] },
  { name: "Sales Management", icon: TrendingUp, in: [N, N, N, N, Y] },
];
const rupees = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;

export function PricingCards() {
  const [users, setUsers] = useState(50);

  return (
    <div className="mx-auto mt-10 max-w-6xl">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <label htmlFor="team-size" className="flex items-baseline justify-between font-semibold text-navy">
          Team size <span className="font-display text-2xl font-extrabold tabular-nums">{users} users</span>
        </label>
        <input id="team-size" type="range" min={5} max={500} step={5} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="mt-3 w-full accent-blue-700" />
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map((plan, i) => (
          <motion.li key={plan.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="font-display text-lg font-extrabold text-navy">{plan.name}</h3>
            <p className="mt-1 text-sm font-semibold text-brand-500">{plan.label}</p>
            <p className="mt-3 min-h-14 border-y border-slate-100 py-2">
              {plan.price ? (
                <>
                  <motion.span key={users} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} className="block font-display text-xl font-extrabold tabular-nums text-slate-900">{rupees(plan.price * users)}</motion.span>
                  <span className="text-[11px] text-slate-500">per month</span>
                </>
              ) : (
                <span className="block pt-2 text-sm text-slate-500">{i === 0 ? "No price listed" : "Ask for a quote"}</span>
              )}
            </p>

            <ul className="mt-3 space-y-1.5">
              {modules.map((m) => {
                const has = m.in[i];
                return (
                  <li key={m.name} className={`flex items-center gap-2 px-1.5 py-1 text-xs ${has ? "text-slate-700" : "text-slate-400"}`}>
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${has ? "bg-blue-100 text-brand" : "bg-slate-100 text-slate-300"}`}><m.icon size={13} /></span>
                    <span className={has ? "" : "line-through"}>{m.name}</span>
                    <span className="sr-only">{has ? "included" : "not included"}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-4">
              <p className="flex justify-between text-[11px] text-slate-500"><span>Space</span><b className="text-slate-700">{plan.space} GB{i === 4 ? "+" : ""}</b></p>
              <span className="mt-1 block h-1.5 rounded bg-slate-100"><motion.span className="block h-full rounded bg-brand-500" initial={{ width: 0 }} whileInView={{ width: `${(plan.space / 25) * 100}%` }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }} /></span>
              <dl className="mt-2 space-y-1 text-[11px] text-slate-500">
                {[["Employee App", plan.app === "Yes" ? "Included" : plan.app], ["Hosting", plan.hosting], ["Support", plan.support]].map(([name, value]) => (
                  <div key={name} className="flex justify-between gap-2"><dt>{name}</dt><dd className="text-right font-semibold text-slate-700">{value}</dd></div>
                ))}
              </dl>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}