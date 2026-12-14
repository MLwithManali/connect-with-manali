import type { Metadata } from "next";

import {
  Inter,
  Space_Grotesk,
  Playfair_Display,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

// Website identity

const SITE_NAME = "connectWithManali()";

const SITE_TITLE =
  "Manali Gandhi | AI Engineer & Full Stack Developer | Dubai";

const SITE_DESCRIPTION =
  "Meet Manali Gandhi, a Dubai-based AI engineer and full stack developer. Explore her experience, projects, research, CV and interactive AI career assistant.";

// Global typography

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

// Website metadata and social sharing

export const metadata: Metadata = {
  title: SITE_TITLE,

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  authors: [
    {
      name: "Manali Gandhi",
    },
  ],

  creator: "Manali Gandhi",

  // LinkedIn, WhatsApp and other social platforms

  openGraph: {
    title: SITE_TITLE,

    description: SITE_DESCRIPTION,

    siteName: SITE_NAME,

    type: "website",

    locale: "en_US",
  },

  // X / Twitter sharing

  twitter: {
    card: "summary",

    title: SITE_TITLE,

    description: SITE_DESCRIPTION,
  },

  // Search engine indexing

  robots: {
    index: true,

    follow: true,
  },
};

// Root layout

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

      </body>

    </html>
  );
}