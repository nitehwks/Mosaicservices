import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function ServicesPage() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Our Remodeling Services</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            From concept to completion, we provide comprehensive remodeling services that transform your vision into reality.
          </p>
        </div>

        {/* Kitchen Remodeling Detail */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Modern kitchen remodel"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Kitchen Remodeling</h2>
              <p className="text-lg text-secondary mb-6">
                Transform your kitchen into the heart of your home with our comprehensive remodeling services. 
                We handle everything from design consultation to final installation.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Custom cabinet design and installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Countertop installation (granite, quartz, marble)
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Appliance installation and integration
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Flooring installation and finishing
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Electrical and plumbing updates
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Kitchen Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bathroom Renovation Detail */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Luxury bathroom renovation"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div className="lg:order-1">
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Bathroom Renovation</h2>
              <p className="text-lg text-secondary mb-6">
                Create your personal spa retreat with our luxury bathroom renovation services. 
                From powder rooms to master suites, we deliver exceptional results.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Custom vanity and storage solutions
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Tile installation and waterproofing
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Shower and tub installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Modern fixture and lighting upgrades
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Ventilation and electrical work
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Bathroom Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Whole Home Remodeling Detail */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Whole home remodeling project"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Whole Home Remodeling</h2>
              <p className="text-lg text-secondary mb-6">
                Complete home transformations that reimagine your living space. From structural changes 
                to finishing touches, we manage every aspect of your renovation.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Structural modifications and additions
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Open floor plan conversions
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Complete electrical and plumbing updates
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Flooring throughout entire home
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Interior and exterior finishing
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Home Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
