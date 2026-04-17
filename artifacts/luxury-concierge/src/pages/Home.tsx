import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DualExpertiseSection from "@/components/DualExpertiseSection";
import ServicesSection from "@/components/ServicesSection";
import CorporateSection from "@/components/CorporateSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#1B2A20] overflow-x-hidden selection:bg-gold/30 selection:text-white">
      <Navbar />
      <HeroSection />
      <DualExpertiseSection />
      <ServicesSection />
      <CorporateSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
