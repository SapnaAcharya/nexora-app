import type { Metadata } from "next";
import { CompanyApplications } from "@/components/company-applications";
import { api, requireUser } from "@/lib/server";

export const metadata: Metadata = { title: "Company applications" };

export default async function Page() {
  await requireUser();
  const res = await api("/api/admin/company-applications");
  if (!res.ok) throw new Error("Could not load company applications.");
  return <CompanyApplications initial={await res.json()} />;
}
