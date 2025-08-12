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
        <div className="flex justify-between items-center h-36 md:h-36">
          <div className="flex items-center ml-2 md:ml-8">
            <Link href="/" className="flex items-center">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="h-20 w-20 md:h-32 md:w-32 rounded-lg object-cover"
              />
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
          <div className="md:hidden mr-2">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-12 w-12">
                  <Menu className="h-6 w-6 text-gray-800" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-2 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`block px-4 py-4 font-medium text-lg rounded-lg min-h-[48px] flex items-center transition-colors ${
                        isActive(item.href)
                          ? "text-blue-700 bg-blue-50"
                          : "text-gray-100 hover:text-white hover:bg-gray-100 hover:text-gray-800"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Button asChild className="bg-blue-700 hover:bg-blue-800 text-white mt-6 h-12">
                    <a href="tel:(612) 501-4158" className="flex items-center justify-center">
                      <Phone className="mr-2 h-5 w-5" />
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