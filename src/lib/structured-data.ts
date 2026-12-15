import { AUTHOR, absolute, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/** Stable node ids, so every page's JSON-LD refers to the same person and site. */
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const GITHUB_URL = "https://github.com/Shreyas-Agarwal";
export const LINKEDIN_URL = "https://www.linkedin.com/in/shreyasagarwal01/";

/** The one definition of the author. Facts here must match what the About page says. */
export function personNode(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: AUTHOR,
    url: SITE_URL,
    mainEntityOfPage: absolute("/about"),
    jobTitle: "Founding Engineer",
    description:
      "Data and systems engineer in Kolkata. Builds data pipelines, analytics engines and decision systems. Before software, researched plant–pollinator networks with groups at ETH Zürich and WSL.",
    worksFor: {
      "@type": "Organization",
      name: "etiS Technologies",
      url: "https://www.etishub.com",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Science Education and Research Kolkata",
      url: "https://www.iiserkol.ac.in",
    },
    address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
    knowsAbout: [
      "Data engineering",
      "Data architecture",
      "Systems architecture",
      "Analytical databases",
      "Network analysis",
      "Transit network analysis",
      "Ecological network simulation",
    ],
    sameAs: [GITHUB_URL, LINKEDIN_URL],
  };
}

export function websiteNode(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

/** A reference to the author, for Article and BlogPosting nodes. */
export const authorRef = {
  "@id": PERSON_ID,
  "@type": "Person",
  name: AUTHOR,
  url: absolute("/about"),
};

/** A breadcrumb trail; `path` is a site path, and the last crumb is the current page. */
export function breadcrumbs(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

/** Wraps nodes in one JSON-LD document. */
export function graph(...nodes: Record<string, unknown>[]): Record<string, unknown> {
  return { "@context": "https://schema.org", "@graph": nodes };
}
