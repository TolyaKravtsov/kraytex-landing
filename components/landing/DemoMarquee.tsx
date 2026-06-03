import Image from "next/image";
import { getTranslations } from "next-intl/server";

const DEMO_IMAGES = [
  {
    src: "/demo/5f792ff00d38853b11fc0bc5_ag_deploy.webp",
    width: 1000,
    height: 800,
  },
  {
    src: "/demo/5f792ff0a47466e1de554a0c_ag_sort.webp",
    width: 1000,
    height: 800,
  },
  {
    src: "/demo/6758ba7dd8c9396cedb2f64c_img-maitenance-prediction.webp",
    width: 640,
    height: 360,
  },
  {
    src: "/demo/67fd73335934b33f643addfa_img-automotive-cut-outs.webp",
    width: 801,
    height: 450,
  },
  {
    src: "/demo/67fd73339805c1e7c9e74fd6_img-automotive-warning-label.webp",
    width: 800,
    height: 450,
  },
  {
    src: "/demo/684b0ab393090ea8cb1b7d50_analyze-displays.webp",
    width: 800,
    height: 450,
  },
  {
    src: "/demo/6862e514a3033ca74de8e8cc_img-monitor-real-time-events.webp",
    width: 800,
    height: 450,
  },
  {
    src: "/demo/686426cd9305ffbb482fcb40_img-steam-pipe.webp",
    width: 800,
    height: 450,
  },
] as const;

const DISPLAY_HEIGHT = 200;

export async function DemoMarquee() {
  const translations = await getTranslations("DemoMarquee");
  const imageAlts = translations.raw("images") as Array<{ alt: string }>;

  const imagesWithAlt = DEMO_IMAGES.map((image, index) => ({
    ...image,
    alt: imageAlts[index]?.alt ?? "",
    displayWidth: Math.round((image.width / image.height) * DISPLAY_HEIGHT),
  }));

  const doubledImages = [...imagesWithAlt, ...imagesWithAlt];

  return (
    <div
      style={{
        background: "var(--cv-bg)",
        borderTop: "1px solid var(--cv-border)",
        borderBottom: "1px solid var(--cv-border)",
        overflow: "hidden",
        maskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          animation: "cv-marquee 40s linear infinite",
          width: "max-content",
        }}
      >
        {doubledImages.map((image, imageIndex) => (
          <div
            key={imageIndex}
            style={{
              flexShrink: 0,
              margin: "12px 6px",
              borderRadius: "4px",
              overflow: "hidden",
              border: "1px solid var(--cv-border)",
            }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.displayWidth}
              height={DISPLAY_HEIGHT}
              style={{ display: "block" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
