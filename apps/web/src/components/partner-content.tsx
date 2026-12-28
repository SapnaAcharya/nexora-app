"use client";
import { MotionConfig, motion } from "motion/react";
import { ArrowRight, Check, Handshake, MessagesSquare, Phone, Presentation, Rocket, Send } from "lucide-react";
import { PartnerScene } from "@/components/partner-scene";
import { PartnerForm } from "@/components/partner-form";
import { Buildings, ConnectArt, SupportArt } from "@/components/public/art";

const PHONE = "9802265909";

const audiences = [
  { art: Buildings, title: "Resellers", text: "You already sell software or office equipment to businesses." },
  { art: ConnectArt, title: "IT companies", text: "You set up networks, devices or systems for your clients." },
  { art: SupportArt, title: "Consultants", text: "You advise organisations on HR, payroll or operations." },
];
const steps = [
  { icon: Send, title: "Get in touch", text: "Call us and tell us about your business." },
  { icon: MessagesSquare, title: "Discuss", text: "We agree how we would work together." },
  { icon: Presentation, title: "Learn the product", text: "Your team gets to know Nexora HRMS." },
  { icon: Rocket, title: "Start", text: "You introduce Nexora to your customers." },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.5 },
});

export function PartnerContent() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-hero relative overflow-hidden px-5 py-12 text-white">
        <div className="blob left-1/4 top-0 h-60 w-60 bg-sky-400/30" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <motion.div {...reveal()} className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">Become a Nexora Partner</h1>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-blue-100 lg:mx-0">Work with us to bring HR, attendance and payroll software to more organisations.</p>
            <ul className="mt-6 inline-block space-y-3 text-left">
              {["For resellers, IT companies and consultants", "Attendance, leave and payroll in one product", "Works with ZKTeco and Hikvision terminals"].map((point, i) => (
                <motion.li key={point} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.18 }} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-brand"><Check size={14} strokeWidth={3} /></span>{point}
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a href="#apply" className="btn !bg-white !px-6 !py-3 !text-brand">Apply to partner <ArrowRight size={16} /></a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold hover:bg-white/10"><Phone size={16} /> Call {PHONE}</a>
            </div>
          </motion.div>
          <motion.div {...reveal(0.2)}><PartnerScene /></motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-center text-3xl font-bold text-brand">Who can partner with us</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {audiences.map((a, i) => (
            <motion.li key={a.title} {...reveal(i * 0.12)} whileHover={{ y: -8 }} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm hover:shadow-xl">
              <div className="mx-auto max-w-48" aria-hidden="true"><a.art /></div>
              <h3 className="mt-3 text-lg font-bold text-brand">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{a.text}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-center text-3xl font-bold text-brand">How it works</h2>
        <div className="relative mt-10">
          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="absolute left-[12%] right-[12%] top-8 hidden h-1 origin-left rounded bg-blue-200 md:block" />
          <ol className="relative grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <motion.li key={s.title} {...reveal(i * 0.3)} className="text-center">
                <motion.span whileHover={{ scale: 1.12, rotate: 6 }} className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand text-white shadow-lg"><s.icon size={26} /></motion.span>
                <h3 className="mt-4 font-bold text-brand">{i + 1}. {s.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12">
        <h2 id="apply-title" className="text-center text-3xl font-bold text-brand">Apply to partner</h2>
        <PartnerForm phone={PHONE} />
      </section>

      <section className="px-5 pb-14">
        <motion.div {...reveal()} className="mx-auto max-w-4xl rounded-3xl bg-brand px-6 py-10 text-center text-white">
          <Handshake size={40} className="mx-auto" />
          <h2 className="mt-3 text-2xl font-bold">Ready to talk?</h2>
          <p className="mt-2 text-blue-200">Call us to discuss a partnership.</p>
          <a href={`tel:${PHONE}`} className="btn mt-5 !bg-white !text-brand"><Phone size={16} /> {PHONE}</a>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
