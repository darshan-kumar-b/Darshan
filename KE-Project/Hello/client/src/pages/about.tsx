import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Users, Award, Target, Heart, Zap, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  const values = [
    {
      icon: <Zap className="w-8 h-8 text-solar-green" />,
      title: "Innovation",
      description: "We continuously adopt the latest solar technologies to provide the most efficient and reliable solutions for our customers."
    },
    {
      icon: <Shield className="w-8 h-8 text-solar-blue" />,
      title: "Quality",
      description: "We use only premium components and follow strict quality standards to ensure long-lasting and dependable solar installations."
    },
    {
      icon: <Heart className="w-8 h-8 text-solar-amber" />,
      title: "Sustainability",
      description: "Our commitment goes beyond business - we're dedicated to creating a cleaner, more sustainable future for generations to come."
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Customer Focus",
      description: "Every project is tailored to our customers' unique needs, ensuring maximum satisfaction and optimal energy savings."
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "1000+", label: "Solar Panels Installed" },
    { number: "15+", label: "Years Experience" },
    { number: "24/7", label: "Customer Support" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b172?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "15+ years in renewable energy with a passion for sustainable solutions."
    },
    {
      name: "Michael Chen",
      role: "Lead Solar Engineer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Expert in solar system design and installation with 200+ successful projects."
    },
    {
      name: "Emily Rodriguez",
      role: "Customer Relations Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description: "Dedicated to ensuring every customer has an exceptional solar experience."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-solar-green to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="about-title">
            About Our Company
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto" data-testid="about-description">
            Leading the solar revolution with innovative solutions, exceptional service, and a commitment to a sustainable future.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6" data-testid="mission-title">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To make clean, renewable energy accessible to everyone by providing top-quality solar solutions 
                that reduce costs, increase energy independence, and protect our environment.
              </p>
              <p className="text-gray-600 mb-8">
                Since our founding in 2008, we've helped hundreds of families and businesses transition to 
                solar energy, saving millions in electricity costs while reducing carbon emissions by over 
                10,000 tons annually.
              </p>
              <div className="flex items-center space-x-4">
                <Award className="w-12 h-12 text-solar-green" />
                <div>
                  <h3 className="font-bold text-gray-800">Certified Excellence</h3>
                  <p className="text-gray-600">NABCEP certified installers and premium partnerships</p>
                </div>
              </div>
            </div>
            <div className="lg:pl-8">
              <img
                src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Solar installation team"
                className="rounded-lg shadow-lg"
                data-testid="mission-image"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-solar-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="text-white" data-testid={`stat-${index}`}>
                <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-green-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4" data-testid="values-title">
              Our Core Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and ensure we deliver the best possible 
              solar solutions for our customers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow" data-testid={`value-${index}`}>
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4" data-testid="team-title">
              Meet Our Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our experienced professionals are passionate about solar energy and dedicated 
              to helping you achieve energy independence.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden hover:shadow-lg transition-shadow" data-testid={`team-${index}`}>
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-solar-green font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-solar-green to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Go Solar?
          </h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who have made the switch to clean, 
            renewable solar energy. Let us help you start saving today.
          </p>
          <button className="bg-white text-solar-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Get Your Free Solar Quote
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}