const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://kraytex.io/#organization",
  name: "KRAYTEX VISION SYSTEMS AG",
  url: "https://kraytex.io",
  logo: "https://kraytex.io/logo.svg",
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
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://kraytex.io/#website",
  url: "https://kraytex.io",
  name: "KRAYTEX",
  publisher: { "@id": "https://kraytex.io/#organization" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://kraytex.io/#service",
  name: "Industrial Computer Vision Systems",
  provider: { "@id": "https://kraytex.io/#organization" },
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
          description:
            "Replace manual QA sampling with 100% automated coverage — every unit, every shift.",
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
          description:
            "Read serials, lot codes, and labels at speed; catch mismatches before product leaves the dock.",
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

const schemas = [organizationSchema, websiteSchema, serviceSchema];

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
