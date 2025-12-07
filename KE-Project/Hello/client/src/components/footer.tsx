import { CloudSun, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4" data-testid="footer-logo">
              <CloudSun className="text-solar-green text-2xl mr-3" />
              <span className="text-xl font-bold">SolarTech Solutions</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md" data-testid="footer-description">
              Leading the renewable energy revolution with professional solar installations, innovative products, and exceptional customer service.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                data-testid="link-facebook"
              >
                <Facebook className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                data-testid="link-twitter"
              >
                <Twitter className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                data-testid="link-linkedin"
              >
                <Linkedin className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                data-testid="link-instagram"
              >
                <Instagram className="text-xl" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-quick-links-title">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                  data-testid="footer-link-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                  data-testid="footer-link-services"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                  data-testid="footer-link-products"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                  data-testid="footer-link-about"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('calculator')}
                  className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                  data-testid="footer-link-calculator"
                >
                  Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-solar-green transition-colors duration-200"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-services-title">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-solar-green transition-colors duration-200" data-testid="footer-service-panels">
                  Solar Panel Installation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-solar-green transition-colors duration-200" data-testid="footer-service-water">
                  Solar Water Heating
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-solar-green transition-colors duration-200" data-testid="footer-service-lighting">
                  Solar Lighting
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-solar-green transition-colors duration-200" data-testid="footer-service-maintenance">
                  Maintenance
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-solar-green transition-colors duration-200" data-testid="footer-service-consultation">
                  Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300" data-testid="footer-copyright">
          <p>&copy; 2024 SolarTech Solutions. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
