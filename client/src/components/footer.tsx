import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-slate text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Mosaic Services <span className="text-orange-400 font-bold">LLC</span>
            </h3>
            <p className="text-gray-300 mb-4">
              Comprehensive handyman and home repair services with over 10 years of experience 
              solving household problems throughout the metro area.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/preview" className="text-gray-300 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/preview/services" className="text-gray-300 hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/preview/gallery" className="text-gray-300 hover:text-accent transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/preview/contact" className="text-gray-300 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/preview/testimonial" className="text-gray-300 hover:text-accent transition-colors">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-300">General Repairs</span></li>
              <li><span className="text-gray-300">Painting & Flooring</span></li>
              <li><span className="text-gray-300">Installation Services</span></li>
              <li><span className="text-gray-300">Handyman Services</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <Phone className="mr-2 h-4 w-4" />
                (612) 501-4158
              </p>
              <p className="flex items-center">
                <Mail className="mr-2 h-4 w-4" />
nate@mosaicservicesllc.com
              </p>
              <p className="flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                Greater Metro Area
              </p>
              <p className="flex items-center">
                <Clock className="mr-2 h-4 w-4" />
                Mon-Wed: 7AM-6PM<br />
                Thu-Fri: 7AM-5PM<br />
                Sat: 8AM-12PM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 mb-4 md:mb-0">
              &copy; 2024 Mosaic Services <span className="text-orange-400 font-bold">LLC</span>. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                Terms of Service
              </a>
              <span className="text-gray-300">Licensed & Insured</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}