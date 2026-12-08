
import { PricingHero } from "@/components/website/sections/pricing/PricingHero";
import { PricingPageSection } from "@/components/website/sections/pricing/PricingPageSection";
import { SpecificServices } from "@/components/website/sections/pricing/SpecificServices";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export const metadata = {
  title: "Pricing & Packages",

  description:
    "Explore Studio Remot's creative and digital service packages, including branding, graphic design, web development, and tailored project solutions.",

  openGraph: {
    title: "Pricing & Packages | Studio Remot",
    description:
      "Explore our creative service packages and find the right digital solutions for your business.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Pricing & Packages | Studio Remot",
    description:
      "Discover creative and digital service packages from Studio Remot.",
  },
};

export default function PricingPage() {
  return (
    <div className="pricing-background">
      <PricingHero />
      <PricingPageSection />
      <SpecificServices />
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}
