import type { Metadata } from "next";
import { EnquiryList } from "@/components/enquiry-list";
import { api, requireUser } from "@/lib/server";

export const metadata: Metadata = { title: "Demo requests" };

export default async function Page() {
  await requireUser();
  const res = await api("/api/admin/enquiries");
  if (!res.ok) throw new Error("Could not load demo requests.");
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-brand">Demo requests</h1>
      <EnquiryList items={await res.json()} />
    </div>
  );
}
