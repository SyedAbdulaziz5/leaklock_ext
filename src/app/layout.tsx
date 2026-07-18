import type { Metadata, Viewport } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const siteUrl = siteConfig.url;
const title = "LeakLock — Stop credential leaks before you paste them";
const description =
  "LeakLock is an open-source, local-first Chrome extension that catches AWS keys, GitHub tokens, JWTs, and database URLs before you paste them into ChatGPT, Slack, or GitHub. Zero telemetry, zero network requests.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · LeakLock",
  },
  description,
  keywords: [
    "credential leak prevention",
    "clipboard security",
    "chrome extension",
    "secret detection",
    "AWS key leak",
    "GitHub token leak",
    "DLP",
    "open source security",
    "developer tools",
    "privacy extension",
  ],
  authors: [{ name: "LeakLock" }],
  creator: "LeakLock",
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "LeakLock",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#e9ebe3",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LeakLock",
  applicationCategory: "BrowserApplication",
  operatingSystem: "Chrome",
  description,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  license: "https://opensource.org/licenses/MIT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-paper-bg text-paper-ink font-body">
        <svg
          aria-hidden
          style={{ position: "absolute", width: 0, height: 0 }}
        >
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.02 0"
            />
          </filter>
        </svg>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-sm focus:bg-paper-ink focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-paper-bg"
        >
          Skip to content
        </a>
        <TooltipProvider delay={150}>{children}</TooltipProvider>
      </body>
    </html>
  );
}
