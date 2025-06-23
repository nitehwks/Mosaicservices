import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Bath", href: "/bath-services" },
    { name: "Kitchen", href: "/kitchen-services" },
    { name: "Handyman", href: "/handyman-services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reviews", href: "/testimonial" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Mosaic Services
                </h1>
                <p className="text-sm text-gray-700">Professional Handyman</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-blue-700 border-b-2 border-blue-700"
                      : "text-gray-800 hover:text-blue-700"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Button asChild className="bg-blue-700 hover:bg-blue-800 text-white">
                <a href="tel:(612) 501-4158">
                  <Phone className="mr-2 h-4 w-4" />
                  (612) 501-4158
                </a>
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-gray-800" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`block px-3 py-2 font-medium text-lg ${
                        isActive(item.href)
                          ? "text-blue-700"
                          : "text-gray-800 hover:text-blue-700"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Button asChild className="bg-blue-700 hover:bg-blue-800 text-white mt-4">
                    <a href="tel:(612) 501-4158">
                      <Phone className="mr-2 h-4 w-4" />
                      (612) 501-4158
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}