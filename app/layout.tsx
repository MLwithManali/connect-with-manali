import type { Metadata } from "next";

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
  "Explore the professional portfolio of Manali Gandhi, also known as Manali Modi, a Dubai-based AI Engineer and Full Stack Developer with an MSc in Artificial Intelligence from Heriot-Watt University. Discover her experience, technical skills, projects, research and interactive AI assistant.";

// ========================================
// PROFESSIONAL SOCIAL SHARING IMAGE
// ========================================

const SITE_IMAGE =
  `${SITE_URL}/images/og-image.jpg`;

const SITE_IMAGE_ALT =
  "Manali Gandhi — Full Stack Developer and AI Engineer based in Dubai, United Arab Emirates.";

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
// SEO AND WEBSITE METADATA
// ========================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // Google search title and description

  title: SITE_TITLE,

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  // Website author

  authors: [
    {
      name: "Manali Gandhi",
      url: SITE_URL,
    },
  ],

  creator: "Manali Gandhi",

  publisher: "Manali Gandhi",

  // Official website URL

  alternates: {
    canonical: "/",
  },

  // ========================================
  // OPEN GRAPH — LINKEDIN, WHATSAPP, FACEBOOK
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
  // X / TWITTER SHARING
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
  // GOOGLE SEARCH ENGINE INDEXING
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
  children: React.ReactNode;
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