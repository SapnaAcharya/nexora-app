import type { Metadata } from "next";
import { ContentEditor } from "@/components/content-editor";
import { getContent } from "@/lib/content";
import { requireUser } from "@/lib/server";

export const metadata: Metadata = { title: "Website content" };

export default async function Page() {
  await requireUser();
  return <ContentEditor content={await getContent()} />;
}
