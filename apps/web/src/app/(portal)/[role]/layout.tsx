import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/shell";
import { portals } from "@/lib/portal";

export default async function Layout({ children, params }: LayoutProps<"/[role]">) {
  const { role } = await params;
  if (!Object.hasOwn(portals, role)) notFound();
  return <PortalShell role={role}>{children}</PortalShell>;
}
