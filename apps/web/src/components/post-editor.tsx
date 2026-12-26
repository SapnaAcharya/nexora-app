"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { Markdown } from "@/components/markdown";
import type { Post } from "@/lib/types";

// <input type="datetime-local"> works in the browser's local time.
const toLocal = (iso: string) => {
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
};

export function PostEditor({ post }: { post?: Post }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: post?.title ?? "",
    category: post?.category ?? "HR Tips",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverUrl: post?.coverUrl ?? "",
  });
  const [publishAt, setPublishAt] = useState(post ? toLocal(post.publishAt) : "");
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const bind = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  const failure = async (res: Response) =>
    res.status === 401 ? "Your session ended. Sign in again in another tab, then retry."
    : ((await res.json().catch(() => null))?.error ?? "Something went wrong.");

  async function save(isPublished: boolean) {
    setBusy(true);
    setError("");
    const res = await fetch(`/api/backend/admin/posts${post ? `/${post.id}` : ""}`, {
      method: post ? "PUT" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...form,
        slug: post?.slug,
        isPublished,
        publishAt: publishAt ? new Date(publishAt).toISOString() : null,
      }),
    });
    if (!res.ok) {
      setError(await failure(res));
      return setBusy(false);
    }
    router.push("/admin/blog");
    router.refresh();
  }

  async function upload(file?: File) {
    if (!file) return;
    setError("");
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/backend/admin/uploads", { method: "POST", body });
    if (!res.ok) return setError(await failure(res));
    const { url } = await res.json();
    setForm((f) => ({ ...f, coverUrl: url }));
  }

  async function remove() {
    if (!post || !confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/backend/admin/posts/${post.id}`, { method: "DELETE" });
    if (!res.ok) return setError(await failure(res));
    router.push("/admin/blog");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold text-brand">{post ? "Edit post" : "New post"}</h1>
      <input className="field !text-lg font-semibold" placeholder="Title" aria-label="Title" maxLength={200} {...bind("title")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-medium text-slate-600">Category
          <input className="field mt-1" maxLength={60} {...bind("category")} />
        </label>
        <label className="text-xs font-medium text-slate-600">Publish date (empty = now)
          <input className="field mt-1" type="datetime-local" value={publishAt} onChange={(e) => setPublishAt(e.target.value)} />
        </label>
      </div>
      <textarea className="field" rows={2} placeholder="Short summary" aria-label="Short summary" maxLength={400} {...bind("excerpt")} />

      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500 hover:border-brand-500">
        <ImagePlus size={18} /> {form.coverUrl ? "Change cover image" : "Add cover image (JPG, PNG, WebP, up to 4 MB)"}
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
      </label>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {form.coverUrl && <img src={form.coverUrl} alt="Cover preview" className="max-h-60 w-full rounded-xl object-cover" />}

      <div className="flex gap-2 text-sm font-semibold">
        {["Write", "Preview"].map((tab, i) => (
          <button key={tab} onClick={() => setPreview(i === 1)} className={`rounded-full px-4 py-1.5 ${preview === (i === 1) ? "bg-brand text-white" : "bg-white text-slate-600"}`}>{tab}</button>
        ))}
      </div>
      {preview ? (
        <div className="min-h-80 rounded-xl bg-white p-6"><Markdown>{form.content || "_Nothing to preview yet._"}</Markdown></div>
      ) : (
        <textarea className="field font-mono" rows={16} aria-label="Content" placeholder={"Write in Markdown:\n\n## Heading\n**bold**, - list, [link](https://...)"} {...bind("content")} />
      )}

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn" disabled={busy} onClick={() => save(true)}>
          {publishAt && new Date(publishAt) > new Date() ? "Schedule" : "Publish"}
        </button>
        <button className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold" disabled={busy} onClick={() => save(false)}>Save draft</button>
        {post && <button onClick={remove} className="ml-auto flex items-center gap-1 text-sm text-red-600"><Trash2 size={16} /> Delete</button>}
      </div>
    </div>
  );
}
