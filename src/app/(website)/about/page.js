
import AboutHero from "@/components/website/sections/about/AboutHero";
import AboutUs from "@/components/website/sections/about/AboutUs";
import MissionVision from "@/components/website/sections/about/MissionVision";
import OurJourney from "@/components/website/sections/about/OurJourney";
import { ContactSection } from "@/components/website/shared/ContactSection";
import { FaqSection } from "@/components/website/shared/FaqSection";
import { NewsletterSection } from "@/components/website/shared/NewsletterSection";
import { StudioBanner } from "@/components/website/shared/StudioBanner";

export const metadata = {
  title: "About Us",

  description:
    "Discover Studio Remot's story, mission, vision, and creative approach to branding, design, development, and digital solutions.",

  openGraph: {
    title: "About Us | Studio Remot",
    description:
      "Learn about our journey, creative philosophy, and mission to deliver digital solutions without borders.",
    type: "website",
    siteName: "Studio Remot",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "About Us | Studio Remot",
    description:
      "Discover the story, mission, and creative vision behind Studio Remot.",
  },
};

export default function AboutPage() {
  return (
    <div className="about-background">
      <AboutHero />
      <AboutUs />
      <OurJourney />
      <MissionVision />
      <StudioBanner />
      <FaqSection />
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}
