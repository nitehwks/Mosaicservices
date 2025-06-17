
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
  Users
} from "lucide-react";
import TestimonialCarousel from "@/components/testimonial-carousel";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function PreviewHomePage() {
  return (
    <>
      {/* Preview Banner */}
      <div className="bg-yellow-300 text-blue-800 text-center py-3 font-semibold">
        🚧 Website Preview - Full Site Coming Soon! 🚧
      </div>

      {/* Hero Section */}
      <section className="mosaic-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="h-24 w-auto mx-auto mb-6 rounded-lg shadow-lg"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-yellow-300 mb-6">
              Professional Handyman Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Reliable, professional handyman services for your home and business. 
              From small repairs to complete renovations, we do it all with quality craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="mosaic-button-primary px-8 py-3 text-lg">
                <Link href="/preview/contact" className="text-yellow-100 no-underline">
                  Get Free Estimate
                </Link>
              </button>
              <button className="mosaic-button-secondary px-8 py-3 text-lg">
                <a href="tel:(612) 501-4158" className="text-blue-100 no-underline">
                  Call (612) 501-4158
                </a>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="mosaic-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mosaic-text-slate mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete handyman services for residential and commercial properties throughout the Twin Cities area.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="mosaic-card service-card-1 group p-8 text-center">
              <div className="icon-container w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                <Wrench className="h-8 w-8 mosaic-icon-blue transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mosaic-text-slate mb-3">General Repairs</h3>
              <p className="text-gray-600 mb-4">Fix leaky faucets, squeaky doors, loose handles, and other common household problems.</p>
              <Link href="/preview/services" className="text-mosaic-blue hover:text-mosaic-teal font-medium">
                Learn More <ArrowRight className="ml-1 h-4 w-4 inline" />
              </Link>
            </div>

            <div className="mosaic-card service-card-2 group p-8 text-center">
              <div className="icon-container w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                <Paintbrush className="h-8 w-8 mosaic-icon-teal transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mosaic-text-slate mb-3">Painting Services</h3>
              <p className="text-gray-600 mb-4">Interior and exterior painting, staining, and finishing for a fresh new look.</p>
              <Link href="/preview/services" className="text-mosaic-teal hover:text-mosaic-blue font-medium">
                Learn More <ArrowRight className="ml-1 h-4 w-4 inline" />
              </Link>
            </div>

            <div className="mosaic-card service-card-3 group p-8 text-center">
              <div className="icon-container w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                <Home className="h-8 w-8 mosaic-icon-amber transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mosaic-text-slate mb-3">Home Improvements</h3>
              <p className="text-gray-600 mb-4">Kitchen updates, bathroom renovations, flooring installation, and more.</p>
              <Link href="/preview/services" className="text-mosaic-amber hover:text-mosaic-blue font-medium">
                Learn More <ArrowRight className="ml-1 h-4 w-4 inline" />
              </Link>
            </div>

            <div className="mosaic-card service-card-4 group p-8 text-center">
              <div className="icon-container w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                <Zap className="h-8 w-8 text-indigo-600 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mosaic-text-slate mb-3">Electrical Work</h3>
              <p className="text-gray-600 mb-4">Light fixture installation, outlet repair, ceiling fan installation, and electrical troubleshooting.</p>
              <Link href="/preview/services" className="text-indigo-600 hover:text-mosaic-blue font-medium">
                Learn More <ArrowRight className="ml-1 h-4 w-4 inline" />
              </Link>
            </div>

            <div className="mosaic-card service-card-5 group p-8 text-center">
              <div className="icon-container w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                <Droplets className="h-8 w-8 text-emerald-600 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mosaic-text-slate mb-3">Plumbing Services</h3>
              <p className="text-gray-600 mb-4">Faucet repair, toilet installation, pipe fixes, and minor plumbing maintenance.</p>
              <Link href="/preview/services" className="text-emerald-600 hover:text-mosaic-teal font-medium">
                Learn More <ArrowRight className="ml-1 h-4 w-4 inline" />
              </Link>
            </div>

            <div className="mosaic-card service-card-6 group p-8 text-center">
              <div className="icon-container w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6 transition-all duration-300">
                <Hammer className="h-8 w-8 text-orange-600 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mosaic-text-slate mb-3">Carpentry & Installation</h3>
              <p className="text-gray-600 mb-4">Custom shelving, trim work, door installation, and general carpentry projects.</p>
              <Link href="/preview/services" className="text-orange-600 hover:text-mosaic-amber font-medium">
                Learn More <ArrowRight className="ml-1 h-4 w-4 inline" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16" style={{background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(245, 158, 11, 0.2) 50%, rgba(99, 102, 241, 0.2) 100%)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-4">Why Choose Mosaic Services LLC?</h2>
            <p className="text-lg text-cyan-200 max-w-2xl mx-auto">
              We're committed to providing exceptional handyman services with professional results every time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-10 w-10 text-yellow-200" />
              </div>
              <h3 className="text-xl font-semibold text-blue-200 mb-3">Licensed & Insured</h3>
              <p className="text-blue-100">Fully licensed and insured for your complete peace of mind and protection.</p>
            </div>

            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-10 w-10 text-yellow-200" />
              </div>
              <h3 className="text-xl font-semibold text-emerald-200 mb-3">15+ Years Experience</h3>
              <p className="text-emerald-100">Over a decade of professional experience in home improvement and repairs.</p>
            </div>

            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-blue-200" />
              </div>
              <h3 className="text-xl font-semibold text-amber-200 mb-3">Quality Guaranteed</h3>
              <p className="text-amber-100">100% satisfaction guarantee on all work - we stand behind our craftsmanship.</p>
            </div>

            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-yellow-200" />
              </div>
              <h3 className="text-xl font-semibold text-purple-200 mb-3">Local & Trusted</h3>
              <p className="text-purple-100">Family-owned business proudly serving the Twin Cities metropolitan area.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 50%, rgba(236, 72, 153, 0.3) 100%)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-4">Service Areas</h2>
            <p className="text-lg text-pink-200 max-w-2xl mx-auto">
              Providing reliable handyman services throughout Minneapolis, St. Paul, and surrounding communities.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-gradient-to-br from-blue-500/80 to-cyan-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-yellow-200">Minneapolis</span>
            </div>
            <div className="bg-gradient-to-br from-emerald-500/80 to-teal-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-blue-200">St. Paul</span>
            </div>
            <div className="bg-gradient-to-br from-amber-500/80 to-orange-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-purple-200">Bloomington</span>
            </div>
            <div className="bg-gradient-to-br from-purple-500/80 to-indigo-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-yellow-200">Plymouth</span>
            </div>
            <div className="bg-gradient-to-br from-pink-500/80 to-rose-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-cyan-200">Minnetonka</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/80 to-blue-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-orange-200">Edina</span>
            </div>
            <div className="bg-gradient-to-br from-lime-500/80 to-green-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-pink-200">Burnsville</span>
            </div>
            <div className="bg-gradient-to-br from-red-500/80 to-pink-500/80 backdrop-blur-sm p-4 rounded-lg border border-white/20">
              <span className="font-medium text-yellow-200">Eagan</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 mosaic-gradient-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-300 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-cyan-200 mb-8 max-w-2xl mx-auto">
            Contact us today for a free estimate on your next home improvement project. 
            We're here to help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-300 text-blue-800 hover:bg-yellow-200 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1">
              <Link href="/preview/contact" className="flex items-center justify-center text-blue-800 no-underline">
                <Phone className="mr-2 h-5 w-5" />
                Get Free Estimate
              </Link>
            </button>
            <button className="border-2 border-cyan-300 text-cyan-200 hover:bg-cyan-300 hover:text-blue-800 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1">
              <Link href="/preview/testimonial" className="flex items-center justify-center text-cyan-200 no-underline hover:text-blue-800">
                <Star className="mr-2 h-5 w-5" />
                Read Reviews
              </Link>
            </button>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <TestimonialCarousel />
    </>
  );
}
