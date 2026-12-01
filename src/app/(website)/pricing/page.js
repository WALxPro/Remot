import {PricingHero} from "@/components/website/sections/pricing/PricingHero";
import { PricingPageSection } from "@/components/website/sections/pricing/PricingPageSection";
import { SpecificServices } from "@/components/website/sections/pricing/SpecificServices";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export default function PricingPage() {
  return (
    <div className="pricing-background">
      <PricingHero />
      <PricingPageSection/>
      <SpecificServices />
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}
