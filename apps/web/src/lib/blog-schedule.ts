import type { Post } from "./types";

// Weekly planning helpers. Weeks run Sunday to Saturday, in Nepal time (UTC+5:45).
const NEPAL = (5 * 60 + 45) * 60_000;
const DAY = 86_400_000;

export type Status = "Published" | "Scheduled" | "Draft";
export const statusOf = (p: Post, now: number): Status => (!p.isPublished ? "Draft" : new Date(p.publishAt).getTime() > now ? "Scheduled" : "Published");
export const statusStyle: Record<Status, string> = { Published: "bg-emerald-50 text-emerald-700", Scheduled: "bg-amber-50 text-amber-800", Draft: "bg-slate-100 text-slate-600" };

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" }).format(new Date(iso));
const shortDay = (ms: number) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(ms);

/** The current week and the ones after it, with the posts planned or published in each. */
export function weeks(posts: Post[], now: number, count = 6) {
  const local = now + NEPAL;
  const sunday = local - (local % DAY) - new Date(local).getUTCDay() * DAY;
  return Array.from({ length: count }, (_, i) => {
    const start = sunday + i * 7 * DAY;
    const inWeek = posts.filter((p) => {
      const at = new Date(p.publishAt).getTime() + NEPAL;
      return p.isPublished && at >= start && at < start + 7 * DAY;
    });
    // A new post for this week: Sunday 10:00, or 10:00 tomorrow if that has passed.
    let slot = start + 10 * 3_600_000;
    if (slot <= local) slot = local - (local % DAY) + DAY + 10 * 3_600_000;
    return {
      label: i === 0 ? "This week" : i === 1 ? "Next week" : `In ${i} weeks`,
      range: `${shortDay(start)} – ${shortDay(start + 6 * DAY)}`,
      posts: inWeek,
      slot: slot < start + 7 * DAY ? new Date(slot).toISOString().slice(0, 16) : null,
    };
  });
}
