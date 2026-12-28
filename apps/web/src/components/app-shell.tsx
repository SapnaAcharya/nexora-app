"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Newspaper, Globe, PanelsTopLeft, Building2 } from "lucide-react";
import { motion } from "motion/react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/website", label: "Website", icon: PanelsTopLeft },
  { href: "/admin/companies", label: "Companies", icon: Building2 },
  { href: "/", label: "View site", icon: Globe },
];

export function AppShell({ user, children }: { user: string; children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/sign-in");
    router.refresh();
  }

  return (
    <div className="min-h-screen md:grid md:grid-cols-[230px_1fr]">
      <aside className="bg-hero flex items-center gap-1 overflow-x-auto p-3 text-white md:sticky md:top-0 md:h-screen md:flex-col md:items-stretch md:p-4">
        <p className="mr-3 text-lg font-extrabold md:mb-6 md:mr-0">Nexora <span className="text-xs font-medium text-blue-200">HRMS</span></p>
        {nav.map((n) => {
          const active = n.href !== "/" && path.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className="relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-white/10">
              {active && <motion.span layoutId="side" className="absolute inset-0 rounded-xl bg-white/20" />}
              <n.icon size={18} className="relative" /> <span className="relative">{n.label}</span>
            </Link>
          );
        })}
        <button onClick={logout} className="ml-auto flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-white/10 md:ml-0 md:mt-auto">
          <LogOut size={18} /> Sign out
        </button>
        <p className="hidden truncate px-3 text-xs text-blue-200 md:block">{user}</p>
      </aside>
      <main className="p-5 md:p-8">{children}</main>
    </div>
  );
}
