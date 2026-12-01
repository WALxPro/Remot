import { HomeAbout } from "@/components/website/sections/home/HomeAbout";
import { HomeHero } from "@/components/website/sections/home/HomeHero";
import { HomeServices } from "@/components/website/sections/home/HomeServices";
import { ServiceShowcase } from "@/components/website/sections/home/ServiceShowcase";
import { WhyWorkWithUs } from "@/components/website/sections/home/WhyWorkWithUs";
import { PortfolioShowcase } from "@/components/website/sections/home/PortfolioShowcase";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { ClientsSection } from "@/components/website/sections/home/ClientsSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";
import { CreativeSection } from "@/components/website/sections/home/CreativeSection";
import { HomePricingSection } from "@/components/website/sections/home/HomePricingSection";

export default function Home() {
  return (
    <div className="home-background">
      <HomeHero />
      <HomeServices />
      <HomeAbout />
      <WhyWorkWithUs />
      <ServiceShowcase />
      <StudioBanner />
      <PortfolioShowcase />
      <CreativeSection />
      <ClientsSection />
      <HomePricingSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
