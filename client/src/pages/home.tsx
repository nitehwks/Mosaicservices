import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Wrench, 
  Paintbrush, 
  Hammer, 
  Home, 
  Award, 
  Shield, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Phone,
  ChevronLeft,
  ChevronRight,
  Zap,
  Droplets,
  Users,
  Bath,
  ChefHat
} from "lucide-react";
import TestimonialCarousel from "@/components/testimonial-carousel";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function HomePage() {
  const { data: testimonials = [] } = useQuery({
    queryKey: ["/api/testimonials"],
  });

  const featuredProjects = [
    {
      image: "/images/modern-kitchen-white-gallery.jpg",
      title: "Contemporary Kitchen Transformation",
      description: "Modern kitchen designs with sleek finishes and contemporary styling",
      alt: "Contemporary Kitchen Transformation by Mosaic Services"
    },
    {
      image: "/images/cocina-featured-updated.jpg",
      title: "Expert Kitchen Renovations",
      description: "Transform your kitchen with our professional craftsmanship and modern designs",
      alt: "Modern Kitchen Renovation by Mosaic Services"
    },
    {
      image: "/images/vanity-featured.jpg", 
      title: "Custom Bathroom Vanities",
      description: "Elegant vanities with marble countertops, custom cabinetry, and sophisticated finishes",
      alt: "Custom Bathroom Vanity by Mosaic Services"
    },
    {
      image: "/images/shower-featured.jpg",
      title: "Luxury Shower Installations",
      description: "Elegant walk-in showers with premium stone tiles, glass enclosures, and spa-like features",
      alt: "Luxury Shower Renovation by Mosaic Services"
    },
    {
      image: "/images/rustic-bathroom-featured.jpg",
      title: "Rustic Bathroom Designs",
      description: "Cozy cabin-style bathrooms with natural wood ceilings, shiplap walls, and modern amenities",
      alt: "Rustic Bathroom Renovation by Mosaic Services"
    },
    {
      image: "/images/deck-construction-gallery.jpg",
      afterImage: "/images/deck-with-railings-complete.png",
      title: "Professional Deck Construction",
      description: "Expert deck building and repair services with quality materials and craftsmanship",
      alt: "Deck Construction & Repair by Mosaic Services",
      showBeforeAfter: true
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProjects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredProjects.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  return (
    <div style={{ backgroundColor: '#1e3a5f', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="hero-section-with-kitchen-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="h-60 w-auto mx-auto mb-6 rounded-lg shadow-lg"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Home Repair Specialist
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-white">
              Quality bathroom, kitchen remodeling & handyman services for your home. 
              From small repairs to complete renovations, we do it all with expert craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get Free Estimate
              </Link>
              <a href="tel:(612) 501-4158" className="btn-secondary">
                <Phone className="w-5 h-5" />
                Call (612) 501-4158
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Categories - House Pro Style */}
      <section className="section-padding bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Specialties</h2>
            <p className="text-lg text-white max-w-2xl mx-auto opacity-90">
              Professional bathroom, kitchen remodeling & handyman services throughout the Twin Cities area.
            </p>
          </div>
          
          {/* Featured Projects Slideshow */}
          <div className="mb-16">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
              <div className="relative">
                {featuredProjects[currentSlide].showBeforeAfter ? (
                  <div className="grid grid-cols-2 h-96">
                    <div className="relative">
                      <img 
                        src={featuredProjects[currentSlide].image}
                        alt={`${featuredProjects[currentSlide].alt} - Before`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Before</span>
                      </div>
                    </div>
                    <div className="relative">
                      <img 
                        src={featuredProjects[currentSlide].afterImage}
                        alt={`${featuredProjects[currentSlide].alt} - After`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">After</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <img 
                    src={featuredProjects[currentSlide].image}
                    alt={featuredProjects[currentSlide].alt}
                    className={`w-full h-96 transition-opacity duration-500 ${
                      featuredProjects[currentSlide].image.includes('rustic-bathroom') 
                        ? 'object-cover object-center' 
                        : 'object-cover'
                    }`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{featuredProjects[currentSlide].title}</h3>
                  <p className="text-lg text-white">{featuredProjects[currentSlide].description}</p>
                </div>
                
                {/* Navigation Arrows */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
                
                {/* Slide Indicators */}
                <div className="absolute bottom-4 right-6 flex space-x-2">
                  {featuredProjects.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentSlide ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Bathroom Remodeling */}
            <div id="bath" className="service-card text-center bg-gray-800 rounded-lg p-6">
              {/* Bath Slideshow */}
              <div className="relative rounded-lg overflow-hidden mb-6 h-48">
                <img 
                  src="/images/bathroom-shower-tile.jpg"
                  alt="Natural Stone Bathroom Design"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bath className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Bathroom Remodeling</h3>
              <p className="text-white mb-6 opacity-90">Complete bathroom renovations from design to finish. Modern fixtures, tile work, and expert installation.</p>
              <Link href="/bath-services" className="btn-primary">
                View Bathroom Services
              </Link>
            </div>

            {/* Kitchen Remodeling */}
            <div id="kitchen" className="service-card text-center bg-gray-800 rounded-lg p-6">
              {/* Kitchen Slideshow */}
              <div className="relative rounded-lg overflow-hidden mb-6 h-48">
                <img 
                  src="/images/modern-kitchen-white-gallery.jpg"
                  alt="Contemporary Kitchen Transformation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ChefHat className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Kitchen Remodeling</h3>
              <p className="text-white mb-6 opacity-90">Transform your kitchen with custom cabinets, countertops, backsplashes, and appliance installation.</p>
              <Link href="/kitchen-services" className="btn-primary">
                View Kitchen Services
              </Link>
            </div>

            {/* Handyman Services */}
            <div id="handyman" className="service-card text-center bg-gray-800 rounded-lg p-6">
              {/* Handyman Slideshow */}
              <div className="relative rounded-lg overflow-hidden mb-6 h-48">
                <img 
                  src="/images/deck-with-railings-complete.png"
                  alt="Handyman Services"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wrench className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Handyman Services</h3>
              <p className="text-white mb-6 opacity-90">Professional repair services, maintenance, painting, and carpentry work.</p>
              <Link href="/handyman-services" className="btn-primary">
                View Handyman Services
              </Link>
            </div>
          </div>

          {/* Additional Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <Paintbrush className="h-8 w-8 text-blue-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Painting</h4>
              <p className="text-sm text-white opacity-80">Interior & exterior painting</p>
            </div>
            
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <Hammer className="h-8 w-8 text-purple-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Carpentry</h4>
              <p className="text-sm text-white opacity-80">Custom woodwork & repairs</p>
            </div>
            
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <CheckCircle className="h-8 w-8 text-orange-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Tile</h4>
              <p className="text-sm text-white opacity-80">Tile installation & repair</p>
            </div>
            
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <Home className="h-8 w-8 text-green-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Windows & Door Installs</h4>
              <p className="text-sm text-white opacity-80">Professional installation service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-alt section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Mosaic Services LLC?</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              We're committed to providing exceptional home improvement services with professional results every time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Licensed & Insured</h3>
              <p className="text-gray-700 text-sm">Fully licensed and insured for your complete peace of mind and protection.</p>
            </div>

            <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">10+ Years Experience</h3>
              <p className="text-gray-700 text-sm">A decade of professional experience in home improvement and repairs.</p>
            </div>

            <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Quality Guaranteed</h3>
              <p className="text-gray-700 text-sm">100% satisfaction guarantee on all work - we stand behind our craftsmanship.</p>
            </div>

            <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Local & Trusted</h3>
              <p className="text-gray-700 text-sm">Family-owned business proudly serving the Twin Cities metropolitan area.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="feature-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Service Areas</h2>
            <p className="text-lg max-w-2xl mx-auto text-white">
              Providing reliable home improvement services throughout the Twin Cities metro area and surrounding communities.
            </p>
          </div>
          
          <div className="flex justify-center gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20 text-center">
              <span className="font-medium text-white text-lg">Twin Cities Metro Area</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20 text-center">
              <span className="font-medium text-white text-lg">Surrounding Communities</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Home?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Contact us today for a free in-home estimate on your next bathroom, kitchen, or handyman project. 
            Let's bring your vision to life with quality craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 inline-flex items-center justify-center">
              Get Free Estimate
            </Link>
            <a href="tel:(612) 501-4158" className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 inline-flex items-center justify-center">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <TestimonialCarousel />
    </div>
  );
}