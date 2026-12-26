import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { LoginCard } from "@/components/login-card";
import { OfficeScene } from "@/components/public/illustrations";
import { DevicesAndContacts, FeatureBlocks, NetworkDiagram, SyncStrip } from "@/components/public/about-visuals";

export const metadata: Metadata = { title: "About" };

export default async function About() {
  const { contacts } = await getContent();
  return (
    <>
      <section className="bg-hero relative overflow-hidden px-5 py-16 text-white">
        <div className="blob -left-20 top-0 h-72 w-72 bg-sky-400/30" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="text-4xl font-extrabold sm:text-5xl">About Nexora HRMS</h1>
            <p className="mb-8 mt-3 text-lg text-blue-100">Web-based time attendance software</p>
            <OfficeScene />
          </div>
          <LoginCard />
        </div>
      </section>
      <NetworkDiagram />
      <SyncStrip />
      <FeatureBlocks />
      <DevicesAndContacts contacts={contacts} />
    </>
  );
}
