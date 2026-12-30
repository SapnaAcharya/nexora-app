// // "use client";

// // import { useState, type FormEvent } from "react";
// // import { Send } from "lucide-react";

// // // Set this in .env.local, e.g. NEXT_PUBLIC_CONTACT_API_URL=https://your-api.com/api/contact
// // const API_URL = process.env.NEXT_PUBLIC_CONTACT_API_URL;

// // const inputClass =
// //   "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

// // type Status = "idle" | "sending" | "sent" | "error";

// // export default function ContactForm() {
// //   const [status, setStatus] = useState<Status>("idle");

// //   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
// //     e.preventDefault();
// //     const form = e.currentTarget;
// //     const data = Object.fromEntries(new FormData(form));
// //     setStatus("sending");

// //     try {
// //       if (!API_URL) throw new Error("NEXT_PUBLIC_CONTACT_API_URL is not set");
// //       const res = await fetch(API_URL, {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(data),
// //       });
// //       if (!res.ok) throw new Error(`Request failed: ${res.status}`);
// //       form.reset();
// //       setStatus("sent");
// //     } catch (err) {
// //       console.error(err);
// //       setStatus("error");
// //     }
// //   }

// //   return (
// //     <section className="px-5 pb-14">
// //       <div className="mx-auto max-w-5xl">
// //         <h2 className="text-2xl font-bold text-navy">Send us a message</h2>
// //         <p className="mt-2 text-slate-600">
// //           Fill in the form and our team will get back to you.
// //         </p>

// //         <form
// //           onSubmit={handleSubmit}
// //           className="mt-6 grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2"
// //         >
// //           <label className="font-semibold text-navy">
// //             Full name
// //             <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
// //           </label>

// //           <label className="font-semibold text-navy">
// //             Phone number
// //             <input name="phone" type="tel" required maxLength={20} autoComplete="tel" className={inputClass} />
// //           </label>

// //           <label className="font-semibold text-navy">
// //             Email
// //             <input name="email" type="email" required maxLength={150} autoComplete="email" className={inputClass} />
// //           </label>

// //           <label className="font-semibold text-navy">
// //             Subject
// //             <select name="subject" required defaultValue="" className={inputClass}>
// //               <option value="" disabled>Select a subject</option>
// //               <option>Request a demo</option>
// //               <option>New Registration</option>
// //               <option>Support</option>
// //               <option>Renew / Billing</option>
// //               <option>Other</option>
// //             </select>
// //           </label>

// //           <label className="font-semibold text-navy md:col-span-2">
// //             Message
// //             <textarea name="message" required rows={5} maxLength={2000} className={inputClass} />
// //           </label>

// //           <div className="md:col-span-2">
// //             <button
// //               type="submit"
// //               disabled={status === "sending"}
// //               className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60"
// //             >
// //               <Send size={18} aria-hidden />
// //               {status === "sending" ? "Sending…" : "Send message"}
// //             </button>

// //             <p role="status" className="mt-3">
// //               {status === "sent" && (
// //                 <span className="text-green-700">Your message has been sent.</span>
// //               )}
// //               {status === "error" && (
// //                 <span className="text-red-600">
// //                   Your message could not be sent. Please try again or call 9802265910.
// //                 </span>
// //               )}
// //             </p>
// //           </div>
// //         </form>
// //       </div>
// //     </section>
// //   );
// // }

// "use client";

// import { useState, type FormEvent, type ReactNode } from "react";
// import { AnimatePresence, motion, MotionConfig } from "motion/react";
// import {
//   CircleAlert, LoaderCircle, Mail, MessageCircle, Phone, Send, Tag, User, type LucideIcon,
// } from "lucide-react";

// // Set this in .env.local, e.g. NEXT_PUBLIC_CONTACT_API_URL=https://your-api.com/api/contact
// const API_URL = process.env.NEXT_PUBLIC_CONTACT_API_URL;
// const MAX_MESSAGE = 2000;

// const inputClass =
//   "w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

// type Status = "idle" | "sending" | "sent" | "error";

// const formMotion = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } } };
// const row = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

// // A labelled field with an icon that lights up while the field is active
// function Field({ label, icon: Icon, children }: { label: string; icon: LucideIcon; children: ReactNode }) {
//   return (
//     <motion.label variants={row} className="group font-semibold text-navy">
//       {label}
//       <span className="relative mt-2 block">
//         <Icon size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:scale-125 group-focus-within:text-brand-500" />
//         {children}
//       </span>
//     </motion.label>
//   );
// }

// function SidePanel() {
//   return (
//     <motion.aside
//       initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
//       className="relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white"
//     >
//       <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/30 blur-3xl" />
//       <p className="relative text-xl font-bold">We’re ready when you are</p>

//       <div aria-hidden className="relative my-6 h-36">
//         <motion.div className="absolute left-2 top-2 rounded-2xl rounded-bl-none bg-white/15 p-3"
//           animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
//           <MessageCircle size={28} />
//         </motion.div>
//         <motion.div className="absolute bottom-2 right-4 rounded-2xl rounded-br-none bg-white/15 p-3"
//           animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
//           <Mail size={28} />
//         </motion.div>
//         <motion.div className="absolute left-[42%] top-[35%] text-amber-300"
//           animate={{ x: [-20, 20, -20], y: [10, -14, 10], rotate: [-6, 6, -6] }}
//           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
//           <Send size={44} />
//         </motion.div>
//       </div>

//       <a href="tel:9802265910" className="relative flex items-center gap-2 font-semibold hover:underline">
//         <Phone size={18} aria-hidden /> 9802265910
//       </a>
//     </motion.aside>
//   );
// }

// export default function ContactForm() {
//   const [status, setStatus] = useState<Status>("idle");
//   const [length, setLength] = useState(0);

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const data = Object.fromEntries(new FormData(form));
//     setStatus("sending");

//     try {
//       if (!API_URL) throw new Error("NEXT_PUBLIC_CONTACT_API_URL is not set");
//       const res = await fetch(API_URL, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!res.ok) throw new Error(`Request failed: ${res.status}`);
//       form.reset();
//       setLength(0);
//       setStatus("sent");
//     } catch (err) {
//       console.error(err);
//       setStatus("error");
//     }
//   }

//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="px-5 pb-14">
//         <div className="mx-auto max-w-5xl">
//           <h2 className="text-2xl font-bold text-navy">Send us a message</h2>
//           <p className="mt-2 text-slate-600">Fill in the form and our team will get back to you.</p>

//           <div className="mt-6 grid gap-5 lg:grid-cols-[280px_1fr]">
//             <SidePanel />

//             <motion.form
//               onSubmit={handleSubmit}
//               variants={formMotion} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
//               className="relative grid gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2"
//             >
//               <Field label="Full name" icon={User}>
//                 <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
//               </Field>
//               <Field label="Phone number" icon={Phone}>
//                 <input name="phone" type="tel" required maxLength={20} autoComplete="tel" className={inputClass} />
//               </Field>
//               <Field label="Email" icon={Mail}>
//                 <input name="email" type="email" required maxLength={150} autoComplete="email" className={inputClass} />
//               </Field>
//               <Field label="Subject" icon={Tag}>
//                 <select name="subject" required defaultValue="" className={inputClass}>
//                   <option value="" disabled>Select a subject</option>
//                   <option>Request a demo</option>
//                   <option>New Registration</option>
//                   <option>Support</option>
//                   <option>Renew / Billing</option>
//                   <option>Other</option>
//                 </select>
//               </Field>

//               <motion.div variants={row} className="md:col-span-2">
//                 <label className="font-semibold text-navy">
//                   Message
//                   <textarea name="message" required rows={5} maxLength={MAX_MESSAGE}
//                     onChange={(e) => setLength(e.target.value.length)}
//                     className={`${inputClass} mt-2 !pl-4`} />
//                 </label>
//                 <div aria-hidden className="h-1 overflow-hidden rounded-full bg-slate-100">
//                   <motion.div className="h-full origin-left bg-brand-500" initial={false} animate={{ scaleX: length / MAX_MESSAGE }} />
//                 </div>
//                 <p className="mt-1 text-right text-xs text-slate-500">{length} / {MAX_MESSAGE}</p>
//               </motion.div>

//               <motion.div variants={row} className="md:col-span-2">
//                 <button type="submit" disabled={status === "sending"}
//                   className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60">
//                   {status === "sending" ? (
//                     <LoaderCircle size={18} aria-hidden className="animate-spin" />
//                   ) : (
//                     <Send size={18} aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//                   )}
//                   {status === "sending" ? "Sending…" : "Send message"}
//                 </button>

//                 <div role="status" className="mt-3">
//                   {status === "sent" && (
//                     <p className="flex items-center gap-2 text-green-700">
//                       <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
//                         <circle cx="12" cy="12" r="10" />
//                         <motion.path d="M7 12.5l3.5 3.5L17 9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} />
//                       </svg>
//                       Your message has been sent.
//                     </p>
//                   )}
//                   {status === "error" && (
//                     <motion.p animate={{ x: [0, -8, 8, -5, 5, 0] }} transition={{ duration: 0.5 }} className="flex items-center gap-2 text-red-600">
//                       <CircleAlert size={20} aria-hidden className="shrink-0" />
//                       Your message could not be sent. Please try again or call 9802265910.
//                     </motion.p>
//                   )}
//                 </div>
//               </motion.div>

//               {/* Paper plane flies across the card after a successful send */}
//               <AnimatePresence>
//                 {status === "sent" && (
//                   <motion.div aria-hidden className="pointer-events-none absolute bottom-8 left-0 text-brand-500"
//                     initial={{ left: "5%", bottom: "8%", opacity: 1 }}
//                     animate={{ left: "105%", bottom: "70%", opacity: 0 }}
//                     transition={{ duration: 1.4, ease: "easeIn" }}>
//                     <Send size={40} />
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.form>
//           </div>
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }

"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  CircleAlert, LoaderCircle, Mail, MessageCircle, Phone, Send, Tag, User, type LucideIcon,
} from "lucide-react";

// Set this in .env.local, e.g. NEXT_PUBLIC_CONTACT_API_URL=https://your-api.com/api/contact
const API_URL = process.env.NEXT_PUBLIC_CONTACT_API_URL;
const MAX_MESSAGE = 2000;

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

type Status = "idle" | "sending" | "sent" | "error";

const formMotion = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } } };
const row = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

// A labelled field with an icon that lights up while the field is active
function Field({ label, icon: Icon, children }: { label: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <motion.label variants={row} className="group font-semibold text-navy">
      {label}
      <span className="relative mt-2 block">
        <Icon size={18} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:scale-125 group-focus-within:text-brand-500" />
        {children}
      </span>
    </motion.label>
  );
}

function SidePanel() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      className="relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white"
    >
      <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/30 blur-3xl" />
      <p className="relative text-xl font-bold">We’re ready when you are</p>

      <div aria-hidden className="relative my-6 h-36">
        <motion.div className="absolute left-2 top-2 rounded-2xl rounded-bl-none bg-white/15 p-3"
          animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          <MessageCircle size={28} />
        </motion.div>
        <motion.div className="absolute bottom-2 right-4 rounded-2xl rounded-br-none bg-white/15 p-3"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          <Mail size={28} />
        </motion.div>
        <motion.div className="absolute left-[42%] top-[35%] text-amber-300"
          animate={{ x: [-20, 20, -20], y: [10, -14, 10], rotate: [-6, 6, -6] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <Send size={44} />
        </motion.div>
      </div>

      <a href="tel:9802265910" className="relative flex items-center gap-2 font-semibold hover:underline">
        <Phone size={18} aria-hidden /> 9802265910
      </a>
    </motion.aside>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [length, setLength] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      if (!API_URL) throw new Error("NEXT_PUBLIC_CONTACT_API_URL is not set");
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      form.reset();
      setLength(0);
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="px-5 pb-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-navy">Send us a message</h2>
          <p className="mt-2 text-slate-600">Fill in the form and our team will get back to you.</p>

          <div className="mt-6 grid gap-5 lg:grid-cols-[280px_1fr]">
            <SidePanel />

            <motion.form
              onSubmit={handleSubmit}
              variants={formMotion} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
              className="relative grid gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2"
            >
              <Field label="Full name" icon={User}>
                <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
              </Field>
              <Field label="Phone number" icon={Phone}>
                <input name="phone" type="tel" required maxLength={20} autoComplete="tel" className={inputClass} />
              </Field>
              <Field label="Email" icon={Mail}>
                <input name="email" type="email" required maxLength={150} autoComplete="email" className={inputClass} />
              </Field>
              <Field label="Subject" icon={Tag}>
                <select name="subject" required defaultValue="" className={inputClass}>
                  <option value="" disabled>Select a subject</option>
                  <option>Request a demo</option>
                  <option>New Registration</option>
                  <option>Support</option>
                  <option>Renew / Billing</option>
                  <option>Other</option>
                </select>
              </Field>

              <motion.div variants={row} className="md:col-span-2">
                <label className="font-semibold text-navy">
                  Message
                  <textarea name="message" required rows={5} maxLength={MAX_MESSAGE}
                    onChange={(e) => setLength(e.target.value.length)}
                    className={`${inputClass} mt-2 !pl-4`} />
                </label>
                <div aria-hidden className="h-1 overflow-hidden rounded-full bg-slate-100">
                  <motion.div className="h-full origin-left bg-brand-500" initial={false} animate={{ scaleX: length / MAX_MESSAGE }} />
                </div>
                <p className="mt-1 text-right text-xs text-slate-500">{length} / {MAX_MESSAGE}</p>
              </motion.div>

              <motion.div variants={row} className="md:col-span-2">
                <button type="submit" disabled={status === "sending"}
                  className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60">
                  {status === "sending" ? (
                    <LoaderCircle size={18} aria-hidden className="animate-spin" />
                  ) : (
                    <Send size={18} aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  )}
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>

                <div role="status" className="mt-3">
                  {status === "sent" && (
                    <p className="flex items-center gap-2 text-green-700">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                        <circle cx="12" cy="12" r="10" />
                        <motion.path d="M7 12.5l3.5 3.5L17 9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} />
                      </svg>
                      Your message has been sent.
                    </p>
                  )}
                  {status === "error" && (
                    <motion.p animate={{ x: [0, -8, 8, -5, 5, 0] }} transition={{ duration: 0.5 }} className="flex items-center gap-2 text-red-600">
                      <CircleAlert size={20} aria-hidden className="shrink-0" />
                      Your message could not be sent. Please try again or call 9802265910.
                    </motion.p>
                  )}
                </div>
              </motion.div>

              {/* Paper plane flies across the card after a successful send */}
              <AnimatePresence>
                {status === "sent" && (
                  <motion.div aria-hidden className="pointer-events-none absolute bottom-8 left-0 text-brand-500"
                    initial={{ left: "5%", bottom: "8%", opacity: 1 }}
                    animate={{ left: "105%", bottom: "70%", opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeIn" }}>
                    <Send size={40} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}