import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Star } from "lucide-react";
import logoImage from "@assets/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg";

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <img 
            src={logoImage} 
            alt="Mosaic Services LLC Logo" 
            className="h-32 w-auto mx-auto mb-8 rounded-lg shadow-lg"
          />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-6">
          Coming Soon
        </h1>
        
        <p className="text-xl text-cyan-200 mb-8 max-w-xl mx-auto">
          We're putting the finishing touches on our new website. 
          In the meantime, you can still reach us for all your handyman needs!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button asChild className="bg-yellow-300 text-blue-800 hover:bg-yellow-200 px-8 py-3 rounded-lg font-semibold">
            <a href="tel:(612) 501-4158" className="flex items-center justify-center">
              <Phone className="mr-2 h-5 w-5" />
              Call (612) 501-4158
            </a>
          </Button>
          
          <Button asChild className="border-2 border-cyan-300 text-cyan-200 hover:bg-cyan-300 hover:text-blue-800 px-8 py-3 rounded-lg font-semibold">
            <a href="mailto:nate@mosaicservicesllc.com" className="flex items-center justify-center">
              <Mail className="mr-2 h-5 w-5" />
              Email Us
            </a>
          </Button>
        </div>
        
        <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm p-6 rounded-lg border border-white/20 mb-8">
          <h2 className="text-2xl font-bold text-pink-200 mb-4">
            Professional Handyman Services
          </h2>
          <p className="text-emerald-200">
            Serving Minneapolis, St. Paul, and surrounding areas with reliable, quality craftsmanship.
          </p>
        </div>
        
        <Link href="/preview">
          <Button className="bg-purple-500/80 text-white hover:bg-purple-600/80 px-6 py-2 rounded-lg font-medium">
            <Star className="mr-2 h-4 w-4" />
            Preview Website
          </Button>
        </Link>
      </div>
    </div>
  );
}