import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://kraytex.com";

const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  es: "es_ES",
  de: "de_DE",
  uk: "uk_UA",
  ru: "ru_RU",
  pl: "pl_PL",
};

const hreflangAlternates = Object.fromEntries([
  ...routing.locales.map(locale => [locale, `${SITE_URL}/${locale}`]),
  ["x-default", SITE_URL],
]);

export function buildLocaleMetadata(locale: string): Metadata {
  const canonicalUrl = `${SITE_URL}/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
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
      locale: OG_LOCALE[locale] ?? "en_US",
      alternateLocale: routing.locales.filter(l => l !== locale).map(l => OG_LOCALE[l] ?? l),
      url: canonicalUrl,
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
      videos: [
        {
          url: `${SITE_URL}/demo/demo-screen.mp4`,
          width: 1280,
          height: 720,
          type: "video/mp4",
        },
        {
          url: `${SITE_URL}/demo/demo-lemon.mp4`,
          width: 540,
          height: 960,
          type: "video/mp4",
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
      canonical: canonicalUrl,
      languages: hreflangAlternates,
    },
    category: "technology",
    other: {
      "llms-txt": `${SITE_URL}/llms.txt`,
    },
  };
}
