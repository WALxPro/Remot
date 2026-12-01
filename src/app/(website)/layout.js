import { Navbar } from "@/components/website/layout/Navbar";
import { Footer } from "@/components/website/layout/Footer";
import { ContactPopupProvider } from "@/components/website/providers/ContactPopupProvider";

export default function WebsiteLayout({ children }) {
  return (
    <ContactPopupProvider>
      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </ContactPopupProvider>
  );
}