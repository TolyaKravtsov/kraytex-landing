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

// English uses root URL (no /en suffix); all other locales use /{locale}
function localeUrl(locale: string): string {
  return locale === "en" ? SITE_URL : `${SITE_URL}/${locale}`;
}

const hreflangAlternates = Object.fromEntries([
  ...routing.locales.map(locale => [locale, localeUrl(locale)]),
  ["x-default", SITE_URL],
]);

type LocaleMeta = { title: string; description: string; ogDescription: string; keywords: string[] };

const LOCALE_META: Record<string, LocaleMeta> = {
  en: {
    title: "KRAYTEX — Industrial Computer Vision Systems",
    description:
      "Custom industrial computer vision: defect detection, visual inspection, object tracking — deployed on your hardware in 2–5 days. Warsaw-based team.",
    ogDescription:
      "Replace manual inspection with AI-powered detection. Custom-trained YOLOv8 models deployed on your hardware in 2–5 days.",
    keywords: [
      "industrial computer vision",
      "computer vision outsourcing",
      "computer vision consulting",
      "machine vision integrator",
      "hire computer vision engineer",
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
    ],
  },
  de: {
    title: "KRAYTEX — Industrielle Computer-Vision-Systeme",
    description:
      "Maßgeschneiderte industrielle Computer Vision: Fehlererkennung, Sichtprüfung, Objektverfolgung — in 2–5 Tagen auf Ihrer Hardware eingesetzt. Team aus Warschau.",
    ogDescription:
      "Ersetzen Sie manuelle Inspektion durch KI-gestützte Erkennung. Individuell trainierte YOLOv8-Modelle, in 2–5 Tagen bei Ihnen installiert.",
    keywords: [
      "industrielle Computer Vision",
      "Computer Vision Outsourcing",
      "Computer Vision Beratung",
      "Maschinelles Sehen Dienstleister",
      "Bildverarbeitung Automatisierung",
      "automatische Fehlererkennung",
      "KI Qualitätskontrolle",
      "Sichtprüfung Automatisierung",
      "YOLOv8 Einsatz",
      "Objekterkennung Produktion",
      "On-Premise KI",
      "Kraytex",
    ],
  },
  es: {
    title: "KRAYTEX — Sistemas de Visión Artificial Industrial",
    description:
      "Visión artificial industrial personalizada: detección de defectos, inspección visual, seguimiento de objetos — implementado en su hardware en 2–5 días. Equipo en Varsovia.",
    ogDescription:
      "Reemplace la inspección manual con detección impulsada por IA. Modelos YOLOv8 entrenados a medida, implementados en su hardware en 2–5 días.",
    keywords: [
      "visión artificial industrial",
      "outsourcing visión por computadora",
      "consultoría visión artificial",
      "integrador de visión máquina",
      "detección automática de defectos",
      "automatización control de calidad IA",
      "inspección visual automatizada",
      "seguimiento de objetos IA",
      "YOLOv8 implementación",
      "detección de objetos fabricación",
      "IA on-premise",
      "Kraytex",
    ],
  },
  ru: {
    title: "KRAYTEX — Промышленные системы компьютерного зрения",
    description:
      "Промышленное компьютерное зрение под заказ: обнаружение дефектов, визуальный контроль, отслеживание объектов — развёртывание на вашем оборудовании за 2–5 дней. Команда из Варшавы.",
    ogDescription:
      "Замените ручной контроль ИИ-детекцией. Модели YOLOv8, обученные под ваш процесс, — развёртывание за 2–5 дней.",
    keywords: [
      "промышленное компьютерное зрение",
      "аутсорсинг компьютерное зрение",
      "консалтинг компьютерное зрение",
      "системы машинного зрения",
      "автоматический контроль качества ИИ",
      "обнаружение дефектов автоматизация",
      "визуальная инспекция производство",
      "YOLOv8 развёртывание",
      "обнаружение объектов на производстве",
      "локальное развёртывание ИИ",
      "Kraytex",
    ],
  },
  uk: {
    title: "KRAYTEX — Промислові системи комп'ютерного зору",
    description:
      "Промисловий комп'ютерний зір під замовлення: виявлення дефектів, візуальний контроль, відстеження об'єктів — розгортання на вашому обладнанні за 2–5 днів. Команда з Варшави.",
    ogDescription:
      "Замініть ручний контроль ІІ-детекцією. Моделі YOLOv8, навчені під ваш процес, — розгортання за 2–5 днів.",
    keywords: [
      "промисловий комп'ютерний зір",
      "аутсорсинг комп'ютерний зір",
      "консалтинг комп'ютерний зір",
      "системи машинного зору",
      "автоматичний контроль якості ШІ",
      "виявлення дефектів автоматизація",
      "візуальна інспекція виробництво",
      "YOLOv8 розгортання",
      "виявлення об'єктів на виробництві",
      "локальне розгортання ШІ",
      "Kraytex",
    ],
  },
  pl: {
    title: "KRAYTEX — Przemysłowe Systemy Wizji Komputerowej",
    description:
      "Przemysłowa wizja komputerowa na zamówienie: wykrywanie wad, inspekcja wizualna, śledzenie obiektów — wdrożone na Twoim sprzęcie w 2–5 dni. Zespół z Warszawy.",
    ogDescription:
      "Zastąp ręczną inspekcję detekcją opartą na AI. Modele YOLOv8 trenowane pod Twój proces — wdrożenie w 2–5 dni.",
    keywords: [
      "przemysłowa wizja komputerowa",
      "outsourcing computer vision",
      "konsulting wizja komputerowa",
      "integrator systemów wizyjnych",
      "automatyczne wykrywanie wad",
      "automatyczna kontrola jakości AI",
      "inspekcja wizualna automatyzacja",
      "śledzenie obiektów AI",
      "YOLOv8 wdrożenie",
      "detekcja obiektów produkcja",
      "AI on-premise",
      "Kraytex",
    ],
  },
};

export function buildLocaleMetadata(locale: string): Metadata {
  const meta = LOCALE_META[locale] ?? LOCALE_META.en;
  const canonicalUrl = localeUrl(locale);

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
      default: meta.title,
      template: `%s | KRAYTEX`,
    },
    description: meta.description,
    keywords: meta.keywords,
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
      title: meta.title,
      description: meta.ogDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: meta.title,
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
      title: meta.title,
      description: meta.ogDescription,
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
