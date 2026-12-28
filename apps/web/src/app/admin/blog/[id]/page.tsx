import { notFound } from "next/navigation";
import { PostEditor } from "@/components/post-editor";
import { api, requireUser } from "@/lib/server";
import type { Post } from "@/lib/types";

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ publishAt?: string }> }) {
  await requireUser();
  const { id } = await params;
  const { publishAt } = await searchParams;
  if (id !== "new" && !/^[0-9a-f-]{36}$/i.test(id)) notFound();

  // All posts: for the category suggestions and to find the next week without one.
  const res = await api("/api/admin/posts");
  if (!res.ok) throw new Error("Could not load posts.");
  const posts: Post[] = await res.json();
  const post = id === "new" ? undefined : posts.find((p) => p.id === id);
  if (id !== "new" && !post) notFound();

  const planned = typeof publishAt === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(publishAt) ? publishAt : undefined;
  // eslint-disable-next-line react-hooks/purity -- server component, rendered per request
  return <PostEditor key={id} post={post} others={posts.filter((p) => p.id !== id)} planned={planned} now={Date.now()} />;
}
