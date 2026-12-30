import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Sparkles } from "lucide-react";
import { AboutHero } from "./about-hero";
import { SectionHeading } from "@/components/ds";
import { getContent } from "@/lib/content";
import { modules } from "@/lib/modules";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Nexora HRMS by RiddhaSoft and the workforce operations it brings together.",
};

const values = [
  { title: "People First", text: "We design with employees and HR teams in mind." },
  { title: "Simplicity", text: "Everyday HR tasks should be easy to learn and quick to finish." },
  { title: "Reliability", text: "Businesses should be able to trust their attendance and payroll records." },
  { title: "Continuous Improvement", text: "We keep refining Nexora as the way people work changes." },
];

const reasons = [
  { title: "One Record per Employee", text: "Information stays connected from hiring to training, in one platform." },
  { title: "Works with Your Attendance Devices", text: "Connects with ZKTeco and Hikvision devices and keeps attendance data in sync." },
  { title: "Payroll When You Need It", text: "Payroll is optional, so you can add it when your business is ready." },
];

// The six modules in the order an employee meets them.
const journey = [
  ["recruitment", "Join"],
  ["hr", "Settle in"],
  ["attendance", "Show up"],
  ["payroll", "Get paid"],
  ["appraisal", "Get reviewed"],
  ["training", "Grow"],
].map(([id, stage]) => ({ stage, ...modules.find((m) => m.id === id)! }));

// Text fades up as it scrolls into view. Unsupported browsers and reduced-motion users see plain text.
const textAnimation = `
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .text-reveal { animation: text-reveal linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }
  }
}
@keyframes text-reveal { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
`;

/** Marks the phrases chosen for a paragraph in Admin > Website. */
function highlight(text: string, phrases: string[]): React.ReactNode {
  const found = phrases.filter(Boolean).map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!found.length) return text;
  // With one capture group, split() puts the matches at the odd positions.
  return text.split(new RegExp(`(${found.join("|")})`, "i")).map((part, i) =>
    i % 2 ? <strong key={i} className="font-semibold text-navy">{part}</strong> : part,
  );
}

// The main page text and the phone numbers remain editable in Admin > Website.
export default async function About() {
  const { login, contacts } = await getContent();
  const [lead] = login.paragraphs;

  return (
    <>
      <style>{textAnimation}</style>

      <AboutHero title={login.title}>
        {lead && highlight(lead.text, lead.highlights)}
      </AboutHero>

      <section id="values" className="bg-slate-50 px-5 py-16 sm:py-20">
        <div className="text-reveal">
          <SectionHeading eyebrow="Our core values" title="The values that drive us" text="These values guide how we build Nexora and support the businesses that use it." />
        </div>
        <ul className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="card !border-t-4 !border-t-brand-500 p-6">
              <h3 className="font-display text-lg font-extrabold text-navy">{v.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="why" className="scroll-mt-16 bg-white px-5 py-16 sm:py-20">
        <div className="text-reveal">
          <SectionHeading eyebrow="Why choose Nexora" title="HR work, connected" text="What you get by running your HR operations on one platform." />
        </div>
        <ul className="mx-auto mt-12 grid max-w-6xl gap-x-10 gap-y-8 md:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="border-t-2 border-brand-500 pt-4">
              <h3 className="font-display text-lg font-extrabold text-navy">{r.title}</h3>
              <p className="mt-2 leading-7 text-slate-600">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="journey" className="scroll-mt-16 bg-slate-50 px-5 py-16 sm:py-20">
        <div className="text-reveal">
          <SectionHeading eyebrow="What Nexora covers" title="From first day onwards" text="Each stage of the employee journey has its own tools, all in the same platform." />
        </div>
        <ol className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((m, i) => (
            <li key={m.id} className="card p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white ${m.tone}`} aria-hidden>
                <m.icon size={22} />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-500">{i + 1}. {m.stage}</p>
              <h3 className="font-display mt-1 text-lg font-extrabold text-navy">{m.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {m.points.map((point) => (
                  <li key={point} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-slate-700">{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="card mx-auto mt-4 flex max-w-6xl flex-col gap-4 p-6 sm:flex-row sm:items-center">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-500 text-white" aria-hidden>
            <Sparkles size={22} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">Across every stage</p>
            <h3 className="font-display mt-1 text-lg font-extrabold text-navy">AI Assistant</h3>
            <p className="mt-2 leading-7 text-slate-600">Get help with everyday HR tasks, so your team can work more efficiently.</p>
          </div>
        </div>
      </section>

      <section id="talk" className="scroll-mt-16 bg-brand px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-reveal font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to get started with Nexora?</h2>
          <p className="text-reveal mt-4 text-lg leading-8 text-blue-100">Simplify your HR operations and manage your workforce more effectively.</p>
          <Link href="/contact" className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-bold text-navy hover:bg-blue-50">
            Request a Demo
          </Link>
        </div>

        <ul className="mx-auto mt-12 flex max-w-4xl flex-col justify-center gap-4 border-t border-white/20 pt-8 sm:flex-row sm:gap-12">
          {contacts.map((c) => (
            <li key={c.title}>
              <p className="text-sm text-blue-100">{c.title}</p>
              {c.phones.map((phone) => (
                <a key={phone} href={`tel:${phone}`} className="mt-1 flex items-center justify-center gap-2 font-bold hover:underline">
                  <Phone size={15} aria-hidden /> {phone}
                </a>
              ))}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
