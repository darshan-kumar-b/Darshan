import { useState } from "react";
import { MapPin, Phone, Mail, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  service?: string;
}

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const submitQuoteRequest = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await fetch('/api/quote-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to submit quote request');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/quote-requests'] });
      toast({
        title: "Quote Request Sent!",
        description: "Thank you for your inquiry! We will contact you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send your request. Please try again.",
        variant: "destructive",
      });
    }
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    submitQuoteRequest.mutate(formData);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-testid="contact-title">
            Get Your Free Solar Quote
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="contact-description">
            Ready to start your solar journey? Contact us today for a personalized assessment and quote.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6" data-testid="form-title">
              Request a Quote
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className={errors.firstName ? "border-red-500" : ""}
                    data-testid="input-firstName"
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1" data-testid="error-firstName">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={errors.lastName ? "border-red-500" : ""}
                    data-testid="input-lastName"
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1" data-testid="error-lastName">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={errors.email ? "border-red-500" : ""}
                  data-testid="input-email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1" data-testid="error-email">
                    {errors.email}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  data-testid="input-phone"
                />
              </div>
              
              <div>
                <Label htmlFor="service">Service Interest *</Label>
                <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                  <SelectTrigger className={errors.service ? "border-red-500" : ""} data-testid="select-service">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solar-panels">Solar Panel Installation</SelectItem>
                    <SelectItem value="water-heating">Solar Water Heating</SelectItem>
                    <SelectItem value="lighting">Solar Lighting</SelectItem>
                    <SelectItem value="consultation">General Consultation</SelectItem>
                  </SelectContent>
                </Select>
                {errors.service && (
                  <p className="text-red-500 text-sm mt-1" data-testid="error-service">
                    {errors.service}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Tell us about your project..."
                  data-testid="input-message"
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-solar-green hover:bg-green-600 text-white px-6 py-4 text-lg"
                disabled={submitQuoteRequest.isPending}
                data-testid="button-submit"
              >
                {submitQuoteRequest.isPending ? "Sending..." : "Get Free Quote"}
              </Button>
            </form>
          </div>
          
          {/* Contact Information & Map */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6" data-testid="contact-info-title">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4" data-testid="contact-address">
                  <div className="flex-shrink-0">
                    <MapPin className="text-solar-green text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-800 font-medium">123 Solar Street</p>
                    <p className="text-gray-600">Green Valley, CA 90210</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-phone">
                  <div className="flex-shrink-0">
                    <Phone className="text-solar-green text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-800 font-medium">(555) 123-SOLAR</p>
                    <p className="text-gray-600">Mon-Fri 8AM-6PM</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4" data-testid="contact-email">
                  <div className="flex-shrink-0">
                    <Mail className="text-solar-green text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-800 font-medium">info@solartech.com</p>
                    <p className="text-gray-600">24/7 support available</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center" data-testid="map-placeholder">
              <div className="text-center">
                <Map className="text-gray-400 text-4xl mb-4 mx-auto" />
                <p className="text-gray-500">Interactive Map</p>
                <p className="text-gray-400 text-sm">Google Maps integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
