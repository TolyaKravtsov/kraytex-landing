import { Nav } from "@/components/landing/Nav";
import { IntroSection } from "@/components/landing/IntroSection";
import { MarqueeStrip } from "@/components/landing/MarqueeStrip";
import { DemoMarquee } from "@/components/landing/DemoMarquee";
import { SolutionsSection } from "@/components/landing/SolutionsSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { DemoVideoSection } from "@/components/landing/DemoVideoSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { IndustriesSection } from "@/components/landing/IndustriesSection";
import { TechSection } from "@/components/landing/TechSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { FooterSection } from "@/components/landing/FooterSection";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: "68px" }}>
        <IntroSection />
        <DemoMarquee />
        <SolutionsSection />
        <StatsSection />
        <DemoVideoSection />
        <MarqueeStrip />
        <HowItWorksSection />
        <IndustriesSection />
        <TechSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
