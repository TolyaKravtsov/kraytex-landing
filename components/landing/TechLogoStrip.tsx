"use client";

import { useTranslations } from "next-intl";
import { type IconType } from "react-icons";
import {
  SiPython,
  SiUltralytics,
  SiRoboflow,
  SiOpencv,
  SiFastapi,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGooglecolab,
} from "react-icons/si";
import { LogoLoop } from "@/components/ui/LogoLoop";

const ICON_MAP: Record<string, IconType> = {
  Python: SiPython,
  Ultralytics: SiUltralytics,
  Roboflow: SiRoboflow,
  OpenCV: SiOpencv,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Docker: SiDocker,
  "Google Colab": SiGooglecolab,
};

export function TechLogoStrip() {
  const translations = useTranslations("Tech");
  const items = translations.raw("stack.items") as string[];

  const logos = items
    .filter((name: string) => !!ICON_MAP[name])
    .map((name: string) => {
      const Icon = ICON_MAP[name];
      return {
        node: (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "var(--cv-panel-mid)",
              whiteSpace: "nowrap" as const,
            }}
          >
            <Icon
              size={17}
              style={{ color: "var(--cv-panel-faint)", flexShrink: 0 }}
            />
            {name}
          </span>
        ),
      };
    });

  return (
    <div
      style={{
        borderTop: "1px solid var(--cv-panel-border)",
        paddingTop: "32px",
        overflow: "hidden",
      }}
    >
      <LogoLoop
        logos={logos}
        speed={50}
        gap={48}
        logoHeight={22}
        fadeOut
        fadeOutColor="var(--cv-panel-bg)"
        pauseOnHover
        ariaLabel={translations("stack.ariaLabel")}
      />
    </div>
  );
}
