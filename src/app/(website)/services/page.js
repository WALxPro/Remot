import { HowWeWork } from "@/components/website/sections/service/HowWeWork";
import { OurServices } from "@/components/website/sections/service/OurServices";
import { ServiceHero } from "@/components/website/sections/service/ServiceHero";
import { ServicesShowcase } from "@/components/website/sections/service/ServicesShowcase";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { HeroWithForm } from "@/components/website/shared/HeroWithForm";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export default function ServicesPage() {
  return (
    <div className="service-background">
      {/* <ServiceHero/> */}
      <HeroWithForm/>
      <ServicesShowcase/>
      <OurServices/>
      <HowWeWork/>
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}


