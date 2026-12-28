"use client";
import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { InlinePhone, Phone } from "@/components/privacy-phone";
import { ArrowRightLeft, BarChart3, BriefcaseBusiness, Building2, CalendarCheck, Clock, Cloud, FileCheck, KeyRound, Lock, Mail, MapPin, MessagesSquare, Printer, RefreshCw, Scale, Search, Share2, ShieldCheck, Smartphone, Target, User, UserPlus, Wrench } from "lucide-react";

// Wording is RiddhaSoft's Nexora HRMS mobile app privacy policy. Change it only when the policy changes.
const EMAIL = "graycoders@gmail.com";

const contents = [
  ["overview", "Overview"], ["why", "Why we collect your data"], ["which", "Which data are collected"], ["disclosure", "Disclosure of your data"],
  ["security", "Data security"], ["changes", "Changes to this policy"], ["contact", "Contact us"],
];
const reasons = [
  { icon: UserPlus, text: "Register and manage employee and administrator accounts." },
  { icon: Clock, text: 'Enable accurate attendance tracking and "clock-in/clock-out" features.' },
  { icon: CalendarCheck, text: "Process leave requests, payroll information, and performance evaluations." },
  { icon: MessagesSquare, text: "Facilitate internal communication between management and staff." },
  { icon: BarChart3, text: "Generate HR reports and analytics for organizational planning." },
  { icon: Wrench, text: "Support and troubleshoot app functionality for your specific organization." },
  { icon: Scale, text: "Comply with labor laws, regulatory requirements, and internal security policies." },
];
const data = [
  { icon: User, title: "Employee & User Information", text: "Full name, employee ID, official email address, mobile number, job title, and department details." },
  { icon: BriefcaseBusiness, title: "Attendance & Professional Data", text: "Work schedules, leave records, and, where applicable, clock-in/out timestamps." },
  { icon: Smartphone, title: "Device & Usage Data", text: "Device type, operating system version, app usage logs, and error reports to ensure technical stability." },
  { icon: MapPin, title: "Location Data", text: "With your permission, we collect precise or approximate location data specifically for geofenced attendance marking to verify work-site presence." },
];
const recipients = [
  { icon: Building2, title: "Your Employer/Organization", text: "Authorized administrators within your company have access to your data for HR management purposes." },
  { icon: Cloud, title: "Service Providers", text: "Third-party contractors who provide cloud hosting, database management, or technical support." },
  { icon: Scale, title: "Legal Authorities", text: "Law enforcement or regulatory bodies if required to comply with legal obligations or labor disputes." },
  { icon: ArrowRightLeft, title: "Business Transfers", text: "If Nexora undergoes a merger, acquisition, or asset sale, your data may be transferred to the successor entity." },
];
const safeguards = [{ icon: Lock, label: "Encryption" }, { icon: KeyRound, label: "Access controls" }, { icon: Search, label: "Regular reviews" }];

// Fades a block in on scroll, and keeps it visible when printed.
const reveal = (delay = 0) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 0.45 } });
const shown = "print:!transform-none print:!opacity-100";

function Block({ id, screen, icon: Icon, title, children }: { id: string; screen?: string; icon: typeof Lock; title: string; children: React.ReactNode }) {
  return (
    <section id={id} data-screen={screen} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <motion.div {...reveal()} className={`flex items-center gap-4 ${shown}`}>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-white"><Icon size={22} /></span>
        <h2 id={`${id}-title`} className="text-2xl font-bold text-brand">{title}</h2>
      </motion.div>
      <div className="mt-5">{children}</div>
      {screen && <InlinePhone screen={screen} />}
    </section>
  );
}

/** A shield with a lock, with record cards floating around it. */
function ShieldArt() {
  const float = (delay: number) => ({ animate: { y: [0, -9, 0] }, transition: { duration: 3.2, delay, repeat: Infinity, ease: "easeInOut" as const } });
  return (
    <svg viewBox="0 0 320 200" className="mx-auto w-full max-w-sm" role="img" aria-label="A shield protecting employee records.">
      {[0, 1.3].map((delay) => (
        <motion.circle key={delay} cx={160} cy={100} fill="none" stroke="#bfdbfe" strokeWidth={2} initial={{ r: 60, opacity: 0.8 }} animate={{ r: [60, 98], opacity: [0.8, 0] }} transition={{ duration: 2.6, delay, repeat: Infinity }} />
      ))}
      {[[14, 30, 0], [236, 18, 0.8], [30, 128, 1.6], [230, 120, 2.4]].map(([x, y, delay]) => (
        <motion.g key={`${x}-${y}`} {...float(delay)}>
          <rect x={x} y={y} width={72} height={48} rx={9} fill="#fff" />
          <circle cx={x + 17} cy={y + 17} r={8} fill="#60a5fa" />
          {[[30, 12, 32], [30, 21, 24], [9, 34, 54]].map(([dx, dy, width]) => <rect key={dy} x={x + dx} y={y + dy} width={width} height={5} rx={2.5} fill="#bfdbfe" />)}
        </motion.g>
      ))}
      <path d="M160 34 L212 54 V100 C212 134 190 156 160 170 C130 156 108 134 108 100 V54 Z" fill="#fff" />
      <path d="M160 46 L201 62 V100 C201 126 184 145 160 157 C136 145 119 126 119 100 V62 Z" fill="#1e3a8a" />
      <path d="M147 96 v-10 a13 13 0 0 1 26 0 v10" fill="none" stroke="#fde68a" strokeWidth={6} strokeLinecap="round" />
      <rect x={139} y={94} width={42} height={32} rx={7} fill="#fde68a" />
      <motion.path d="M150 110 l7 7 l13 -14" fill="none" stroke="#1e3a8a" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.5 }} />
    </svg>
  );
}

export function PrivacyPolicy() {
  const [active, setActive] = useState(contents[0][0]);

  const [screen, setScreen] = useState("overview");

  // The phone shows whatever is crossing the middle of the window.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setScreen((e.target as HTMLElement).dataset.screen!)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-screen]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  // Highlight the section being read in the contents list.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" },
    );
    contents.forEach(([id]) => seen.observe(document.getElementById(id)!));
    return () => seen.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-hero relative overflow-hidden px-5 py-12 text-center text-white">
        <div className="blob left-1/4 top-0 h-56 w-56 bg-sky-400/30" />
        <div className="relative">
          <ShieldArt />
          <h1 className="mt-4 text-4xl font-extrabold">Privacy Policy</h1>
          <p className="mt-3 text-blue-100">Nexora HRMS Mobile Application Privacy Policy</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[12rem_1fr_15rem]">
        <nav aria-label="Contents" className="card self-start p-3 lg:sticky lg:top-24 print:hidden">
          <ol className="space-y-1 text-sm">
            {contents.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`relative block rounded-lg px-3 py-2 ${active === id ? "font-semibold text-white" : "text-slate-600 hover:bg-blue-50"}`}>
                  {active === id && <motion.span layoutId="toc" className="absolute inset-0 rounded-lg bg-brand" />}
                  <span className="relative">{title}</span>
                </a>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => window.print()} className="btn-ghost mt-3 w-full"><Printer size={16} /> Print</button>
        </nav>

        <div className="min-w-0 space-y-12 lg:pb-32">
          <div id="overview" data-screen="overview" className="card scroll-mt-24 border-l-4 !border-l-brand p-6 text-sm leading-7 text-slate-700">
            We respect your privacy and are committed to protecting the personal and professional data you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Nexora HRMS mobile application—a comprehensive Human Resource Management System designed to streamline workplace operations, attendance tracking, and employee management. By using our app, you consent to the collection and use of your data as described herein.
          </div>

          <Block id="why" screen="why" icon={Target} title="Why we collect your data">
            <p className="text-sm leading-6 text-slate-600">We collect personal and employment data to facilitate HR operations and improve the workplace experience for both employers and employees. Without this information, we cannot:</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <motion.li key={r.text} {...reveal(i * 0.06)} whileHover={{ y: -4 }} className={`card flex items-start gap-3 p-4 hover:shadow-lg ${shown}`}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand"><r.icon size={19} /></span>
                  <span className="text-sm text-slate-700">{r.text}</span>
                </motion.li>
              ))}
            </ul>
          </Block>

          <Block id="which" icon={FileCheck} title="Which data are collected">
            <ul className="grid gap-4">
              {data.map((d, i) => (
                <motion.li key={d.title} data-screen={`data-${i}`} {...reveal(i * 0.1)} whileHover={{ y: -4 }} className={`card p-5 text-center hover:shadow-lg ${shown}`}>
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-brand"><d.icon size={26} /></span>
                  <h3 className="mt-3 font-bold text-brand">{i + 1}. {d.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{d.text}</p>
                  <InlinePhone screen={`data-${i}`} />
                </motion.li>
              ))}
            </ul>
          </Block>

          <Block id="disclosure" screen="disclosure" icon={Share2} title="Disclosure of your personal data">
            <p className="text-sm leading-6 text-slate-600">Your data is handled with strict confidentiality. However, it may be shared with:</p>
            {/* "Your data" at the top, with a line branching down to each recipient. */}
            <div className="mt-4 flex flex-col items-center" aria-hidden="true">
              <span className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white">Your data</span>
              <span className="relative h-8 w-1 bg-blue-200"><motion.span className="absolute -left-1 top-0 h-3 w-3 rounded-full bg-brand-500" animate={{ y: [0, 22] }} transition={{ duration: 1.2, repeat: Infinity }} /></span>
            </div>
            <ul className="grid gap-4 border-t-4 border-blue-200 pt-5 sm:grid-cols-2">
              {recipients.map((r, i) => (
                <motion.li key={r.title} {...reveal(i * 0.1)} className={`card p-5 ${shown}`}>
                  <span className="flex items-center gap-3 font-bold text-brand"><r.icon size={22} /> {r.title}</span>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{r.text}</p>
                </motion.li>
              ))}
            </ul>
          </Block>

          <Block id="security" screen="security" icon={ShieldCheck} title="Data Security">
            <ul className="grid grid-cols-3 gap-3">
              {safeguards.map((g, i) => (
                <motion.li key={g.label} {...reveal(i * 0.15)} className={`card p-4 text-center ${shown}`}>
                  <g.icon size={28} className="mx-auto text-brand" />
                  <span className="mt-2 block text-sm font-semibold text-slate-700">{g.label}</span>
                </motion.li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-slate-600">We implement robust technical and organizational security measures, including encryption and access controls, to protect your sensitive HR data against unauthorized access, loss, or misuse. Our security protocols are reviewed regularly to meet industry standards for HR data protection.</p>
          </Block>

          <Block id="changes" screen="changes" icon={RefreshCw} title="Changes to the Privacy Policy">
            <p className="text-sm leading-6 text-slate-600">We may update this Privacy Policy from time to time to reflect changes in our features or legal requirements. Significant updates will be notified via the app and marked with a new effective date.</p>
          </Block>

          <section id="contact" data-screen="contact" aria-labelledby="contact-title" className="scroll-mt-24 rounded-3xl bg-brand p-8 text-center text-white">
            <Mail size={36} className="mx-auto" />
            <h2 id="contact-title" className="mt-3 text-2xl font-bold">Contact us</h2>
            <p className="mt-2 text-sm text-blue-100">If you have questions regarding your data or our privacy practices, please contact our support team at {EMAIL}.</p>
            <a href={`mailto:${EMAIL}`} className="btn mt-5 !bg-white !text-brand print:hidden"><Mail size={16} /> Email support</a>
          </section>
        </div>

        <div className="hidden lg:block print:!hidden">
          <div className="sticky top-24"><Phone screen={screen} /></div>
        </div>
      </div>
    </MotionConfig>
  );
}
