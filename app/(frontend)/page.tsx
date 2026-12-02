import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PageView } from "@/components/PageView";
import { getPage } from "@/lib/payload";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const page = await getPage("home");
  return { title: page?.meta?.title || undefined, description: page?.meta?.description || undefined };
}

export default async function Home() {
  // Render on each request, so edits in the CMS show up straight away.
  await connection();
  const page = await getPage("home");
  if (!page) notFound();
  return <PageView page={page} />;
}
