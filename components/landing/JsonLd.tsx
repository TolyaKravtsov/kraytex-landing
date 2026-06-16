const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://kraytex.com/#organization",
  name: "KRAYTEX VISION SYSTEMS AG",
  url: "https://kraytex.com",
  logo: "https://kraytex.com/logo.svg",
  description:
    "Industrial computer vision systems — defect detection, visual inspection, and object tracking deployed on-premise in 2–5 days.",
  email: "tolyakravtsov@kraytex.com",
  telephone: "+48500613730",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    name: "Anatoli Krautsou",
    telephone: "+48500613730",
    email: "tolyakravtsov@kraytex.com",
    areaServed: "Worldwide",
    availableLanguage: ["English", "Polish", "Russian"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Warsaw",
    addressCountry: "PL",
  },
  knowsAbout: [
    "Industrial Computer Vision",
    "Machine Vision Inspection",
    "Object Detection",
    "Defect Detection",
    "YOLOv8",
    "Computer Vision AI",
    "Automated Quality Control",
  ],
  sameAs: [
    "https://www.linkedin.com/company/kraytex",
    "https://github.com/kraytex",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://kraytex.com/#website",
  url: "https://kraytex.com",
  name: "KRAYTEX",
  publisher: { "@id": "https://kraytex.com/#organization" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://kraytex.com/#service",
  name: "Industrial Computer Vision Systems",
  provider: { "@id": "https://kraytex.com/#organization" },
  serviceType: "Computer Vision AI Deployment",
  description:
    "Custom-trained computer vision models for defect detection, automated inspection, object tracking, process monitoring, OCR label verification, and safety compliance — deployed on-premise in 2–5 days.",
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Computer Vision Solutions",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Defect & Anomaly Detection",
          description:
            "Models trained on your production line flag cracks, corrosion, and contamination at frame rate.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Automated Visual Inspection",
          description: "Replace manual QA sampling with 100% automated coverage — every unit, every shift.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Object & Asset Tracking",
          description:
            "Follow parts, vehicles, and inventory through facilities in real time with persistent IDs across cameras.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Process Monitoring",
          description:
            "Quantify throughput, cycle time, and dwell directly from existing camera feeds — no new sensors on the floor.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "OCR & Label Verification",
          description: "Read serials, lot codes, and labels at speed; catch mismatches before product leaves the dock.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Safety & PPE Compliance",
          description:
            "Detect missing equipment, restricted-zone entry, and unsafe behaviour with audit-ready event logs.",
        },
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does it take to deploy a custom computer vision system?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KRAYTEX deploys custom-trained computer vision models in 2–5 business days from receiving camera footage. The process: film your process with an existing IP camera → extract frames → annotate with Roboflow + SAM3 → train YOLOv8n on GPU (~30 min) → deploy on-premise via Docker Compose.",
      },
    },
    {
      "@type": "Question",
      name: "What types of defects can industrial computer vision detect?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Industrial computer vision can detect surface cracks, corrosion, contamination, dimensional deviations, missing components, label mismatches, and foreign objects on production lines — at frame rate with 24/7 coverage and no human fatigue.",
      },
    },
    {
      "@type": "Question",
      name: "Does the computer vision system require cloud connectivity?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. KRAYTEX systems are deployed entirely on-premise using Docker Compose. The model runs locally on your hardware using OpenCV and YOLO weights. Results are pushed to your existing ERP or dashboard via a local API — no cloud dependency or data leaving your facility.",
      },
    },
    {
      "@type": "Question",
      name: "What industries use industrial computer vision?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Industrial computer vision is used in manufacturing (defect detection, assembly verification), agriculture (produce counting, yield estimation), logistics (parcel damage, dock throughput), construction (PPE compliance, zone monitoring), retail (shelf stock, queue estimation), and pharmaceuticals (fill-level inspection, label verification).",
      },
    },
    {
      "@type": "Question",
      name: "What hardware is needed to run a computer vision inspection system?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KRAYTEX systems run on standard industrial hardware: an existing IP camera plus an on-premise server or industrial PC with sufficient CPU/GPU. No specialized cameras required — the model is trained on footage from whatever cameras you already have installed.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate are YOLOv8-based defect detection models?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "YOLOv8 models trained on production-specific data typically achieve 90–98% precision and recall on the target defect classes after 100 training epochs. Accuracy depends on data quality, lighting consistency, and defect variability — KRAYTEX tunes each model to your specific production conditions.",
      },
    },
  ],
};

const schemas = [organizationSchema, websiteSchema, serviceSchema, faqSchema];

export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />;
}
