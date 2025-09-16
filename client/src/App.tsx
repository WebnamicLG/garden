import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { queryClient } from "./lib/queryClient";
import { useEffect } from "react";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PlantCategories from "@/components/PlantCategories";
import Services from "@/components/Services";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Impressum from "@/components/Impressum";
import Datenschutz from "@/components/Datenschutz";
import KontaktPage from "@/pages/KontaktPage";
import PflanzenPage from "@/pages/PflanzenPage";
import ServicesPage from "@/pages/ServicesPage";
import AboutPage from "@/pages/AboutPage";
import GartenplanungPage from "@/pages/GartenplanungPage";
import LandschaftsbauPage from "@/pages/LandschaftsbauPage";
import PflanzenpflegePage from "@/pages/PflanzenpflegePage";
import BeratungPage from "@/pages/BeratungPage";
import TeamPage from "@/pages/TeamPage";

function ScrollToTopOnRouteChange() {
  const [location] = useLocation();
  
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Scroll to top when route changes (but not for hash-only changes)
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }, [location]);
  
  return null;
}

function HomePage() {
  return (
    <main>
      <Hero />
      <PlantCategories />
      <Services />
      <About />
    </main>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/pflanzen" component={PflanzenPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/gartenplanung" component={GartenplanungPage} />
      <Route path="/services/landschaftsbau" component={LandschaftsbauPage} />
      <Route path="/services/pflanzenpflege" component={PflanzenpflegePage} />
      <Route path="/services/beratung" component={BeratungPage} />
      <Route path="/team" component={TeamPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/kontakt" component={KontaktPage} />
      <Route path="/impressum" component={Impressum} />
      <Route path="/datenschutz" component={Datenschutz} />
      {/* Fallback to home for any other route */}
      <Route path="/:rest*" component={HomePage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollToTopOnRouteChange />
        <div className="min-h-screen bg-background">
          <Header />
          <Router />
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;