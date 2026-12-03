import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CrayonFilterDefs } from "@/components/motion/CrayonIcons";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { AskVibeySection } from "@/components/sections/AskVibeySection";
import { CanvaVideosSection } from "@/components/sections/CanvaVideosSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { EveningTimelineSection } from "@/components/sections/EveningTimelineSection";
import { ExploreSection } from "@/components/sections/ExploreSection";
import { FamilyOrbitSection } from "@/components/sections/FamilyOrbitSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PlansSection } from "@/components/sections/PlansSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { SaveTheDateSection } from "@/components/sections/SaveTheDateSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { ThemeCatalogSection } from "@/components/sections/ThemeCatalogSection";
import { TryItSection } from "@/components/sections/TryItSection";
import { WeddingPlannerSection } from "@/components/sections/WeddingPlannerSection";
import { FONT_VAR_CLASSES } from "@/data/site-data";

export default function HomePage() {
  return (
    <div className={`nv ${FONT_VAR_CLASSES}`} id="nv">
      <CrayonFilterDefs />
      <SiteHeader isHome />
      <main className="nv-page">
        <ScrollThread />
        <HeroSection />
        <ExploreSection />
        <ThemeCatalogSection />
        <TryItSection />
        <FamilyOrbitSection />
        <EveningTimelineSection />
        <ReviewsSection />
        <PlansSection />
        <WeddingPlannerSection />
        <SaveTheDateSection />
        <CanvaVideosSection />
        <StudioSection />
        <AskVibeySection />
        <ClosingCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
