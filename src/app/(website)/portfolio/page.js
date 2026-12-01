import { PortfolioHero } from "@/components/website/sections/portfolio/PortfolioHero";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";
import { FeaturedWork } from "@/components/website/sections/portfolio/FeaturedWork";
import { PortfolioShowcase } from "@/components/website/sections/portfolio/PortfolioShowcase";
export default function PortfolioPage() {
  return (
    <div className="portfolio-background">
      <PortfolioHero />
      <FeaturedWork />
      <PortfolioShowcase />
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}
