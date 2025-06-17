
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Wrench, 
  Paintbrush, 
  Hammer, 
  Home, 
  Award, 
  Shield, 
  Clock, 
  Phone,
  Mail,
  MapPin,
  Users
} from "lucide-react";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function ComingSoonPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="mosaic-hero min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={logoImage} 
                alt="Mosaic Services LLC Logo" 
                className="h-32 w-auto mx-auto mb-6 rounded-lg shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-yellow-300 mb-6">
              Coming Soon
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-cyan-200 mb-6">
              Professional Handyman Services
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              We're putting the finishing touches on our new website! 
              Mosaic Services LLC provides reliable, professional handyman services for your home and business.
            </p>
            
            {/* Contact Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8 max-w-2xl mx-auto border border-white/20">
              <h3 className="text-2xl font-bold text-yellow-300 mb-6">Get In Touch</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center justify-center text-cyan-200">
                  <Phone className="h-6 w-6 mr-3" />
                  <a href="tel:(612) 501-4158" className="text-lg hover:text-yellow-300 transition-colors">
                    (612) 501-4158
                  </a>
                </div>
                <div className="flex items-center justify-center text-cyan-200">
                  <Mail className="h-6 w-6 mr-3" />
                  <span className="text-lg">Contact us for estimates</span>
                </div>
              </div>
            </div>

            {/* Quick Services Preview */}
            <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Wrench className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-cyan-200 mb-2">General Repairs</h3>
                <p className="text-blue-100">Fix leaky faucets, doors, handles, and household problems.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Paintbrush className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-cyan-200 mb-2">Painting Services</h3>
                <p className="text-blue-100">Interior and exterior painting for a fresh new look.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Home className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-cyan-200 mb-2">Home Improvements</h3>
                <p className="text-blue-100">Kitchen updates, bathroom renovations, and more.</p>
              </div>
            </div>

            {/* Why Choose Us Preview */}
            <div className="grid md:grid-cols-4 gap-4 mb-8 max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <Shield className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                <h4 className="font-semibold text-blue-200">Licensed & Insured</h4>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <Clock className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                <h4 className="font-semibold text-emerald-200">15+ Years Experience</h4>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <Award className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                <h4 className="font-semibold text-amber-200">Quality Guaranteed</h4>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <Users className="h-8 w-8 text-yellow-300 mx-auto mb-2" />
                <h4 className="font-semibold text-purple-200">Local & Trusted</h4>
              </div>
            </div>

            {/* Temporary Access Link */}
            <div className="bg-yellow-300/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-300/30 max-w-md mx-auto">
              <p className="text-yellow-200 mb-4">Preview our full website:</p>
              <Link href="/preview" className="bg-yellow-300 text-blue-800 hover:bg-yellow-200 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 inline-block">
                View Full Site Preview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
