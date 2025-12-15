import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, Wrench, Paintbrush, Hammer, Settings, Home, CheckCircle } from "lucide-react";

export default function HandymanServicesPage() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Handyman Services</h1>
          <p className="text-xl text-black max-w-3xl mx-auto">
            Professional repair services, maintenance, painting, tile work, windows & door installation, and carpentry work.
            We solve household problems creatively and efficiently.
          </p>
        </div>

        {/* General Repairs & Maintenance */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Wrench className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">General Repairs & Maintenance</h2>
              <p className="text-lg text-black mb-6">
                We specialize in solving household problems that larger contractors often overlook. 
                Our creative solutions handle all your repair and maintenance needs efficiently.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  General handyman repairs
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Drywall repair
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Interior and exterior door repairs
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Trim, baseboard, and molding repairs
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Fence and gate repairs
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Deck repairs (structural as well)
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Caulking and sealing (windows, tubs, doors, etc.)
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Repair Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Painting Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Paintbrush className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Painting & Finishing</h2>
              <p className="text-lg text-black mb-6">
                Transform your spaces with professional painting services. 
                We deliver quality finishes that enhance your home's beauty and value.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Interior and exterior painting
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Enamel trim painting
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Cabinet painting
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Whole house or touch up painting (exterior or interior)
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Staining projects
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Caulking services
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Painting Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Windows & Door Installation */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Home className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Windows & Door Installation</h2>
              <p className="text-lg text-black mb-6">
                Professional window and door installation services. Improve your home's energy efficiency,
                security, and curb appeal with expert installation and replacement services.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Window installation and replacement
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Interior and exterior door installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Door frame repair and replacement
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Weather sealing and insulation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Hardware installation and repair
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Installation Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Carpentry Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Hammer className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Carpentry & Installation</h2>
              <p className="text-lg text-black mb-6">
                Custom carpentry and installation services. From built-ins to repairs,
                we create functional, beautiful woodwork for your home.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Trim and molding installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Flooring installation and repair
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Wood refinishing and restoration
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Cabinet door and drawer repairs
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Shelf and closet repairs or installs
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Siding repair (vinyl, fiber cement, wood)
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Rot repair on trim and fascia
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Fencing and post replacement
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Gutter repair and reattachment
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Weatherproofing and sealing
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Deck repair and modification
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Carpentry Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Installation and Assembly Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Settings className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Installation and Assembly Services</h2>
              <p className="text-lg text-black mb-6">
                Professional installation and assembly services for your home.
                We handle furniture, fixtures, and equipment with care and precision.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  TV wall mounting
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Blinds, curtain rods, and shelves
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Furniture assembly
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Appliance installation
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Door or window installation
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Assembly Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Specialty Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Wrench className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-6">Specialty Services</h2>
              <p className="text-lg text-black mb-6">
                Specialized services for unique home improvement needs.
                We tackle the projects that require extra care and expertise.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Aging in place modifications
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Rental property punch list work
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Pre-sale home repair packages
                </li>
                <li className="flex items-center text-black">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Storm damage minor repairs
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Specialty Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}