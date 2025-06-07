import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, Wrench, Paintbrush, Hammer, Settings } from "lucide-react";

export default function ServicesPage() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Our Handyman Services</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            Comprehensive home repair and handyman services. We solve household problems creatively and efficiently, often completing your entire task list in a single day.
          </p>
        </div>

        {/* General Repairs & Maintenance */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mb-6">
                <Wrench className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">General Repairs & Maintenance</h2>
              <p className="text-lg text-secondary mb-6">
                We specialize in solving household problems that larger contractors often overlook. 
                Our creative solutions handle all your repair and maintenance needs efficiently.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Drywall installation and repair
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Door and window repair/installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Furniture assembly and mounting
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  General construction and carpentry
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Home maintenance and repairs
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Repair Quote</Link>
              </Button>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="General home repairs"
                className="rounded-xl shadow-lg w-full h-auto"
              />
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
