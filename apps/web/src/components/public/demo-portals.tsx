import Link from "next/link";
import { portals } from "@/lib/portal";

export function DemoPortals() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h2 className="text-center text-xl font-bold text-brand">Preview the dashboards (demo, no sign-in)</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(portals).map(([key, p]) => (
          <Link key={key} href={`/${key}`} className="card card-hover p-5 text-center">
            <b className="text-brand">{p.name}</b>
            <span className="mt-1 block text-xs text-slate-500">{p.sections.length} screens</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
