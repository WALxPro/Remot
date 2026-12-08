
import { PortfolioHero } from "@/components/website/sections/portfolio/PortfolioHero";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";
import { FeaturedWork } from "@/components/website/sections/portfolio/FeaturedWork";
import { PortfolioShowcase } from "@/components/website/sections/portfolio/PortfolioShowcase";

export const metadata = {
  title: "Portfolio",

  description:
    "Explore Studio Remot's creative portfolio featuring branding, graphic design, web development, and digital projects.",

  openGraph: {
    title: "Portfolio | Studio Remot",
    description:
      "Discover our featured projects and explore how Studio Remot brings creative ideas to life.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Portfolio | Studio Remot",
    description:
      "Explore our creative work, featured projects, and digital design portfolio.",
  },
};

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
