import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/privacy-policy";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Nexora HRMS handles personal information." };

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
