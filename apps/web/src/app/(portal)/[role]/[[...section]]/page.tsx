import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionPage } from "@/components/portal/section-page";
import { portals } from "@/lib/portal";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.entries(portals).flatMap(([role, p]) => p.sections.map((s) => ({ role, section: s.slug ? [s.slug] : [] })));
}

type Props = { params: Promise<{ role: string; section?: string[] }> };

async function find(params: Props["params"]) {
  const { role, section } = await params;
  const portal = portals[role];
  const match = portal?.sections.find((s) => s.slug === (section?.join("/") ?? ""));
  if (!match) notFound();
  return { portal, section: match, key: `${role}/${match.slug}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { portal, section } = await find(params);
  return { title: `${section.title} · ${portal.name}` };
}

export default async function Page({ params }: Props) {
  const { portal, section, key } = await find(params);
  return <SectionPage key={key} portal={portal} section={section} />;
}
