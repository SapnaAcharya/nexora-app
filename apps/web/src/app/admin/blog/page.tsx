import type { Metadata } from "next";
import { PostManager } from "@/components/post-manager";
import { api, requireUser } from "@/lib/server";
import type { Post } from "@/lib/types";

export const metadata: Metadata = { title: "Manage blog" };

export default async function AdminBlog() {
  await requireUser();
  const res = await api("/api/admin/posts");
  if (!res.ok) throw new Error("Could not load posts.");
  const posts: Post[] = await res.json();
  // eslint-disable-next-line react-hooks/purity -- server component, rendered per request
  return <PostManager posts={posts} now={Date.now()} />;
}
