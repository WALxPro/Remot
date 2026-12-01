import AboutHero from "@/components/website/sections/about/AboutHero";
import AboutUs from "@/components/website/sections/about/AboutUs";
import MissionVision from "@/components/website/sections/about/MissionVision";
import OurJourney from "@/components/website/sections/about/OurJourney";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export default function AboutPage() {
  return (
    <div className="about-background">
      <AboutHero />
      <AboutUs />
      <OurJourney/>
      <MissionVision/>
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}
