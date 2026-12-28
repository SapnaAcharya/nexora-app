import type { Metadata } from "next";
import { Reveal } from "@/components/anim/reveal";
import { CompanyForm } from "@/components/company-form";

export const metadata: Metadata = { title: "Create Company", description: "Set up your company on Nexora HRMS." };

export default async function CreateCompany({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return (
    <>
      <section className="bg-hero px-5 py-12 text-center text-white">
        <Reveal><h1 className="text-4xl font-extrabold">Create your company</h1></Reveal>
        <p className="mt-3 text-blue-100">Tell us about your organisation to get started with Nexora HRMS.</p>
      </section>
      <CompanyForm plan={typeof plan === "string" ? plan : undefined} />
    </>
  );
}
