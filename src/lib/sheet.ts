/**
 * Every page is a "sheet" with a code, drawn in the header and footer.
 * One lookup keeps both in step and keeps URLs out of the components.
 */

export const REVISION = "12.2026";

export type NavKey = "work" | "writing" | "about";

export const NAV: ReadonlyArray<{ key: NavKey; href: string; label: string }> = [
  { key: "work", href: "/works", label: "Work" },
  { key: "writing", href: "/writing", label: "Writing" },
  { key: "about", href: "/about", label: "About" },
];

export interface SheetMeta {
  /** Code and name shown in the header, e.g. "H-00 · Index" */
  sheet: string;
  /** Sheet code alone, shown in the footer on the three top-level pages */
  code: string;
  nav: NavKey | null;
  /** Closing line above the contact links */
  closing: string;
  /** Whether the footer repeats the sheet code ("Sheet H-00 · Revision …") */
  showCodeInFooter: boolean;
  /** Whether the footer opens with the node-stroke-gate rule (About does not) */
  footerRule: boolean;
}

const DEFAULT_CLOSING = "Building something that has to keep working? Let’s talk.";

const sheet = (
  code: string,
  name: string,
  nav: NavKey | null,
  closing: string,
  showCodeInFooter = false,
  footerRule = true,
): SheetMeta => ({
  sheet: `${code} · ${name}`,
  code,
  nav,
  closing,
  showCodeInFooter,
  footerRule,
});

export function getSheetMeta(pathname: string): SheetMeta {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") return sheet("H-00", "Index", null, DEFAULT_CLOSING, true);
  if (path === "/about")
    return sheet(
      "A-00",
      "About",
      "about",
      "Want to compare notes on systems, or on salsa? Either works.",
      true,
      false,
    );
  if (path === "/works") return sheet("W-00", "Register", "work", DEFAULT_CLOSING, true);
  if (path.startsWith("/works/") && !path.startsWith("/works/publications"))
    return sheet("W-10", "Work", "work", DEFAULT_CLOSING);

  if (path === "/writing")
    return sheet("R-00", "Library", "writing", "Spotted a hole in an argument? Write to me.");
  if (path === "/works/publications")
    return sheet(
      "R-10",
      "Publications",
      "writing",
      "Something here worth a longer conversation? Write to me.",
    );
  if (path.startsWith("/works/publications/")) {
    const depth = path.split("/").length - 4; // 0 = publication root, >0 = a part within it
    return depth > 0
      ? sheet(
          "R-12",
          "Article",
          "writing",
          "Disagree with the argument? That is useful. Comment above, or write to me.",
        )
      : sheet(
          "R-11",
          "Publication",
          "writing",
          "Disagree with the argument? That is useful. Comment above, or write to me.",
        );
  }
  if (path === "/writing/articles")
    return sheet(
      "R-30",
      "Articles",
      "writing",
      "Found a part that should be a note, or a note that should be a part? Say so.",
    );
  if (path === "/writing/field-notes")
    return sheet(
      "R-20",
      "Notebook",
      "writing",
      "Have a note that should be a publication? Tell me which.",
    );
  if (path.startsWith("/writing/field-notes/"))
    return sheet(
      "R-21",
      "Field note",
      "writing",
      "Think this note is wrong? Tell me why: comment above, or write to me.",
    );
  if (path.startsWith("/writing"))
    return sheet("R-00", "Library", "writing", "Spotted a hole in an argument? Write to me.");

  // Pages without a sheet of their own (systems, research, changelog, ...)
  return sheet("X-00", "Archive", null, DEFAULT_CLOSING);
}
