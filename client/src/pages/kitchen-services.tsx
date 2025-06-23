import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Check, ChefHat, Hammer, Paintbrush, Zap } from "lucide-react";

export default function KitchenServicesPage() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Kitchen Remodeling Services</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            Transform your kitchen with custom cabinets, countertops, backsplashes, and appliance installation. 
            Complete kitchen renovations from design to finish.
          </p>
        </div>

        {/* Kitchen Renovation */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <ChefHat className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Complete Kitchen Renovation</h2>
              <p className="text-lg text-secondary mb-6">
                Full kitchen remodeling services from concept to completion. We create functional, 
                beautiful kitchens that become the heart of your home.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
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
                  Backsplash design and installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Kitchen island construction
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Complete design consultation
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Kitchen Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Cabinet Services */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Hammer className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Cabinet Installation & Refinishing</h2>
              <p className="text-lg text-secondary mb-6">
                Expert cabinet services including new installation, refinishing, and custom modifications.
                Transform your kitchen storage with professional craftsmanship.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  New cabinet installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Cabinet refinishing and painting
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Hardware installation and upgrade
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Custom cabinet modifications
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Soft-close drawer and door installation
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Cabinet Quote</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Appliance Installation */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div>
              <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6">
                <Zap className="text-white h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold text-dark-slate mb-6">Appliance Installation & Electrical</h2>
              <p className="text-lg text-secondary mb-6">
                Professional appliance installation and electrical work for your kitchen.
                Safe, code-compliant installation of all major kitchen appliances.
              </p>
              <ul className="space-y-3 mb-8 text-left max-w-lg mx-auto">
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Dishwasher and garbage disposal installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Range hood and ventilation systems
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Under-cabinet lighting installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  Electrical outlet and switch installation
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="text-green-500 mr-3 h-5 w-5" />
                  GFCI and safety upgrades
                </li>
              </ul>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Get Electrical Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}