import ContactHero from "@/components/website/sections/contact/ContactHero";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export default function ContactPage() {
  return (
    <div className="contact-background">
      <ContactHero />
      <ContactSection />
      <StudioBanner/>
      <FaqSection />   
      <NewsletterSection/>  
    </div>
  );
}
