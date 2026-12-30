import { ScrollProgress } from "@/components/post-extras";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SmoothScroll />
      <ScrollProgress />
      <SiteHeader />
      <main className="site-main flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
