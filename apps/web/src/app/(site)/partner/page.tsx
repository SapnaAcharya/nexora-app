import type { Metadata } from "next";
import { PartnerContent } from "@/components/partner-content";

export const metadata: Metadata = { title: "Become a Partner", description: "Partner with Nexora HRMS." };

export default function PartnerPage() {
  return <PartnerContent />;
}
