import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

export default function SocialSidebar() {
  return (
    <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-0">
      <a
        href="https://wa.me/917204050204"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 transition-all duration-300 hover:pr-6"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className="w-6 h-6" />
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white p-3 transition-all duration-300 hover:pr-6"
        aria-label="Instagram"
      >
        <FaInstagram className="w-6 h-6" />
      </a>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 hover:bg-blue-700 text-white p-3 transition-all duration-300 hover:pr-6"
        aria-label="Facebook"
      >
        <FaFacebookF className="w-6 h-6" />
      </a>
    </div>
  );
}
