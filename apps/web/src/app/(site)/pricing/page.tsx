import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { Buildings } from "@/components/public/art";
import { PageBanner } from "@/components/public/page-banner";
import { PlanMatrix, Pricing } from "@/components/public/pricing";

export const metadata: Metadata = { title: "Pricing" };

export default async function PricingPage() {
  const { plans } = await getContent();
  return (
    <>
      <PageBanner title="Pricing" text="Choose the plan that fits your team.">
        <div className="mx-auto max-w-sm rounded-2xl bg-white p-4 shadow-xl"><Buildings /></div>
      </PageBanner>
      <Pricing plans={plans} />
      <PlanMatrix plans={plans} />
    </>
  );
}
