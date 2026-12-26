import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { CreditCard, Phone, UserPlus, Wrench } from "lucide-react";
import { SupportArt } from "@/components/public/art";
import { ContactForm } from "@/components/public/contact-form";
import { PageBanner } from "@/components/public/page-banner";

export const metadata: Metadata = { title: "Contact" };

const icons = [UserPlus, Wrench, CreditCard];

export default async function Contact() {
  const { contacts } = await getContent();
  return (
    <>
      <PageBanner title="Contact us" text="Talk to our team.">
        <div className="mx-auto w-52 rounded-full bg-white p-4 shadow-xl"><SupportArt /></div>
      </PageBanner>
      <div className="mx-auto grid max-w-5xl gap-6 px-5 py-12 md:grid-cols-[1fr_1.6fr]">
        <ul className="space-y-4">
          {contacts.map(({ title, phones }, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={title} className="card card-hover p-5">
                <span className="bg-hero mb-3 grid h-11 w-11 place-items-center rounded-xl text-white"><Icon size={20} /></span>
                <h2 className="text-sm font-bold text-brand">{title}</h2>
                {phones.map((p) => <a key={p} href={`tel:${p}`} className="mt-1 flex items-center gap-2 text-slate-600 hover:text-brand-500"><Phone size={14} /> {p}</a>)}
              </li>
            );
          })}
        </ul>
        <ContactForm />
      </div>
    </>
  );
}
