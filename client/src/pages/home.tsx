import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Bath, Home, Award, Shield, Clock, ThumbsUp, ArrowRight } from "lucide-react";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function HomePage() {
  return (
    <>
      {/* Test div to confirm background works */}
      <div style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        width: '100px',
        height: '100px',
        backgroundImage: 'url(/images/background.png)',
        backgroundSize: 'cover',
        border: '2px solid white',
        borderRadius: '8px',
        zIndex: 1000
      }}></div>
      
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24">
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="mb-6">
                <img 
                  src={logoImage} 
                  alt="Mosaic Services LLC Logo" 
                  className="h-20 w-auto mb-4"
                />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Professional Handyman Services in <span className="text-blue-600">Minneapolis Metro</span>
              </h1>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Licensed contractor with 10+ years experience providing reliable home repair and improvement services. 
                From small fixes to complete remodels - we deliver quality workmanship you can trust.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-4 rounded-md">
                  <Link href="/contact">Get Free Estimate</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-lg px-8 py-4 rounded-md">
                  <Link href="/gallery">View Our Work</Link>
                </Button>
              </div>
            </div>
            
            {/* Right Content - Key Features */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Mosaic Services?</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Shield className="h-6 w-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Licensed & Insured</h4>
                    <p className="text-gray-600">Fully licensed contractor with comprehensive insurance coverage</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Same-Day Service</h4>
                    <p className="text-gray-600">Most repairs completed in a single visit</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="h-6 w-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">10+ Years Experience</h4>
                    <p className="text-gray-600">Trusted by homeowners throughout the Twin Cities</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ThumbsUp className="h-6 w-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Satisfaction Guaranteed</h4>
                    <p className="text-gray-600">We stand behind our work with a quality guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gray-50/95 backdrop-blur-sm"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Handyman Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive home repair and improvement services throughout the Minneapolis metro area. 
              No job is too small - from minor fixes to major renovations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* General Repairs */}
            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Home className="text-blue-600 h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">General Repairs</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  • Drywall repair & patching<br/>
                  • Door & window adjustments<br/>
                  • Furniture assembly<br/>
                  • General household fixes
                </p>
                <Button variant="link" asChild className="text-blue-600 hover:text-blue-700 p-0 font-semibold">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Painting & Flooring */}
            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Utensils className="text-blue-600 h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Painting & Flooring</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  • Interior & exterior painting<br/>
                  • Vinyl & laminate flooring<br/>
                  • Tile installation & repair<br/>
                  • Wood floor refinishing
                </p>
                <Button variant="link" asChild className="text-blue-600 hover:text-blue-700 p-0 font-semibold">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Installation & Remodeling */}
            <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Bath className="text-blue-600 h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Installation & Remodeling</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  • Ceiling fan installation<br/>
                  • Cabinet & vanity install<br/>
                  • Bathroom remodeling<br/>
                  • Kitchen improvements
                </p>
                <Button variant="link" asChild className="text-blue-600 hover:text-blue-700 p-0 font-semibold">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-blue-600/95 backdrop-blur-sm"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Get Started on Your Project?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Call us today for a free estimate. We're ready to tackle your home improvement needs 
              with professional service and quality workmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 rounded-md">
                <Link href="/contact">Get Free Estimate</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4 rounded-md">
                <Link href="/gallery">View Our Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="relative py-12">
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Serving the Twin Cities Metro Area</h3>
            <p className="text-lg text-gray-600 mb-6">
              Providing reliable handyman services throughout Minneapolis, St. Paul, and surrounding communities
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <span className="bg-gray-100 px-3 py-1 rounded">Minneapolis</span>
              <span className="bg-gray-100 px-3 py-1 rounded">St. Paul</span>
              <span className="bg-gray-100 px-3 py-1 rounded">Bloomington</span>
              <span className="bg-gray-100 px-3 py-1 rounded">Plymouth</span>
              <span className="bg-gray-100 px-3 py-1 rounded">Minnetonka</span>
              <span className="bg-gray-100 px-3 py-1 rounded">Edina</span>
              <span className="bg-gray-100 px-3 py-1 rounded">Burnsville</span>
              <span className="bg-gray-100 px-3 py-1 rounded">Eagan</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
