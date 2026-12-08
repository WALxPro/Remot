
import ContactHero from "@/components/website/sections/contact/ContactHero";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export const metadata = {
  title: "Contact Us",

  description:
    "Get in touch with Studio Remot to discuss your branding, graphic design, web development, and creative digital projects.",

  openGraph: {
    title: "Contact Us | Studio Remot",
    description:
      "Have a project in mind? Connect with Studio Remot to discuss your creative and digital needs.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Contact Us | Studio Remot",
    description:
      "Connect with Studio Remot and let's bring your creative ideas to life.",
  },
};

export default function ContactPage() {
  return (
    <div className="contact-background">
      <ContactHero />
      <ContactSection />
      <StudioBanner />
      <FaqSection />
      <NewsletterSection />
    </div>
  );
}
