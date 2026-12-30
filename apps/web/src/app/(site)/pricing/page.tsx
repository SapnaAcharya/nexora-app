import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PricingCards } from "@/components/home/pricing-cards";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Nexora HRMS pricing plans and find the right workforce management solution for your business.",
};

const faqs = [
  {
    question: "How is Nexora HRMS pricing calculated?",
    answer:
      "Pricing depends on your selected plan, employee count and required services. Contact our team for a quotation tailored to your business requirements.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Yes. You can discuss changing your plan with our team as your business and workforce management requirements grow.",
  },
  {
    question: "Is payroll included in every plan?",
    answer:
      "Payroll availability depends on your selected package and service requirements. Contact our team to understand which options are available.",
  },
  {
    question: "Can I request a demonstration before purchasing?",
    answer:
      "Yes. You can contact our team to arrange a Nexora HRMS product demonstration and explore how the platform works.",
  },
];

export default function Pricing() {
  return (
    <>
      {/* Pricing Introduction */}
      <section className="px-5 pb-6 pt-16 sm:pb-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500 sm:text-sm">
            Nexora HRMS Pricing
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
            The Right HR Solution for Every Growing Business.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Choose a plan that fits your workforce, business needs and
            budget. Manage your people with the right HR tools in one
            connected platform.
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section
        id="plans"
        className="px-5 pb-16 pt-8 sm:pb-20 sm:pt-10"
      >
        <PricingCards />
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-y border-slate-100 bg-slate-50 px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500 sm:text-sm">
              Need More Information?
            </p>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Find answers to common questions about Nexora HRMS
              pricing and plans.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-200 hover:border-brand-300 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy marker:hidden">
                  <span>{faq.question}</span>

                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl font-medium text-brand-500 transition-colors group-open:bg-brand group-open:text-white"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="relative isolate overflow-hidden bg-navy px-5 py-16 text-center text-white sm:py-20">
        {/* Subtle background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        />

        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200 sm:text-sm">
            Let's Find Your Solution
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Not Sure Which Plan Is Right for You?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Tell us about your workforce requirements. Our team will
            help you find the right Nexora HRMS solution for your
            business.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Talk to Our Team
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
