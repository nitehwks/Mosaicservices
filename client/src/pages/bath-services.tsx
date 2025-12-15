import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, Bath, Droplets, Wrench, Paintbrush } from "lucide-react";

export default function BathServicesPage() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Bathroom Remodeling Services</h1>
          <p className="text-xl text-black max-w-3xl mx-auto">
            Complete bathroom renovations from design to finish. Modern fixtures, tile work, and expert installation for your dream bathroom.
          </p>
        </div>

        {/* Bathroom Renovation */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Bath className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Complete Bathroom Renovation</h2>
              <p className="text-lg text-black mb-6">
                Transform your bathroom into a modern, functional space with our comprehensive renovation services.
                From concept to completion, we handle every aspect of your bathroom remodel.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Custom vanity installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Tile and flooring installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Shower and bathtub installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Lighting and electrical work
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Complete design consultation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Replacement of bathroom hardware
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Renovation Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Plumbing Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Droplets className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Plumbing & Fixture Installation</h2>
              <p className="text-lg text-black mb-6">
                Professional plumbing services for your bathroom needs. Expert installation and repair
                of all bathroom fixtures and plumbing systems.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Toilet installation and repair
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Faucet and sink installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Shower and tub plumbing
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Water line and drain repair
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Emergency plumbing repairs
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Plumbing Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Tile Work */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Wrench className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Tile Work & Finishes</h2>
              <p className="text-lg text-black mb-6">
                Expert tile installation and finishing work. Create beautiful, durable surfaces
                that enhance your bathroom's style and functionality.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Ceramic and porcelain tile installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Natural stone tile work
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Backsplash and accent walls
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Grout and caulking services
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Waterproofing and preparation
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Tile Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}