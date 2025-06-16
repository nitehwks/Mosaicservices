import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, Wrench, Paintbrush, Hammer, Settings } from "lucide-react";

export default function ServicesPage() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0" style={{backgroundColor: 'hsl(40, 25%, 92%, 0.85)'}}></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Painting & Flooring */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mb-6">
                <Paintbrush className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Painting & Flooring</h2>
              <p className="text-lg text-secondary mb-6">
                Transform your spaces with professional painting and flooring services. 
                We deliver quality finishes that enhance your home's beauty and value.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Interior and exterior painting
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Vinyl floor installation and repair
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Wood floor installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Tile work and replacement
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Shiplap and decorative finishes
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Painting Quote</Link>
              </Button>
            </div>
            <div className="lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional painting and flooring"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Installation & Specialized Services */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mb-6">
                <Settings className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Installation & Specialized Services</h2>
              <p className="text-lg text-secondary mb-6">
                Professional installation services and specialized handyman work. From fixtures to 
                complete remodels, we handle projects of all sizes with precision and care.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Ceiling fan and light fixture installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  TV mounting and electrical work
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Cabinet and vanity installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Kitchen and bathroom remodeling
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Rental turnovers and property prep
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Installation Quote</Link>
              </Button>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional installation services"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
