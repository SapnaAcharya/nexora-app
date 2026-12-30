// import Image from "next/image";
// import { ArrowRight, Headset, Mail, MapPin, Phone } from "lucide-react";

// // Check these three values: email is copied from the design
// const cards = [
//   {
//     title: "Email Us",
//     text: "Drop us an email anytime",
//     value: "info@riddhasoft.com",
//     href: "mailto:info@riddhasoft.com",
//     icon: Mail,
//   },
//   {
//     title: "Call Us",
//     text: "Speak with our team",
//     value: "9802265910",
//     href: "tel:9802265910",
//     icon: Phone,
//   },
//   {
//     title: "Our Office",
//     text: "Visit our office",
//     value: "Kathmandu, Nepal",
//     href: "#office",
//     icon: MapPin,
//   },
// ];

// export default function ContactHero() {
//   return (
//     <section className="bg-gradient-to-br from-indigo-50 via-blue-50 to-violet-100 px-5 py-12">
//       <div className="mx-auto max-w-6xl">
//         <div className="grid items-center gap-8 md:grid-cols-2">
//           <div>
//             <p className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
//               <Headset size={18} aria-hidden /> Get in Touch
//             </p>
//             <h1 className="mt-5 text-5xl font-extrabold tracking-tight text-navy lg:text-7xl">
//               Contact <span className="text-violet-600">Us</span>
//             </h1>
//             <p className="mt-4 text-2xl font-bold text-navy">We’d love to hear from you!</p>
//             <p className="mt-3 max-w-md leading-7 text-slate-600">
//               Whether you have a question, need support, or want to learn more about
//               Nexora HRMS, our team is here to help.
//             </p>
//             <a
//               href="#contact-form"
//               className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3 font-semibold text-white hover:opacity-90"
//             >
//               Send a Message <ArrowRight size={18} aria-hidden />
//             </a>
//           </div>

//           <Image
//             src="/hero/contact-hero.png"
//             alt="Support agent"
//             width={700}
//             height={600}
//             preload
//             sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
//             className="h-auto w-full"
//           />
//         </div>

//         <div className="mt-6 grid gap-4 md:grid-cols-3">
//           {cards.map((card) => (
//             <a
//               key={card.title}
//               href={card.href}
//               className="flex items-center gap-4 rounded-2xl bg-white/90 p-5 shadow-sm hover:shadow-md"
//             >
//               <span className="rounded-full bg-violet-100 p-3 text-violet-600">
//                 <card.icon size={24} aria-hidden />
//               </span>
//               <span className="min-w-0 flex-1">
//                 <span className="block font-bold text-navy">{card.title}</span>
//                 <span className="block text-sm text-slate-500">{card.text}</span>
//                 <span className="block break-words font-semibold text-blue-600">{card.value}</span>
//               </span>
//               <ArrowRight size={18} className="text-navy" aria-hidden />
//             </a>
//           ))}
//         </div>

//         <p className="mt-8 text-center text-sm text-slate-600">
//           Let’s build a smarter, more productive workplace together.
//         </p>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, Headset, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

// Check these three values: email is copied from the design
const cards = [
  { title: "Email Us", text: "Drop us an email anytime", value: "info@riddhasoft.com", href: "mailto:info@riddhasoft.com", icon: Mail },
  { title: "Call Us", text: "Speak with our team", value: "9802265910", href: "tel:9802265910", icon: Phone },
  { title: "Our Office", text: "Visit our office", value: "Kathmandu, Nepal", href: "#office", icon: MapPin },
];

const float = (delay: number) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const, delay },
});

const badge = "absolute rounded-2xl bg-white/95 p-2.5 shadow-lg sm:p-3";

function HeroArt() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative isolate"
    >
      {/* Soft colour glow behind the photo */}
      <div aria-hidden className="absolute -inset-4 -z-10 rounded-full bg-gradient-to-tr from-violet-300/60 to-blue-300/50 blur-3xl" />

      {/* The mask fades the photo's hard edges into the background */}
      <Image
        src="/hero/contact-hero.png"
        alt="Support agent"
        width={700}
        height={600}
        preload
        sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
        className="h-auto w-full [mask-image:radial-gradient(ellipse_75%_75%_at_55%_50%,black_62%,transparent_98%)]"
      />

      <div aria-hidden>
        {/* Chat bubble with typing dots */}
        <motion.div {...float(0)} className={`${badge} left-[4%] top-[10%] flex items-center gap-2`}>
          <MessageCircle size={22} className="text-violet-600" />
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-2 w-2 rounded-full bg-violet-500"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>

        <motion.div {...float(1)} className={`${badge} left-[22%] top-[40%] text-blue-600`}>
          <Mail size={24} />
        </motion.div>

        {/* Ringing phone */}
        <motion.div {...float(2)} className={`${badge} right-[2%] top-[6%] text-violet-600`}>
          <motion.div
            animate={{ rotate: [0, -18, 18, -12, 12, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 2.5 }}
          >
            <Phone size={24} />
          </motion.div>
        </motion.div>

        <motion.div {...float(1.5)} className={`${badge} bottom-[8%] left-[6%] flex items-center gap-2`}>
          <span className="relative flex h-3 w-3">
            <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 motion-reduce:animate-none" />
            <span className="relative h-3 w-3 rounded-full bg-green-500" />
          </span>
          <span className="text-xs font-semibold text-navy sm:text-sm">We’re here to help</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ContactHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="overflow-hidden bg-gradient-to-br from-indigo-50 via-blue-50 to-violet-100 px-5 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
              <p className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                <Headset size={18} aria-hidden /> Get in Touch
              </p>
              <h1 className="mt-5 text-5xl font-extrabold tracking-tight text-navy lg:text-7xl">
                Contact <span className="text-violet-600">Us</span>
              </h1>
              <p className="mt-4 text-2xl font-bold text-navy">We’d love to hear from you!</p>
              <p className="mt-3 max-w-md leading-7 text-slate-600">
                Whether you have a question, need support, or want to learn more about
                Nexora HRMS, our team is here to help.
              </p>
              <a href="#contact-form" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3 font-semibold text-white hover:opacity-90">
                Send a Message <ArrowRight size={18} aria-hidden />
              </a>
            </motion.div>

            <HeroArt />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
              <a key={card.title} href={card.href} className="flex items-center gap-4 rounded-2xl bg-white/90 p-5 shadow-sm hover:shadow-md">
                <span className="rounded-full bg-violet-100 p-3 text-violet-600">
                  <card.icon size={24} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-navy">{card.title}</span>
                  <span className="block text-sm text-slate-500">{card.text}</span>
                  <span className="block break-words font-semibold text-blue-600">{card.value}</span>
                </span>
                <ArrowRight size={18} className="text-navy" aria-hidden />
              </a>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-600">
            Let’s build a smarter, more productive workplace together.
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}