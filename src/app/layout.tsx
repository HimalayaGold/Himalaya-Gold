import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Fonts are self-hosted from src/fonts, not fetched with next/font/google.
 * That version downloads them from Google during `next build`, so a blocked or
 * slow connection fails the whole build. Local files always work.
 *
 * `display: "swap"` shows a fallback font until ours loads, so text is never
 * invisible.
 */
const montserrat = localFont({
  src: "../fonts/montserrat-variable.woff2",
  // One variable file covers every weight from 100 to 900.
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
});

const amita = localFont({
  src: [
    { path: "../fonts/amita-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/amita-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-amita",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Himalaya Gold | Premium Rice",
  description: "Not Just Rice It's a Golden Experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${amita.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream-50 text-maroon-950">
        {/* Header and Footer live here so EVERY page gets them automatically.
            Pages only render their own <main> content. */}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
