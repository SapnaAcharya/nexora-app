import type { Metadata } from "next";
import { Features } from "@/components/features";
import { AttendancePipeline, LeaveFlow } from "@/components/public/flows";
import { FeatureTabs } from "@/components/public/feature-tabs";
import { ModuleRow } from "@/components/public/page-art";
import { PageBanner } from "@/components/public/page-banner";

export const metadata: Metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <>
      <PageBanner title="Features" text="Explore the modules by area."><ModuleRow /></PageBanner>
      <AttendancePipeline />
      <LeaveFlow />
      <FeatureTabs />
      <Features />
    </>
  );
}
