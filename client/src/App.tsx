import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { queryClient } from "./lib/queryClient";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PlantCategories from "@/components/PlantCategories";
import Services from "@/components/Services";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Impressum from "@/components/Impressum";
import Datenschutz from "@/components/Datenschutz";
import KontaktPage from "@/pages/KontaktPage";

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