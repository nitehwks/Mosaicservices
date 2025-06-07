import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Utensils, Bath, Home, Award, Shield, Clock, ThumbsUp, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-bg py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Transform Your Home with <span className="text-accent">Expert Craftsmanship</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              From kitchen renovations to complete home makeovers, Mosaic Services LLC delivers 
              quality remodeling solutions that exceed expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-yellow-500 text-white text-lg px-8 py-4">
                <Link href="/contact">Get Free Estimate</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4">
                <Link href="/gallery">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-slate mb-4">Our Remodeling Services</h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              We specialize in transforming homes with quality craftsmanship and attention to detail.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Kitchen Remodeling */}
            <Card className="service-card bg-neutral shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
                  <Utensils className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-slate mb-4">Kitchen Remodeling</h3>
                <p className="text-secondary mb-6">
                  Complete kitchen transformations including cabinets, countertops, flooring, and appliance installation.
                </p>
                <Button variant="link" asChild className="text-primary hover:text-blue-700 p-0">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Bathroom Renovation */}
            <Card className="service-card bg-neutral shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
                  <Bath className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-slate mb-4">Bathroom Renovation</h3>
                <p className="text-secondary mb-6">
                  Luxury bathroom upgrades with modern fixtures, tiling, and custom vanities.
                </p>
                <Button variant="link" asChild className="text-primary hover:text-blue-700 p-0">
                  <Link href="/services">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Whole Home Remodeling */}
            <Card className="service-card bg-neutral shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
                  <Home className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-slate mb-4">Whole Home Remodeling</h3>
                <p className="text-secondary mb-6">
                  Complete home transformations including structural changes, additions, and full renovations.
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
              <h3 className="text-xl font-semibold text-dark-slate mb-2">15+ Years Experience</h3>
              <p className="text-secondary">Proven track record of quality craftsmanship</p>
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
              <h3 className="text-xl font-semibold text-dark-slate mb-2">On-Time Completion</h3>
              <p className="text-secondary">Projects completed on schedule and within budget</p>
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
