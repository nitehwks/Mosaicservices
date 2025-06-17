import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Home from "@/pages/home";
import ComingSoon from "@/pages/coming-soon";
import Services from "@/pages/services";
import Gallery from "@/pages/gallery";
import Contact from "@/pages/contact";
import Testimonial from "@/pages/testimonial";
import Admin from "@/pages/admin";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ComingSoon} />
      <Route path="/preview" component={Home} />
      <Route path="/preview/services" component={Services} />
      <Route path="/preview/gallery" component={Gallery} />
      <Route path="/preview/contact" component={Contact} />
      <Route path="/preview/testimonial" component={Testimonial} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [location] = useLocation();
  const showNavigation = location.startsWith('/preview') || location.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background Image Layer with 10% opacity */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url("/stone-entrance.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.1
        }}
      ></div>
      
      {/* Content layer above background */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {showNavigation && <Navigation />}
        <main className="flex-1">
          <Router />
        </main>
        {showNavigation && <Footer />}
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
