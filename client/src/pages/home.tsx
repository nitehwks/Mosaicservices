import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  Zap,
  Droplets,
  Users,
  Bath,
  ChefHat
} from "lucide-react";
import TestimonialCarousel from "@/components/testimonial-carousel";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="h-24 w-auto mx-auto mb-6 rounded-lg shadow-lg"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Professional Home Improvement Services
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
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Bathroom Remodeling */}
            <div className="service-card text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bath className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Bathroom Remodeling</h3>
              <p className="text-white mb-6 opacity-90">Complete bathroom renovations from design to finish. Modern fixtures, tile work, and expert installation.</p>
              <Link href="/services" className="btn-primary">
                View Bathroom Services
              </Link>
            </div>

            {/* Kitchen Remodeling */}
            <div className="service-card text-center">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ChefHat className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Kitchen Remodeling</h3>
              <p className="text-white mb-6 opacity-90">Transform your kitchen with custom cabinets, countertops, backsplashes, and appliance installation.</p>
              <Link href="/services" className="btn-primary">
                View Kitchen Services
              </Link>
            </div>

            {/* Handyman Services */}
            <div className="service-card text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wrench className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Handyman Services</h3>
              <p className="text-white mb-6 opacity-90">Professional repair services, maintenance, painting, electrical, plumbing, and carpentry work.</p>
              <Link href="/services" className="btn-primary">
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
              <Zap className="h-8 w-8 text-orange-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Electrical</h4>
              <p className="text-sm text-white opacity-80">Fixtures & outlet installation</p>
            </div>
            
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <Droplets className="h-8 w-8 text-green-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Plumbing</h4>
              <p className="text-sm text-white opacity-80">Repairs & installations</p>
            </div>
            
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <Hammer className="h-8 w-8 text-purple-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Carpentry</h4>
              <p className="text-sm text-white opacity-80">Custom woodwork & repairs</p>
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
              <h3 className="text-lg font-semibold text-gray-900 mb-3">15+ Years Experience</h3>
              <p className="text-gray-700 text-sm">Over a decade of professional experience in home improvement and repairs.</p>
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
              Providing reliable home improvement services throughout Minneapolis, St. Paul, and surrounding communities.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Minneapolis</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">St. Paul</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Bloomington</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Plymouth</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Minnetonka</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Edina</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Burnsville</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-white">Eagan</span>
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
    </>
  );
}