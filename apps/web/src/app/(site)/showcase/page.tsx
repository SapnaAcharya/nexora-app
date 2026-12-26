import { SupportArt } from "@/components/public/art";
import { ContactForm } from "@/components/public/contact-form";
import { JourneyFlow, RoleFlow } from "@/components/public/flows";
import { HomeHero } from "@/components/public/home";
import { AnnouncementBar, Faq, LatestPosts, ModuleShowcase } from "@/components/public/home-sections";
import { Pricing } from "@/components/public/pricing";
import { getContent, getLatestPosts, liveAnnouncement } from "@/lib/content";

export default async function Home() {
  const [content, posts] = await Promise.all([getContent(), getLatestPosts()]);
  const announcement = liveAnnouncement(content.announcement);
  return (
    <>
      {announcement && <AnnouncementBar announcement={announcement} />}
      <HomeHero hero={content.hero} />
      <ModuleShowcase modules={content.modules} />
      <JourneyFlow />
      <RoleFlow />
      <section className="pt-16">
        <h2 className="text-center text-3xl font-bold text-brand">Simple plans</h2>
        <Pricing plans={content.plans} />
      </section>
      <div className="bg-white"><LatestPosts posts={posts} /></div>
      <Faq faqs={content.faqs} />
      <section id="demo" className="scroll-mt-16 bg-white px-5 py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col items-center">
            <h2 className="mb-4 text-center text-3xl font-bold text-brand">Request a demo</h2>
            <SupportArt />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
