import { useState, useEffect } from "react";
import { CloudSun, Menu, X, Phone } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location === path;
  
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className={`bg-white fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-xl' : 'shadow-lg'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center" data-testid="logo">
            <CloudSun className="text-solar-green text-2xl mr-3" />
            <span className="text-xl font-bold text-gray-800">Kanaka Enterprises</span>
          </div>

          {/* Phone Number - Center */}
          <div className="hidden md:flex items-center">
            <a 
              href="tel:7204050204" 
              className="flex items-center gap-2 text-solar-green font-semibold hover:text-green-600 transition-colors duration-200"
              data-testid="header-phone"
            >
              <Phone className="w-5 h-5" />
              <span className="text-lg">7204050204</span>
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" onClick={closeMobileMenu}>
                <span className={`relative font-medium px-3 py-2 transition-colors duration-300 group ${
                  isActive('/') ? 'text-solar-green' : 'text-gray-700 hover:text-solar-green'
                }`} data-testid="nav-home">
                  Home
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-solar-green transform origin-center transition-transform duration-300 ${
                    isActive('/') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </span>
              </Link>
              <Link href="/products" onClick={closeMobileMenu}>
                <span className={`relative font-medium px-3 py-2 transition-colors duration-300 group ${
                  isActive('/products') ? 'text-solar-green' : 'text-gray-700 hover:text-solar-green'
                }`} data-testid="nav-products">
                  Products
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-solar-green transform origin-center transition-transform duration-300 ${
                    isActive('/products') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </span>
              </Link>
              <Link href="/about" onClick={closeMobileMenu}>
                <span className={`relative font-medium px-3 py-2 transition-colors duration-300 group ${
                  isActive('/about') ? 'text-solar-green' : 'text-gray-700 hover:text-solar-green'
                }`} data-testid="nav-about">
                  About
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-solar-green transform origin-center transition-transform duration-300 ${
                    isActive('/about') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </span>
              </Link>
              <Link href="/contact" onClick={closeMobileMenu}>
                <span className={`relative font-medium px-3 py-2 transition-colors duration-300 group ${
                  isActive('/contact') ? 'text-solar-green' : 'text-gray-700 hover:text-solar-green'
                }`} data-testid="nav-contact">
                  Contact
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-solar-green transform origin-center transition-transform duration-300 ${
                    isActive('/contact') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </span>
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-solar-green hover:bg-solar-green/10 transition-all duration-300 rounded-md transform hover:scale-110"
              data-testid="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      <div className={`md:hidden bg-white border-t border-gray-200 ${isMobileMenuOpen ? 'block' : 'hidden'}`} data-testid="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {/* Mobile Phone Number */}
          <a 
            href="tel:7204050204" 
            className="flex items-center gap-2 px-3 py-2 text-solar-green font-semibold"
            data-testid="mobile-header-phone"
          >
            <Phone className="w-5 h-5" />
            <span>7204050204</span>
          </a>
          <div className="border-b border-gray-200 my-2"></div>
          <Link href="/" onClick={closeMobileMenu}>
            <span className={`block w-full text-left px-3 py-2 hover:bg-solar-green/10 transition-all duration-300 rounded-md transform hover:translate-x-2 ${
              isActive('/') ? 'text-solar-green bg-solar-green/5' : 'text-gray-700 hover:text-solar-green'
            }`} data-testid="mobile-nav-home">
              Home
            </span>
          </Link>
          <Link href="/products" onClick={closeMobileMenu}>
            <span className={`block w-full text-left px-3 py-2 hover:bg-solar-green/10 transition-all duration-300 rounded-md transform hover:translate-x-2 ${
              isActive('/products') ? 'text-solar-green bg-solar-green/5' : 'text-gray-700 hover:text-solar-green'
            }`} data-testid="mobile-nav-products">
              Products
            </span>
          </Link>
          <Link href="/about" onClick={closeMobileMenu}>
            <span className={`block w-full text-left px-3 py-2 hover:bg-solar-green/10 transition-all duration-300 rounded-md transform hover:translate-x-2 ${
              isActive('/about') ? 'text-solar-green bg-solar-green/5' : 'text-gray-700 hover:text-solar-green'
            }`} data-testid="mobile-nav-about">
              About
            </span>
          </Link>
          <Link href="/contact" onClick={closeMobileMenu}>
            <span className={`block w-full text-left px-3 py-2 hover:bg-solar-green/10 transition-all duration-300 rounded-md transform hover:translate-x-2 ${
              isActive('/contact') ? 'text-solar-green bg-solar-green/5' : 'text-gray-700 hover:text-solar-green'
            }`} data-testid="mobile-nav-contact">
              Contact
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
