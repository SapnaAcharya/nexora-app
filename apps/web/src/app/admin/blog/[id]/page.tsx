import { notFound } from "next/navigation";
import { PostEditor } from "@/components/post-editor";
import { api, requireUser } from "@/lib/server";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  if (id === "new") return <PostEditor />;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const res = await api(`/api/admin/posts/${id}`);
  if (!res.ok) notFound();
  return <PostEditor key={id} post={await res.json()} />;
}
