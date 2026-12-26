import { NextStep } from "@/components/public/next-step";
import { ScrollProgress } from "@/components/post-extras";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <SiteHeader />
      <main className="site-main flex-1">{children}</main>
      <NextStep />
      <SiteFooter />
    </div>
  );
}
