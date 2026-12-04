import dynamic from "next/dynamic";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CrayonFilterDefs } from "@/components/motion/CrayonIcons";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { ExploreSection } from "@/components/sections/ExploreSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { FONT_VAR_CLASSES } from "@/data/site-data";

// Lazy-split below-the-fold client section JS chunks while keeping full SSR HTML for instant load
const ThemeCatalogSection = dynamic(() =>
  import("@/components/sections/ThemeCatalogSection").then((m) => m.ThemeCatalogSection)
);
const TryItSection = dynamic(() =>
  import("@/components/sections/TryItSection").then((m) => m.TryItSection)
);
const FamilyOrbitSection = dynamic(() =>
  import("@/components/sections/FamilyOrbitSection").then((m) => m.FamilyOrbitSection)
);
const EveningTimelineSection = dynamic(() =>
  import("@/components/sections/EveningTimelineSection").then((m) => m.EveningTimelineSection)
);
const ReviewsSection = dynamic(() =>
  import("@/components/sections/ReviewsSection").then((m) => m.ReviewsSection)
);
const PlansSection = dynamic(() =>
  import("@/components/sections/PlansSection").then((m) => m.PlansSection)
);
const WeddingPlannerSection = dynamic(() =>
  import("@/components/sections/WeddingPlannerSection").then((m) => m.WeddingPlannerSection)
);
const SaveTheDateSection = dynamic(() =>
  import("@/components/sections/SaveTheDateSection").then((m) => m.SaveTheDateSection)
);
const CanvaVideosSection = dynamic(() =>
  import("@/components/sections/CanvaVideosSection").then((m) => m.CanvaVideosSection)
);
const StudioSection = dynamic(() =>
  import("@/components/sections/StudioSection").then((m) => m.StudioSection)
);
const AskVibeySection = dynamic(() =>
  import("@/components/sections/AskVibeySection").then((m) => m.AskVibeySection)
);
const ClosingCtaSection = dynamic(() =>
  import("@/components/sections/ClosingCtaSection").then((m) => m.ClosingCtaSection)
);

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
