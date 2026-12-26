import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard-view";
import { requireUser } from "@/lib/server";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Dashboard() {
  return <DashboardView name={(await requireUser()).name} />;
}
