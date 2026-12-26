import type { Metadata } from "next";
import { CurrentPage } from "@/components/current-page";
import { getContent, getLatestPosts } from "@/lib/content";

export const metadata: Metadata = { title: "HR software" };

export default async function Page() {
  const [{ login, contacts }, posts] = await Promise.all([getContent(), getLatestPosts()]);
  return <CurrentPage login={login} contacts={contacts} posts={posts} />;
}
