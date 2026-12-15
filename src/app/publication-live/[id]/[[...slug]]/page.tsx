/**
 * The live twin of the publication route, rendered per request. `proxy.ts` rewrites here when
 * a request carries `?view=text`, `?sidebar=false` or an unlock cookie; the address bar still
 * shows the real URL, and the metadata still canonicalises to it.
 */

import type { Metadata } from "next";
import { cookies } from "next/headers";
import { PublicationPage, publicationMetadata } from "@/components/publication/PublicationPage";
import { accessCookieName } from "@/lib/publication/access";

interface PageProps {
  params: Promise<{ id: string; slug?: string[] }>;
  searchParams: Promise<{ view?: string; sidebar?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id, slug } = await params;
  return publicationMetadata(id, slug);
}

export default async function LivePublicationPage({ params, searchParams }: PageProps) {
  const { id, slug } = await params;
  const { view, sidebar } = await searchParams;
  const accessToken = (await cookies()).get(accessCookieName(id))?.value;
  return (
    <PublicationPage id={id} slug={slug} view={view} sidebar={sidebar} accessToken={accessToken} />
  );
}
