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

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Professional Handyman Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Reliable, professional handyman services for your home and business. 
              From small repairs to complete renovations, we do it all with quality craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/contact">
                  Get Free Estimate
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3">
                <a href="tel:(612) 501-4158">
                  Call (612) 501-4158
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete handyman services for residential and commercial properties throughout the Twin Cities area.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                  <Wrench className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">General Repairs</h3>
                <p className="text-gray-600 mb-4">Fix leaky faucets, squeaky doors, loose handles, and other common household problems.</p>
                <Button asChild variant="link" className="text-blue-600 p-0">
                  <Link href="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                  <Paintbrush className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Painting Services</h3>
                <p className="text-gray-600 mb-4">Interior and exterior painting, staining, and finishing for a fresh new look.</p>
                <Button asChild variant="link" className="text-blue-600 p-0">
                  <Link href="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                  <Home className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Home Improvements</h3>
                <p className="text-gray-600 mb-4">Kitchen updates, bathroom renovations, flooring installation, and more.</p>
                <Button asChild variant="link" className="text-blue-600 p-0">
                  <Link href="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                  <Zap className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Electrical Work</h3>
                <p className="text-gray-600 mb-4">Light fixture installation, outlet repair, ceiling fan installation, and electrical troubleshooting.</p>
                <Button asChild variant="link" className="text-blue-600 p-0">
                  <Link href="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                  <Droplets className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Plumbing Services</h3>
                <p className="text-gray-600 mb-4">Faucet repair, toilet installation, pipe fixes, and minor plumbing maintenance.</p>
                <Button asChild variant="link" className="text-blue-600 p-0">
                  <Link href="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 transition-colors">
                  <Hammer className="h-8 w-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Carpentry & Installation</h3>
                <p className="text-gray-600 mb-4">Custom shelving, trim work, door installation, and general carpentry projects.</p>
                <Button asChild variant="link" className="text-blue-600 p-0">
                  <Link href="/services">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Mosaic Services LLC?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing exceptional handyman services with professional results every time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Licensed & Insured</h3>
              <p className="text-gray-600">Fully licensed and insured for your complete peace of mind and protection.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">15+ Years Experience</h3>
              <p className="text-gray-600">Over a decade of professional experience in home improvement and repairs.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Guaranteed</h3>
              <p className="text-gray-600">100% satisfaction guarantee on all work - we stand behind our craftsmanship.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Local & Trusted</h3>
              <p className="text-gray-600">Family-owned business proudly serving the Twin Cities metropolitan area.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Service Areas</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Providing reliable handyman services throughout Minneapolis, St. Paul, and surrounding communities.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Minneapolis</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">St. Paul</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Bloomington</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Plymouth</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Minnetonka</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Edina</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Burnsville</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium text-gray-900">Eagan</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free estimate on your next home improvement project. 
            We're here to help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Get Free Estimate
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3">
              <Link href="/testimonial">
                <Star className="mr-2 h-5 w-5" />
                Read Reviews
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <TestimonialCarousel />
    </>
  );
}