import type { Metadata, Viewport } from "next";
import { Anton, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import { site } from "@/data/site";
import { siteName } from "@/lib/seo";

import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: siteName, template: `%s | ${site.name}` },
  applicationName: siteName,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  verification: googleVerification ? { google: googleVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${jakarta.variable} ${grotesk.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        {/* Background ambient glow & grid */}
        <div className="ambient-glow glow-top-left" aria-hidden="true" />
        <div className="ambient-glow glow-bottom-right" aria-hidden="true" />
        <div className="grid-overlay" aria-hidden="true" />

        {children}
      </body>
    </html>
  );
}
