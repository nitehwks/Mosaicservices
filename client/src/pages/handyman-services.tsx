import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, Wrench, Paintbrush, Hammer, Settings, Zap, Droplets } from "lucide-react";

export default function HandymanServicesPage() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Handyman Services</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            Professional repair services, maintenance, painting, electrical, plumbing, and carpentry work.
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
              <h2 className="text-3xl font-bold text-dark-slate mb-6">General Repairs & Maintenance</h2>
              <p className="text-lg text-secondary mb-6">
                We specialize in solving household problems that larger contractors often overlook. 
                Our creative solutions handle all your repair and maintenance needs efficiently.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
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
          </div>
        </div>

        {/* Painting Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Paintbrush className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Painting & Finishing</h2>
              <p className="text-lg text-secondary mb-6">
                Transform your spaces with professional painting services. 
                We deliver quality finishes that enhance your home's beauty and value.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Interior and exterior painting
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Cabinet and furniture painting
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Trim and molding installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Wallpaper removal and installation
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
          </div>
        </div>

        {/* Electrical Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Zap className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Electrical Work</h2>
              <p className="text-lg text-secondary mb-6">
                Safe, professional electrical services for your home. From simple fixture installation
                to complex electrical repairs, we handle it all with expertise.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Light fixture and ceiling fan installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Outlet and switch installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  GFCI and safety upgrades
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  TV mounting and wiring
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Troubleshooting and repairs
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Electrical Quote</Link>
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
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Plumbing Services</h2>
              <p className="text-lg text-secondary mb-6">
                Reliable plumbing services for repairs and installations. Quick response
                for emergency repairs and professional installation of new fixtures.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Faucet and fixture installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Leak detection and repair
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Toilet installation and repair
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Drain cleaning and unclogging
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Water heater maintenance
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Plumbing Quote</Link>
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
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Carpentry & Installation</h2>
              <p className="text-lg text-secondary mb-6">
                Custom carpentry and installation services. From built-ins to repairs,
                we create functional, beautiful woodwork for your home.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Custom shelving and built-ins
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Trim and molding installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Deck and fence repairs
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Flooring installation and repair
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Wood refinishing and restoration
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Carpentry Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}