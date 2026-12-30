import Link from "next/link";
import type { ReactNode } from "react";
import { FeatureGrid } from "@/components/feature-grid";

export default function LoginLayout({
  children,
  title = "Customer Login",
  subtitle = "Sign in to your Nexora HRMS account.",
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[url('/hero/login-bg.png')] bg-cover bg-center px-4 py-4 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div id="login-form" className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-white bg-white/95 p-6 shadow-2xl shadow-blue-900/10">
          <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#203F8B,#60A5FA,#A78BFA,#203F8B)]" />
          <h1 className="text-2xl font-bold text-[#173574]">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          <div className="mt-6">{children}</div>
          <p className="mt-4 text-center text-sm text-slate-600">
            Need help?{" "}
            <Link href="/contact" className="font-semibold text-[#2860DC] hover:underline">Contact us</Link>
          </p>
        </div>
        <div className="lg:order-first">
          <FeatureGrid />
        </div>
      </div>
    </section>
  );
}