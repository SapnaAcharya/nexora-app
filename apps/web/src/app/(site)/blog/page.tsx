import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog-explorer";
import { WeeklyScene } from "@/components/public/blog-art";

export const metadata: Metadata = { title: "Blog", description: "Weekly articles on HR, attendance and payroll." };

export default function BlogPage() {
  return (
    <>
      <section className="bg-hero relative overflow-hidden px-5 py-14 text-center text-white">
        <div className="blob left-1/4 top-0 h-56 w-56 bg-sky-400/30" />
        <h1 className="relative text-4xl font-extrabold">Nexora Blog</h1>
        <p className="relative mt-3 text-blue-100">Weekly articles on HR, attendance and payroll.</p>
        <div className="relative mt-6"><WeeklyScene /></div>
      </section>
      <BlogExplorer />
    </>
  );
}
