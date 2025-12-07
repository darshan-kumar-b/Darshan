export default function TechnologySection() {
  const technologies = [
    {
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "Manufacturing Excellence",
      description: "State-of-the-art manufacturing processes ensure the highest quality components"
    },
    {
      image: "https://pixabay.com/get/g6addb292ec0101c4e490a695ad953f410f5b73f6a3d9adcf058d95821a5f2a47d448560e228aed0326344415b32ba0ac5e7874f81d6abb032ed95a73cf771ec4_1280.jpg",
      title: "Smart Monitoring",
      description: "Real-time performance tracking and optimization for maximum energy production"
    },
    {
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      title: "Innovation",
      description: "Continuous research and development driving the future of solar technology"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-testid="technology-title">
            Advanced Renewable Technology
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="technology-description">
            Cutting-edge solar technology designed for maximum efficiency and reliability
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div key={index} className="text-center" data-testid={`technology-${index}`}>
              <img
                src={tech.image}
                alt={tech.title}
                className="rounded-xl shadow-lg w-full h-48 object-cover mb-6"
                data-testid={`img-technology-${index}`}
              />
              <h3 className="text-xl font-bold text-gray-800 mb-4" data-testid={`title-technology-${index}`}>
                {tech.title}
              </h3>
              <p className="text-gray-600" data-testid={`description-technology-${index}`}>
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
