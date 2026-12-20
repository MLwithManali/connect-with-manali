import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import {
  Inter,
  Space_Grotesk,
  Playfair_Display,
  JetBrains_Mono,
} from "next/font/google";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";

// ========================================
// WEBSITE IDENTITY
// ========================================

const SITE_URL =
  "https://connect-with-manali.vercel.app";

const SITE_NAME = "connectWithManali()";

const SITE_TITLE =
  "Manali Gandhi (Manali Modi) | AI Engineer & Full Stack Developer";

const SITE_DESCRIPTION =
  "Manali Gandhi (Manali Modi), AI Engineer and Full Stack Developer in Dubai, with an MSc in Artificial Intelligence from Heriot-Watt University.";

// ========================================
// PROFESSIONAL SOCIAL SHARING IMAGE
// ========================================

const SITE_IMAGE =
  `${SITE_URL}/images/og-image.jpg`;

const SITE_IMAGE_ALT =
  "Manali Gandhi's professional portfolio — AI Engineer and Full Stack Developer based in Dubai, UAE.";

// ========================================
// GLOBAL TYPOGRAPHY
// ========================================

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// ========================================
// RESPONSIVE VIEWPORT
// ========================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// ========================================
// WEBSITE METADATA AND SEARCH ENGINE SEO
// ========================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // Search engine identity

  title: SITE_TITLE,

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  // Website ownership and authorship

  authors: [
    {
      name: "Manali Gandhi",
      url: SITE_URL,
    },
  ],

  creator: "Manali Gandhi",

  publisher: "Manali Gandhi",

  // Canonical website URL

  alternates: {
    canonical: "/",
  },

  // ========================================
  // OPEN GRAPH
  // LinkedIn, WhatsApp and Facebook
  // ========================================

  openGraph: {
    title: SITE_TITLE,

    description: SITE_DESCRIPTION,

    url: SITE_URL,

    siteName: SITE_NAME,

    type: "website",

    locale: "en_US",

    images: [
      {
        url: SITE_IMAGE,

        width: 1200,

        height: 630,

        alt: SITE_IMAGE_ALT,

        type: "image/jpeg",
      },
    ],
  },

  // ========================================
  // X / TWITTER SOCIAL SHARING
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: SITE_TITLE,

    description: SITE_DESCRIPTION,

    images: [
      {
        url: SITE_IMAGE,

        alt: SITE_IMAGE_ALT,
      },
    ],
  },

  // ========================================
  // SEARCH ENGINE CRAWLING AND INDEXING
  // ========================================

  robots: {
    index: true,

    follow: true,

    googleBot: {
      index: true,

      follow: true,

      "max-image-preview": "large",

      "max-snippet": -1,

      "max-video-preview": -1,
    },
  },
};

// ========================================
// ROOT LAYOUT
// ========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${inter.variable}
          ${spaceGrotesk.variable}
          ${playfair.variable}
          ${jetbrains.variable}
          antialiased
        `}
      >
        {children}

        {/* Vercel Web Analytics */}
        <Analytics />

        {/* Vercel Website Performance Monitoring */}
        <SpeedInsights />
      </body>
    </html>
  );
}