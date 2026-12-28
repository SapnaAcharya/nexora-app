import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/blog-explorer";
import { Markdown } from "@/components/markdown";
import { ShareButton } from "@/components/post-extras";
import { getPost, getPosts } from "@/lib/content";
import { formatDate, readingMinutes } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

async function findPost(params: Props["params"]) {
  const post = await getPost(decodeURIComponent((await params).slug));
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const post = await findPost(params);
  const posts = await getPosts(); // newest first
  const at = posts.findIndex((p) => p.slug === post.slug);
  const older = at >= 0 ? posts[at + 1] : undefined;
  const newer = at > 0 ? posts[at - 1] : undefined;
  const others = posts.filter((p) => ![post.slug, older?.slug, newer?.slug].includes(p.slug));
  // Same category first, then the newest of the rest.
  const more = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-10">
        <Link href="/blog" className="text-sm font-medium text-brand-500 hover:underline">← All articles</Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-brand-500">{post.category}</p>
        <h1 className="mt-2 text-3xl font-extrabold text-brand sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-sm text-slate-500">{post.author} · {formatDate(post.publishAt)} · {readingMinutes(post.content)} min read</p>
        <Cover url={post.coverUrl} category={post.category} className="mt-6 max-h-96 w-full rounded-2xl" />
        <div className="mt-8"><Markdown>{post.content}</Markdown></div>
        <ShareButton />

        {(older || newer) && (
          <nav aria-label="Previous and next article" className="mt-8 grid gap-4 sm:grid-cols-2">
            {older && (
              <Link href={`/blog/${older.slug}`} rel="prev" className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-brand-500">
                <span className="text-xs font-semibold text-slate-500">← Previous article</span>
                <span className="mt-1 block font-bold text-brand">{older.title}</span>
              </Link>
            )}
            {newer && (
              <Link href={`/blog/${newer.slug}`} rel="next" className="rounded-2xl border border-slate-200 bg-white p-4 text-right hover:border-brand-500 sm:col-start-2">
                <span className="text-xs font-semibold text-slate-500">Next article →</span>
                <span className="mt-1 block font-bold text-brand">{newer.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more" className="mx-auto max-w-6xl px-5 pb-14">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="more" className="text-xl font-bold text-brand">More articles</h2>
            <Link href="/blog" className="text-sm font-medium text-brand-500 hover:underline">View all</Link>
          </div>
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="block h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-xl">
                  <Cover url={p.coverUrl} category={p.category} className="h-40 w-full" />
                  <span className="block p-5">
                    <span className="text-xs text-slate-500">{p.category} · {formatDate(p.publishAt)}</span>
                    <span className="mt-2 block font-bold text-brand">{p.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
