import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ContactSection from "@/components/contact-section";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-solar-green to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="contact-title">
            Get In Touch
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto" data-testid="contact-description">
            Ready to start your solar journey? Contact us today for a free consultation and personalized quote.
          </p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="py-16">
        <ContactSection />
      </div>

      <Footer />
    </div>
  );
}