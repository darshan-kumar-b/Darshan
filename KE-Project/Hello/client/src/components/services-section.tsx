import { CloudSun, Droplets, Lightbulb, Check } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: <CloudSun className="text-solar-green text-4xl mb-6" />,
      title: "Solar Panel Installation",
      description: "Professional rooftop solar panel systems designed to maximize energy production and savings for your home.",
      features: [
        "High-efficiency panels",
        "25-year warranty",
        "Professional installation"
      ]
    },
    {
      icon: <Droplets className="text-solar-blue text-4xl mb-6" />,
      title: "Solar Water Heating",
      description: "Efficient solar water heating systems that reduce your energy bills while providing reliable hot water.",
      features: [
        "Energy efficient",
        "Reliable hot water",
        "Low maintenance"
      ]
    },
    {
      icon: <Lightbulb className="text-solar-amber text-4xl mb-6" />,
      title: "Solar Lighting",
      description: "Beautiful and functional solar lighting solutions for your garden, pathway, and outdoor spaces.",
      features: [
        "Automatic operation",
        "Weather resistant",
        "Easy installation"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-testid="services-title">
            Our Solar Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="services-description">
            Comprehensive renewable energy services tailored to your home's unique needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              data-testid={`service-card-${index}`}
            >
              <div>{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4" data-testid={`service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6" data-testid={`service-description-${index}`}>
                {service.description}
              </p>
              <ul className="text-gray-600 space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center" data-testid={`service-feature-${index}-${featureIndex}`}>
                    <Check className="text-solar-green mr-2 w-4 h-4" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
