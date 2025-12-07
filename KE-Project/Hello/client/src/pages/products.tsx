import { useState } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Zap, Droplets, Lightbulb, Shield, Award, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: "Residential Solar Panel System",
      category: "Solar Panels",
      icon: <Zap className="w-8 h-8 text-solar-green" />,
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "High-efficiency solar panels perfect for residential rooftops. Generate clean energy and reduce your electricity bills.",
      features: [
        "25-year warranty",
        "High efficiency monocrystalline cells",
        "Weather-resistant design",
        "Easy maintenance"
      ],
      power: "300-400W per panel",
      price: "From $2,500"
    },
    {
      id: 2,
      name: "Commercial Solar Solution",
      category: "Solar Panels",
      icon: <Zap className="w-8 h-8 text-solar-green" />,
      image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Large-scale solar installations for commercial buildings. Maximize your business savings with our industrial-grade systems.",
      features: [
        "Scalable design",
        "Enterprise monitoring",
        "Tax incentive optimization",
        "Professional installation"
      ],
      power: "50kW - 1MW+",
      price: "Custom Quote"
    },
    {
      id: 3,
      name: "Solar Water Heating System",
      category: "Water Heating",
      icon: <Droplets className="w-8 h-8 text-solar-blue" />,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Efficient solar water heating systems that provide hot water year-round while reducing energy costs.",
      features: [
        "Freeze protection",
        "Backup heating element",
        "Insulated storage tank",
        "Smart temperature control"
      ],
      capacity: "80-120 gallons",
      price: "From $3,200"
    },
    {
      id: 4,
      name: "Solar Street Lighting",
      category: "Lighting",
      icon: <Lightbulb className="w-8 h-8 text-solar-amber" />,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Self-contained solar lighting solutions perfect for streets, pathways, and outdoor areas.",
      features: [
        "All-in-one design",
        "Motion sensor capability",
        "Remote monitoring",
        "Easy installation"
      ],
      brightness: "5000-8000 lumens",
      price: "From $450"
    },
    {
      id: 5,
      name: "Solar Garden Lights",
      category: "Lighting",
      icon: <Lightbulb className="w-8 h-8 text-solar-amber" />,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Beautiful and efficient solar garden lighting to enhance your landscape while saving energy.",
      features: [
        "Automatic dusk-to-dawn operation",
        "Weather-resistant",
        "No wiring required",
        "Decorative designs"
      ],
      runtime: "8-12 hours",
      price: "From $25"
    },
    {
      id: 6,
      name: "Solar Battery Storage",
      category: "Storage",
      icon: <Shield className="w-8 h-8 text-gray-600" />,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Store your solar energy for use during peak hours or power outages with our advanced battery systems.",
      features: [
        "Lithium-ion technology",
        "Smart energy management",
        "Grid backup capability",
        "Mobile app monitoring"
      ],
      capacity: "10-20 kWh",
      price: "From $8,500"
    }
  ];

  const categories = ["All", "Solar Panels", "Water Heating", "Lighting", "Storage"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-solar-green to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="products-title">
            Our Solar Products
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto" data-testid="products-description">
            Discover our comprehensive range of solar energy solutions designed to meet your residential and commercial needs.
          </p>
        </div>
      </div>

      {/* Product Categories */}
      <div className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-solar-green text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                data-testid={`category-${category.toLowerCase().replace(' ', '-')}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`product-${product.id}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    {product.icon}
                    <div>
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <p className="text-sm text-gray-500">{product.category}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{product.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800">Key Features:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <Award className="w-3 h-3 text-solar-green mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="text-sm text-gray-600">
                      {product.power && <p><strong>Power:</strong> {product.power}</p>}
                      {product.capacity && <p><strong>Capacity:</strong> {product.capacity}</p>}
                      {product.brightness && <p><strong>Brightness:</strong> {product.brightness}</p>}
                      {product.runtime && <p><strong>Runtime:</strong> {product.runtime}</p>}
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-solar-green">{product.price}</p>
                    </div>
                  </div>

                  <Button className="w-full bg-solar-green hover:bg-green-600 text-white" data-testid={`quote-button-${product.id}`}>
                    <Wrench className="w-4 h-4 mr-2" />
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Need Help Choosing the Right Solution?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our solar experts are here to help you find the perfect solar solution for your specific needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-solar-green hover:bg-green-600 text-white">
              Schedule Free Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-solar-green text-solar-green hover:bg-solar-green hover:text-white">
              Download Product Catalog
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}