import type { Metadata } from "next";
import { Reveal } from "@/components/anim/reveal";
import { BlogExplorer } from "@/components/blog-explorer";
import { WeeklyScene } from "@/components/public/blog-art";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Blog", description: "Weekly articles on HR, attendance and payroll." };

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <section className="bg-hero relative overflow-hidden px-5 py-14 text-center text-white">
        <div className="blob left-1/4 top-0 h-56 w-56 bg-sky-400/30" />
        <Reveal><h1 className="relative text-4xl font-extrabold">Nexora Blog</h1></Reveal>
        <p className="relative mt-3 text-blue-100">Weekly articles on HR, attendance and payroll.</p>
        <div className="relative mt-6"><WeeklyScene /></div>
      </section>
      <BlogExplorer posts={posts} />
    </>
  );
}
