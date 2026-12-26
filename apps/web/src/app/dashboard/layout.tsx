import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/server";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <AppShell user={user.name}>{children}</AppShell>;
}
