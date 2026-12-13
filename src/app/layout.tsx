import type { Metadata } from "next";
import { openGraph } from "@/lib/og/metadata";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeaderProvider } from "@/components/layout/HeaderContext";
import { inter, plexMono, serif } from "@/lib/fonts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shreyas Agarwal | Data & Systems Engineer",
    template: "%s | Shreyas Agarwal",
  },
  description: SITE_DESCRIPTION,
  openGraph: openGraph({}),
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${serif.variable} ${plexMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${SITE_NAME}: writing`}
          href="/feed.xml"
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Analytics />
        <SpeedInsights />
        <HeaderProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </HeaderProvider>
      </body>
    </html>
  );
}
