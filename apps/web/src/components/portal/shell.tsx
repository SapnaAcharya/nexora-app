"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import * as Icons from "lucide-react";
import { Dropdown } from "@/components/ui";
import { portals } from "@/lib/portal";

const icons: Record<string, Icons.LucideIcon> = {
  "": Icons.LayoutDashboard, customers: Icons.Building2, resellers: Icons.Handshake, subscriptions: Icons.Repeat, billing: Icons.Receipt,
  reports: Icons.BarChart3, settings: Icons.Settings, employees: Icons.Users, departments: Icons.Network, branches: Icons.MapPin,
  attendance: Icons.CalendarCheck, devices: Icons.Fingerprint, shifts: Icons.Clock, leave: Icons.Palmtree, payroll: Icons.Wallet,
  recruitment: Icons.UserPlus, training: Icons.GraduationCap, performance: Icons.Target, payslips: Icons.FileText,
  profile: Icons.UserRound, tasks: Icons.ListChecks, notifications: Icons.Bell, renewals: Icons.RefreshCw,
};

export function PortalShell({ role, children }: { role: string; children: React.ReactNode }) {
  const portal = portals[role];
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const nav = (id: string) => (
    <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
      {portal.sections.map((s) => {
        const href = s.slug ? `/${role}/${s.slug}` : `/${role}`;
        const active = path === href;
        const Icon = icons[s.slug] ?? Icons.Circle;
        return (
          <Link key={s.slug} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
            className={`relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium ${active ? "text-white" : "text-blue-100/80 hover:bg-white/10"}`}>
            {active && <motion.span layoutId={id} className="absolute inset-0 rounded-xl bg-brand-500" />}
            <Icon size={17} className="relative" /> <span className="relative">{s.title}</span>
          </Link>
        );
      })}
    </nav>
  );

  const brand = <p className="px-6 pt-5 text-lg font-extrabold">Nexora <span className="text-xs font-medium text-blue-300">{portal.name}</span></p>;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-[#0f1f4d] text-white lg:flex">{brand}{nav("side")}</aside>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/50" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: "tween" }} className="relative flex h-full w-64 flex-col bg-[#0f1f4d] text-white">{brand}{nav("drawer")}</motion.aside>
          </div>
        )}
      </AnimatePresence>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Icons.Menu /></button>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Demo · sample data</span>
          <span className="ml-auto" />
          <Dropdown label={<><Icons.LayoutGrid size={16} /> <span className="hidden sm:inline">Switch portal</span></>}
            items={Object.entries(portals).map(([key, p]) => ({ label: p.name, onClick: () => router.push(`/${key}`) }))} />
          <Dropdown label={<><span className="bg-hero grid h-7 w-7 place-items-center rounded-full text-xs text-white">{portal.name[0]}</span><span className="hidden md:inline">{portal.user}</span></>}
            items={[{ label: "Public website", onClick: () => router.push("/") }, { label: "Sign out", onClick: () => router.push("/login") }]} />
        </header>
        <main className="portal-main p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
