import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Cover } from "@/components/blog-explorer";
import { Markdown } from "@/components/markdown";
import { PostActions } from "@/components/post-extras";
import { api } from "@/lib/server";
import { formatDate, readingMinutes, type Post } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

const getPost = cache(async (slug: string): Promise<Post> => {
  const res = await api(`/api/blog/posts/${encodeURIComponent(decodeURIComponent(slug))}`);
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Could not load the article.");
  return res.json();
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <Link href="/blog" className="text-sm font-medium text-brand-500 hover:underline">← All articles</Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-brand-500">{post.category}</p>
      <h1 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">{post.title}</h1>
      <p className="mt-3 text-sm text-slate-500">{post.author} · {formatDate(post.publishAt)} · {readingMinutes(post.content)} min read</p>
      <Cover url={post.coverUrl} category={post.category} className="mt-6 max-h-96 w-full rounded-2xl" />
      <div className="mt-8"><Markdown>{post.content}</Markdown></div>
      <PostActions slug={post.slug} likes={post.likes} />
    </article>
  );
}
