"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Bold, CalendarClock, Check, Circle, Heading2, ImagePlus, Italic, Link2, List, ListOrdered, Quote, Trash2, X } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { statusOf, statusStyle, weeks } from "@/lib/blog-schedule";
import { readingMinutes, type Post } from "@/lib/types";

// <input type="datetime-local"> works in the browser's local time.
const toLocal = (iso: string) => {
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
};

// Each button wraps the selected text, or starts each selected line, with Markdown.
const tools = [
  { label: "Heading", icon: Heading2, line: "## " },
  { label: "Bold", icon: Bold, wrap: ["**", "**"] },
  { label: "Italic", icon: Italic, wrap: ["_", "_"] },
  { label: "Bulleted list", icon: List, line: "- " },
  { label: "Numbered list", icon: ListOrdered, line: "1. " },
  { label: "Quote", icon: Quote, line: "> " },
  { label: "Link", icon: Link2, wrap: ["[", "](https://)"] },
];

export function PostEditor({ post, others, planned, now }: { post?: Post; others: Post[]; planned?: string; now: number }) {
  const router = useRouter();
  const [start] = useState(() => ({
    title: post?.title ?? "",
    category: post?.category ?? "HR Tips",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverUrl: post?.coverUrl ?? "",
  }));
  const [form, setForm] = useState(start);
  const [publishAt, setPublishAt] = useState(planned ?? (post ? toLocal(post.publishAt) : ""));
  const [dateTouched, setDateTouched] = useState(false);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const body = useRef<HTMLTextAreaElement>(null);

  const status = post ? statusOf(post, now) : null;
  const future = publishAt !== "" && new Date(publishAt).getTime() > now;
  const words = form.content.trim() ? form.content.trim().split(/\s+/).length : 0;
  const categories = [...new Set(["HR Tips", "Attendance", "Payroll", "Leave", "Product News", ...others.map((p) => p.category)])];
  const nextFree = weeks(others, now, 26).find((w) => w.posts.length === 0 && w.slot);
  const checklist = [
    ["Title", form.title.trim() !== ""],
    ["Short summary", form.excerpt.trim() !== ""],
    ["Cover image", form.coverUrl !== ""],
    ["Content written", words > 0],
  ] as const;
  const dirty = dateTouched || JSON.stringify(form) !== JSON.stringify(start);

  // Warn before the tab is closed or reloaded with unsaved writing.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const bind = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value })),
  });
  const setDate = (value: string) => {
    setPublishAt(value);
    setDateTouched(true);
  };

  function format(tool: (typeof tools)[number]) {
    const area = body.current!;
    const { selectionStart: from, selectionEnd: to, value } = area;
    let next: string;
    let selection: [number, number];
    if (tool.wrap) {
      const [before, after] = tool.wrap;
      next = value.slice(0, from) + before + value.slice(from, to) + after + value.slice(to);
      selection = [from + before.length, to + before.length];
    } else {
      const lineStart = value.lastIndexOf("\n", from - 1) + 1;
      const block = value.slice(lineStart, to).split("\n").map((l) => tool.line + l).join("\n");
      next = value.slice(0, lineStart) + block + value.slice(to);
      selection = [lineStart + block.length, lineStart + block.length];
    }
    setForm((f) => ({ ...f, content: next }));
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(...selection);
    });
  }

  const failure = async (res: Response | null) =>
    !res ? "Could not reach the server."
    : res.status === 401 ? "Your session ended. Sign in again in another tab, then retry."
    : ((await res.json().catch(() => null))?.error ?? "Something went wrong.");

  async function save(isPublished: boolean, when = publishAt) {
    if (!form.title.trim()) return setError("Add a title first.");
    setBusy(true);
    setError("");
    const res = await fetch(`/api/backend/admin/posts${post ? `/${post.id}` : ""}`, {
      method: post ? "PUT" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...form, slug: post?.slug, isPublished, publishAt: when ? new Date(when).toISOString() : null }),
    }).catch(() => null);
    if (!res?.ok) {
      setError(await failure(res));
      return setBusy(false);
    }
    router.push("/admin/blog");
    router.refresh();
  }

  async function upload(file?: File) {
    if (!file) return;
    setError("");
    const data = new FormData();
    data.append("file", file);
    const res = await fetch("/api/backend/admin/uploads", { method: "POST", body: data }).catch(() => null);
    if (!res?.ok) return setError(await failure(res));
    const { url } = await res.json();
    setForm((f) => ({ ...f, coverUrl: url }));
  }

  async function remove() {
    if (!post || !confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/backend/admin/posts/${post.id}`, { method: "DELETE" }).catch(() => null);
    if (!res?.ok) return setError(await failure(res));
    router.push("/admin/blog");
    router.refresh();
  }

  const main = future ? "Schedule" : status === "Published" ? "Update post" : "Publish now";

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/admin/blog" onClick={(e) => { if (dirty && !confirm("Leave without saving your changes?")) e.preventDefault(); }} className="flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-brand"><ArrowLeft size={16} /> All posts</Link>
        <h1 className="text-2xl font-bold text-brand">{post ? "Edit post" : "New post"}</h1>
        {status && <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[status]}`}>{status}</span>}
        {dirty && <span className="text-xs text-amber-700">Unsaved changes</span>}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-4">
          <input className="field !py-3 !text-xl font-semibold" placeholder="Post title" aria-label="Title" maxLength={200} {...bind("title")} />
          <label className="block text-xs font-medium text-slate-600">
            <span className="flex justify-between">Short summary, shown on the blog page <span className="tabular-nums">{form.excerpt.length}/400</span></span>
            <textarea className="field mt-1" rows={2} maxLength={400} {...bind("excerpt")} />
          </label>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-100 bg-slate-50 p-2">
              {["Write", "Preview"].map((tab, i) => (
                <button key={tab} type="button" onClick={() => setPreview(i === 1)} aria-pressed={preview === (i === 1)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${preview === (i === 1) ? "bg-brand text-white" : "text-slate-600 hover:bg-white"}`}>{tab}</button>
              ))}
              {!preview && (
                <span className="ml-auto flex flex-wrap gap-0.5" role="toolbar" aria-label="Formatting">
                  {tools.map((tool) => <button key={tool.label} type="button" title={tool.label} aria-label={tool.label} onClick={() => format(tool)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-600 hover:bg-white hover:text-brand"><tool.icon size={16} /></button>)}
                </span>
              )}
            </div>
            {preview
              ? <div className="min-h-[26rem] p-6"><Markdown>{form.content || "_Nothing to preview yet._"}</Markdown></div>
              : <textarea ref={body} className="block min-h-[26rem] w-full resize-y p-5 text-[15px] leading-7 outline-none" aria-label="Content" placeholder="Start writing. Use the buttons above for headings, lists and links." {...bind("content")} />}
            <p className="border-t border-slate-100 px-4 py-2 text-xs text-slate-500">{words} words · about {readingMinutes(form.content)} min read</p>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4">
          <section className="card space-y-3 p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-brand"><CalendarClock size={16} /> Publishing</h2>
            <label className="block text-xs font-medium text-slate-600">Date and time (empty = now)
              <input className="field mt-1" type="datetime-local" value={publishAt} onChange={(e) => setDate(e.target.value)} />
            </label>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {nextFree?.slot && <button type="button" onClick={() => setDate(nextFree.slot!)} className="rounded-full bg-blue-50 px-3 py-1.5 text-brand hover:bg-blue-100">Next free week · {nextFree.range}</button>}
              {publishAt && <button type="button" onClick={() => setDate("")} className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-600">Clear</button>}
            </div>
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <button type="button" className="btn w-full" disabled={busy} onClick={() => save(true)}>{busy ? "Saving…" : main}</button>
            {/* Saving a live post as a draft takes it off the website, so the button says so. */}
            <button type="button" className="btn-ghost w-full" disabled={busy} onClick={() => save(false)}>{status === "Published" || status === "Scheduled" ? "Unpublish to draft" : "Save draft"}</button>
            {post && <button type="button" onClick={remove} className="flex w-full items-center justify-center gap-1 pt-1 text-sm text-red-600 hover:underline"><Trash2 size={15} /> Delete post</button>}
          </section>

          <section className="card space-y-3 p-4">
            <label className="block text-xs font-medium text-slate-600">Category
              <input className="field mt-1" maxLength={60} list="categories" {...bind("category")} />
              <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
            </label>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {form.coverUrl && <img src={form.coverUrl} alt="Cover preview" className="h-36 w-full rounded-xl object-cover" />}
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-3 text-xs text-slate-500 focus-within:border-brand-500 hover:border-brand-500">
              <ImagePlus size={16} /> {form.coverUrl ? "Change cover image" : "Add cover image (max 4 MB)"}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
            </label>
            {form.coverUrl && <button type="button" onClick={() => setForm((f) => ({ ...f, coverUrl: "" }))} className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-600"><X size={13} /> Remove image</button>}
          </section>

          <section className="card p-4">
            <h2 className="text-sm font-bold text-brand">Before you publish</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {checklist.map(([label, done]) => (
                <li key={label} className={`flex items-center gap-2 ${done ? "text-slate-700" : "text-slate-400"}`}>{done ? <Check size={15} className="text-emerald-600" /> : <Circle size={15} />} {label}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
