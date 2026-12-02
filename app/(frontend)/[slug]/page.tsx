import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";
import { PageView } from "@/components/PageView";
import { getPage } from "@/lib/payload";

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  await connection();
  const page = await getPage((await params).slug);
  return { title: page?.meta?.title || page?.title, description: page?.meta?.description || undefined };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  await connection();
  const { slug } = await params;
  if (slug === "home") permanentRedirect("/");
  const page = await getPage(slug);
  if (!page) notFound();
  return <PageView page={page} />;
}
