/**
 * The static publication route. It reads no request data, so every public page is built once
 * and served from the CDN. A request that needs the query string or an unlock cookie never
 * reaches it: `proxy.ts` rewrites those to the live twin in `app/publication-live`.
 */

import type { Metadata } from "next";
import { PublicationPage, publicationMetadata } from "@/components/publication/PublicationPage";
import {
  getAllPublications,
  getPublicationSlugs,
  resolvePublicationSource,
} from "@/lib/publication/loader";

interface PageProps {
  params: Promise<{ id: string; slug?: string[] }>;
}

export function generateStaticParams() {
  // Locked publications are left out so their content is never in static output; the page
  // shows only the passcode prompt for them.
  return getAllPublications()
    .filter((p) => !p.locked)
    .flatMap((p) =>
      getPublicationSlugs(resolvePublicationSource(p.id)).map((slug) => ({ id: p.id, slug })),
    );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id, slug } = await params;
  return publicationMetadata(id, slug);
}

export default async function StaticPublicationPage({ params }: PageProps) {
  const { id, slug } = await params;
  return <PublicationPage id={id} slug={slug} />;
}
