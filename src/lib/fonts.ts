import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google";

/**
 * Three type voices, each doing only its own job.
 *
 * - Newsreader: headings, prose, quotes. The argument, in prose.
 * - IBM Plex Mono: labels, sheet codes, specs. The instrument-reading register.
 * - Inter: UI chrome and body copy.
 *
 * Their CSS variables are applied on <html> in the root layout and mapped to
 * the `font-serif`, `font-mono` and `font-sans` utilities in globals.css.
 */
export const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
