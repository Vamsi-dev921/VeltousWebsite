import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://veltous.com";
const SITE_TITLE = "Veltous | Software Infrastructure, Financial Ledgers & AI Systems";
const SITE_DESCRIPTION =
  "Veltous LLC builds reliable software infrastructure and developer education: Chitty Manager for rotating savings ledgers, AI Inference Engineering at learn.veltous.com, and Veltous Scorekeeper.";

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Veltous",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Veltous",
  keywords: [
    "Veltous",
    "Veltous LLC",
    "Chitty Manager",
    "chit fund software",
    "rotating savings ledger",
    "chit payout calculator",
    "AI Inference Engineering",
    "LLM inference guide",
    "KV cache",
    "continuous batching",
    "paged attention",
    "learn.veltous.com",
    "Veltous Scorekeeper",
    "software architecture",
    "systems engineering",
  ],
  authors: [{ name: "Veltous LLC", url: SITE_URL }],
  creator: "Veltous LLC",
  publisher: "Veltous LLC",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "Veltous",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Veltous LLC",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      email: "hello@veltous.com",
      sameAs: ["https://github.com/Vamsi-dev921"],
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Veltous",
      inLanguage: "en-US",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "ItemList",
      name: "Veltous Products & Resources",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "Chitty Manager",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web, iOS, Android",
            url: "https://chitty.veltous.com/",
            description:
              "Transparent rotating savings and chit fund operating system with double-entry accounting, member passbooks, and draw schedules.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "WebApplication",
            name: "Chit Fund Payout & Dividend Calculator",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            url: "https://chitty.veltous.com/calculator",
            description:
              "Interactive calculator for modeling chit fund payouts, foreman commissions, dividends, and monthly contributions.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Course",
            name: "AI Inference Engineering",
            url: "https://learn.veltous.com/",
            isAccessibleForFree: true,
            educationalLevel: "Beginner to Advanced",
            inLanguage: "en-US",
            provider: { "@id": `${SITE_URL}/#organization` },
            description:
              "Interactive 29-lesson course explaining how LLMs and AI models run in production: tokens, KV cache, quantization, continuous batching, paged attention, speculative decoding, and serving metrics.",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareApplication",
            name: "Veltous Scorekeeper",
            applicationCategory: "GameApplication",
            operatingSystem: "iOS",
            url: "https://scorekeeper.veltous.com/",
            description:
              "Universal competitive scoring engine built for fast, configurable match tracking on iOS.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased font-sans bg-veltous-bg text-zinc-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
