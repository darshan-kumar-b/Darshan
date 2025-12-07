import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import ProductShowcase from "@/components/product-showcase";
import WhySolarSection from "@/components/why-solar-section";
import AboutSection from "@/components/about-section";
import SolarCalculator from "@/components/solar-calculator";
import TechnologySection from "@/components/technology-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import SocialSidebar from "@/components/social-sidebar";

export default function Home() {
  return (
    <div className="font-inter bg-gray-50">
      <Navigation />
      <SocialSidebar />
      <HeroSection />
      <ServicesSection />
      <ProductShowcase />
      <WhySolarSection />
      <AboutSection />
      <SolarCalculator />
      <TechnologySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
