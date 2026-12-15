import type { MetadataRoute } from "next";
import { AI_CRAWLERS, SITE_URL } from "@/lib/site";

/**
 * Everything public is open to search engines and AI crawlers alike. Locked and
 * unlisted publications stay out of the index through their own `noindex` metadata
 * (a robots.txt rule would only advertise their URLs).
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/private/", "/api/", "/publication-live/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_CRAWLERS, allow: "/", disallow },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
