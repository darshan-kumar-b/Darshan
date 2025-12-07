import { DollarSign, Leaf, Home, Wrench } from "lucide-react";

export default function AboutSection() {
  const benefits = [
    {
      icon: <DollarSign className="text-solar-green text-xl mt-1" />,
      title: "Cost Savings",
      description: "Reduce your electricity bills by up to 90% with our efficient solar solutions."
    },
    {
      icon: <Leaf className="text-solar-green text-xl mt-1" />,
      title: "Eco-Friendly",
      description: "Zero emissions and reduced carbon footprint for a sustainable future."
    },
    {
      icon: <Home className="text-solar-green text-xl mt-1" />,
      title: "Property Value",
      description: "Increase your home's value with modern renewable energy systems."
    },
    {
      icon: <Wrench className="text-solar-green text-xl mt-1" />,
      title: "Low Maintenance",
      description: "Minimal upkeep required with our high-quality solar systems."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6" data-testid="about-title">
              Why Choose Solar Energy?
            </h2>
            <p className="text-lg text-gray-600 mb-8" data-testid="about-description">
              Solar energy represents the future of sustainable living. By harnessing the power of the sun, you can significantly reduce your energy costs while contributing to a cleaner environment.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3" data-testid={`benefit-${index}`}>
                  <div className="flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2" data-testid={`benefit-title-${index}`}>
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600" data-testid={`benefit-description-${index}`}>
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:pl-8">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Eco-friendly home with solar panels"
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="img-eco-home"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
