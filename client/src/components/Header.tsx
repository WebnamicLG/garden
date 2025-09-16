import { Menu, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold" data-testid="text-logo">
              Grüne Oase Gärtnerei
            </h1>
            <nav className="hidden md:flex space-x-6" data-testid="nav-main">
              <a href="#home" className="hover-elevate px-3 py-2 rounded-md" data-testid="link-home">
                Home
              </a>
              <a href="#pflanzen" className="hover-elevate px-3 py-2 rounded-md" data-testid="link-plants">
                Pflanzen
              </a>
              <a href="#services" className="hover-elevate px-3 py-2 rounded-md" data-testid="link-services">
                Services
              </a>
              <a href="#about" className="hover-elevate px-3 py-2 rounded-md" data-testid="link-about">
                Über uns
              </a>
              <a href="#contact" className="hover-elevate px-3 py-2 rounded-md" data-testid="link-contact">
                Kontakt
              </a>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1" data-testid="text-phone">
                <Phone className="w-4 h-4" />
                <span>+49 123 456 789</span>
              </div>
              <div className="flex items-center space-x-1" data-testid="text-location">
                <MapPin className="w-4 h-4" />
                <span>Gartenstraße 42, 12345 Grünstadt</span>
              </div>
            </div>
            
            <Button variant="secondary" size="sm" data-testid="button-contact">
              Beratung anfragen
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden" 
              data-testid="button-menu"
              onClick={() => console.log('Mobile menu triggered')}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}