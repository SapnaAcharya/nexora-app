export type PostSummary = {
  id: string; title: string; slug: string; excerpt: string; category: string;
  coverUrl: string | null; author: string; publishAt: string; views: number; likes: number;
};
export type Post = PostSummary & { content: string; isPublished: boolean };
export type PostList = { items: PostSummary[]; total: number; page: number; pageSize: number; categories: string[] };

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Asia/Kathmandu" }).format(new Date(iso));

export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
