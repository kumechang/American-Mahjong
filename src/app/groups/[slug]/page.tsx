import type { Metadata } from "next";
import { getGroup, groupMetadata, GroupPageView } from "@/components/GroupPage";

// The D1 binding is only available at request time, so this route is rendered per request (like the city pages).
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/groups/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return groupMetadata(await getGroup("club", slug));
}

export default async function GroupPage({ params }: PageProps<"/groups/[slug]">) {
  const { slug } = await params;
  return <GroupPageView kind="club" slug={slug} />;
}
