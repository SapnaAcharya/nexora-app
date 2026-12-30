import type { Metadata } from "next";
import { CurrentPage } from "@/components/current-page";
import { getLatestPosts } from "@/lib/content";

export const metadata: Metadata = { title: "HR software" };

export default async function Page() {
  const posts = await getLatestPosts();
  return <CurrentPage posts={posts} />;
}
