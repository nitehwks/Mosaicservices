import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Bath, Home, Award, Shield, Clock, ThumbsUp, ArrowRight } from "lucide-react";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-bg py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="mx-auto h-32 md:h-40 w-auto mb-6"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Your Complete <span className="text-accent">Handyman Solution</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Licensed contractor with 10+ years experience. We handle all your household repairs and improvements 
              - from small fixes to complete remodels, often completed in a single day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-yellow-500 text-white text-lg px-8 py-4">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent text-lg px-8 py-4 font-semibold">
                <Link href="/gallery">See Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-slate mb-4">Our Handyman Services</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              From quick repairs to complete renovations - we handle household problems with creative solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* General Repairs */}
            <Card className="service-card bg-neutral shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
                  <Home className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-slate mb-4">General Repairs</h3>
                <p className="text-secondary mb-6">
                  Drywall repair, door/window fixes, furniture assembly, and all household maintenance needs.
                </p>
                <Button variant="link" asChild className="text-primary hover:text-blue-700 p-0">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Painting & Flooring */}
            <Card className="service-card bg-neutral shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
                  <Utensils className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-slate mb-4">Painting & Flooring</h3>
                <p className="text-secondary mb-6">
                  Interior/exterior painting, vinyl/wood floor installation, and tile work replacement.
                </p>
                <Button variant="link" asChild className="text-primary hover:text-blue-700 p-0">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Installation & Remodeling */}
            <Card className="service-card bg-neutral shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
                  <Bath className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-slate mb-4">Installation & Remodeling</h3>
                <p className="text-secondary mb-6">
                  Fan/fixture installation, cabinet/vanity install, bathroom/kitchen remodeling projects.
                </p>
                <Button variant="link" asChild className="text-primary hover:text-blue-700 p-0">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-slate mb-4">Why Choose Mosaic Services LLC?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-dark-slate mb-2">10+ Years Experience</h3>
              <p className="text-secondary">Licensed contractor with proven expertise</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-dark-slate mb-2">Licensed & Insured</h3>
              <p className="text-secondary">Full licensing and comprehensive insurance coverage</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-dark-slate mb-2">Same-Day Service</h3>
              <p className="text-secondary">Most tasks completed in a single day</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <ThumbsUp className="text-white h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-dark-slate mb-2">100% Satisfaction</h3>
              <p className="text-secondary">Guaranteed satisfaction with every project</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
