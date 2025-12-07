import { useQuery } from "@tanstack/react-query";

interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

const defaultProducts = [
  {
    id: "default-1",
    name: "Professional Installation",
    description: "Expert technicians ensure optimal placement and performance",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    createdAt: new Date().toISOString()
  },
  {
    id: "default-2",
    name: "Residential Systems",
    description: "Complete home solar solutions for maximum energy independence",
    imageUrl: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    createdAt: new Date().toISOString()
  },
  {
    id: "default-3",
    name: "Premium Panels",
    description: "High-efficiency photovoltaic panels built to last decades",
    imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    createdAt: new Date().toISOString()
  },
  {
    id: "default-4",
    name: "Modern Design",
    description: "Sleek panels that complement your home's architecture",
    imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    createdAt: new Date().toISOString()
  },
  {
    id: "default-5",
    name: "Commercial Grade",
    description: "Scalable solutions for larger energy requirements",
    imageUrl: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    createdAt: new Date().toISOString()
  },
  {
    id: "default-6",
    name: "Quality Components",
    description: "Professional mounting systems and electrical components",
    imageUrl: "https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    createdAt: new Date().toISOString()
  }
];

export default function ProductShowcase() {
  const { data: products } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const result = await response.json();
      return result.data as Product[];
    },
  });

  const displayProducts = products && products.length > 0 ? products : defaultProducts;

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-testid="products-title">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="products-description">
            Premium solar products designed for maximum efficiency and durability
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProducts.map((product, index) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              data-testid={`product-${index}`}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  data-testid={`img-product-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-semibold text-gray-800 mb-3" data-testid={`title-product-${index}`}>
                  {product.name}
                </h4>
                <p className="text-gray-600 leading-relaxed" data-testid={`description-product-${index}`}>
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
