import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { JsonLd } from "@/components/landing/JsonLd";
import "../globals.css";

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://kraytex.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KRAYTEX — Industrial Computer Vision Systems",
    template: "%s | KRAYTEX",
  },
  description:
    "Custom industrial computer vision: defect detection, visual inspection, object tracking — deployed on your hardware in 2–5 days. Warsaw-based team.",
  keywords: [
    "industrial computer vision",
    "automated defect detection",
    "machine vision inspection",
    "automated quality control",
    "YOLOv8 deployment",
    "computer vision AI",
    "object detection manufacturing",
    "visual inspection automation",
    "PPE compliance detection",
    "on-premise AI deployment",
    "computer vision systems",
    "industrial automation AI",
    "Kraytex",
    "Kraytex computer vision",
  ],
  authors: [{ name: "KRAYTEX VISION SYSTEMS AG", url: SITE_URL }],
  creator: "KRAYTEX VISION SYSTEMS AG",
  publisher: "KRAYTEX VISION SYSTEMS AG",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "KRAYTEX",
    title: "KRAYTEX — Industrial Computer Vision Systems",
    description:
      "Replace manual inspection with AI-powered detection. Custom-trained YOLOv8 models deployed on your hardware in 2–5 days.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KRAYTEX — Industrial Computer Vision Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KRAYTEX — Industrial Computer Vision Systems",
    description:
      "Replace manual inspection with AI-powered detection. Custom-trained YOLOv8 models deployed on your hardware in 2–5 days.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [{ url: "/mark.svg", type: "image/svg+xml" }],
    shortcut: "/mark.svg",
    apple: "/mark.svg",
  },
  category: "technology",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${newsreader.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body>
        <JsonLd />
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
