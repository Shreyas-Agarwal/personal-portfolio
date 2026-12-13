import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Open Graph fields for one page. A page's `openGraph` replaces the layout's rather than
 * merging with it, so the site name, locale and card image are repeated here.
 *
 * `card` is the path whose generated image to use; leave it out for the default card.
 */
export function openGraph({
  card,
  alt = SITE_NAME,
  ...fields
}: NonNullable<Metadata["openGraph"]> & { card?: string; alt?: string }): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    images: [{ url: `/og${card ?? ""}`, alt, ...OG_SIZE }],
    ...fields,
  } as Metadata["openGraph"];
}
