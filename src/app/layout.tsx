import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeaderProvider } from "@/components/layout/HeaderContext";
import { inter, plexMono, serif } from "@/lib/fonts";

export const metadata: Metadata = {
  title: {
    default: "Shreyas Agarwal | Data & Systems Engineer",
    template: "%s | Shreyas Agarwal",
  },
  description:
    "Portfolio and research archive of Shreyas Agarwal, specializing in data systems, operational architecture, and backend engineering.",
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
