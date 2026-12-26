import type { Metadata } from "next";
import { ResellerLogin } from "@/components/public/reseller-login";

export const metadata: Metadata = { title: "Reseller Login" };

export default function Page() {
  return <ResellerLogin />;
}
