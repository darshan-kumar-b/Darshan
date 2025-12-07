import { useQuery } from "@tanstack/react-query";
import { Sun, DollarSign, Leaf, TrendingUp, Play } from "lucide-react";
import { useState } from "react";

interface SolarContent {
  id: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  createdAt: string;
}

const defaultBenefits = [
  {
    icon: DollarSign,
    title: "Save Money",
    description: "Reduce your electricity bills by up to 70% with solar energy. Enjoy long-term savings that increase as energy prices rise.",
    color: "bg-solar-green"
  },
  {
    icon: Leaf,
    title: "Go Green",
    description: "Reduce your carbon footprint and contribute to a cleaner environment. Solar energy produces zero emissions during operation.",
    color: "bg-solar-blue"
  },
  {
    icon: TrendingUp,
    title: "Increase Property Value",
    description: "Homes with solar panels sell for more. Add lasting value to your property with a solar installation.",
    color: "bg-solar-amber"
  },
  {
    icon: Sun,
    title: "Energy Independence",
    description: "Free yourself from rising utility costs and power outages. Generate your own clean electricity reliably.",
    color: "bg-orange-500"
  }
];

export default function WhySolarSection() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const { data: solarContent } = useQuery({
    queryKey: ['/api/solar-content'],
    queryFn: async () => {
      const response = await fetch('/api/solar-content');
      if (!response.ok) throw new Error('Failed to fetch solar content');
      const result = await response.json();
      return result.data as SolarContent[];
    },
  });

  const hasCustomContent = solarContent && solarContent.length > 0;

  return (
    <section id="why-solar" className="py-20 bg-gradient-to-br from-solar-green/5 via-white to-solar-blue/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why Choose Solar Energy?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the benefits of switching to clean, renewable solar power for your home or business
          </p>
        </div>

        {hasCustomContent ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solarContent.map((content) => (
              <div
                key={content.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  {content.mediaType === 'video' ? (
                    <>
                      {playingVideo === content.id ? (
                        <video
                          src={content.mediaUrl}
                          className="w-full h-full object-cover"
                          controls
                          autoPlay
                          onEnded={() => setPlayingVideo(null)}
                        />
                      ) : (
                        <div 
                          className="relative w-full h-full cursor-pointer group"
                          onClick={() => setPlayingVideo(content.id)}
                        >
                          <video
                            src={content.mediaUrl}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Play className="w-8 h-8 text-solar-green fill-solar-green ml-1" />
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <img
                      src={content.mediaUrl}
                      alt={content.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {content.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {content.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {defaultBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                <div className={`${benefit.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {!hasCustomContent && (
          <div className="mt-16 bg-gradient-to-r from-solar-green to-solar-blue rounded-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Make the Switch?
            </h3>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of homeowners who are saving money and helping the environment with solar energy.
            </p>
            <a
              href="#contact"
              className="inline-block bg-white text-solar-green px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Get Your Free Quote Today
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
