import type { Metadata } from "next";
import { CreditCard, MapPin, Phone, UserPlus, Wrench } from "lucide-react";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";
import DemoCta from "./DemoCta";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Nexora HRMS for new registration, support or billing.",
};

// TODO: replace with the real office address
const OFFICE_ADDRESS = "RiddhaSoft Pvt. Ltd., Thapagaun, Kathmandu, Nepal";
const mapQuery = "27.691964358565546,85.3329777716325";

const contacts = [
  { title: "New Registration", icon: UserPlus, phones: ["9802265910"] },
  { title: "Support", icon: Wrench, phones: ["9802265910"] },
  { title: "Renew / Billing", icon: CreditCard, phones: ["9802200113"] },
];

export default function Contact() {
  return (
    <>
      <ContactHero />

      {/* Contact details */}
      <section className="px-5 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-navy">Contact information</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {contacts.map((contact) => (
              <article key={contact.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <contact.icon size={26} className="text-brand-500" aria-hidden />
                <h3 className="mt-4 font-bold text-navy">{contact.title}</h3>
                {contact.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone}`} className="mt-3 flex items-center gap-2 text-slate-600 hover:text-brand-500">
                    <Phone size={16} aria-hidden /> {phone}
                  </a>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact message form */}
      <div id="contact-form" className="scroll-mt-24">
        <ContactForm />
      </div>

      {/* Office location */}
      <section id="office" className="scroll-mt-24 px-5 pb-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold text-navy">Visit Our Office</h2>
          <p className="mt-3 flex items-center gap-2 text-slate-600">
            <MapPin size={18} className="shrink-0 text-brand-500" aria-hidden />
            {OFFICE_ADDRESS}
          </p>
          <iframe
            title="Nexora HRMS office location"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            className="mt-5 h-80 w-full rounded-2xl border border-slate-200"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-semibold text-brand-500 hover:underline"
          >
            Get Directions
          </a>
        </div>
      </section>

      <DemoCta />
    </>
  );
}