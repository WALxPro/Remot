// import { ServiceHero } from "@/components/website/sections/service/ServiceHero";
import { HowWeWork } from "@/components/website/sections/service/HowWeWork";
import { OurServices } from "@/components/website/sections/service/OurServices";
import { ServicesShowcase } from "@/components/website/sections/service/ServicesShowcase";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { HeroWithForm } from "@/components/website/shared/HeroWithForm";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export const metadata = {
  title: "Creative & Digital Services",

  description:
    "Explore Studio Remot's creative and digital services, including branding, graphic design, illustration, web development, and mobile app development.",

  openGraph: {
    title: "Creative & Digital Services | Studio Remot",
    description:
      "Discover creative, design, and development services tailored to your business needs.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Creative & Digital Services | Studio Remot",
    description:
      "Explore professional branding, design, development, and creative digital services.",
  },
};

export default function ServicesPage() {
  return (
    <div className="service-background">
      {/* <ServiceHero/> */}
      <HeroWithForm />
      <ServicesShowcase />
      <OurServices />
      <HowWeWork />
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}


