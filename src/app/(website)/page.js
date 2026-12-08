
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

export const metadata = {
  title: {
    absolute: "Studio Remot | Creative & Digital Agency",
  },
  description:
    "Studio Remot delivers branding, graphic design, web development, and creative digital solutions to help businesses grow beyond borders.",

  openGraph: {
    title: "Studio Remot | Creative & Digital Agency",
    description:
      "Discover creative and digital solutions designed to help your business stand out. Creativity has no borders.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Studio Remot | Creative & Digital Agency",
    description:
      "Branding, design, development, and creative digital solutions without borders.",
  },
};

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
