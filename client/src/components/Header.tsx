import { Menu, Phone, Leaf, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "wouter";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link 
              href="/"
              className="flex items-center space-x-2 hover-elevate px-2 py-1 rounded-md transition-all"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                console.log('Logo clicked - navigating to home and scrolling to top');
              }}
              data-testid="button-logo"
            >
              <Leaf className="w-8 h-8" />
              <h1 className="text-2xl font-bold" data-testid="text-logo">
                Gärtnerei Fritz
              </h1>
            </Link>
            <nav className="hidden md:flex space-x-6" data-testid="nav-main">
              <Link href="/" className="hover-elevate px-3 py-2 rounded-md hover:underline hover:decoration-secondary hover:decoration-2 hover:underline-offset-4 transition-all" data-testid="link-home">
                Home
              </Link>
              <Link href="/pflanzen" className="hover-elevate px-3 py-2 rounded-md hover:underline hover:decoration-secondary hover:decoration-2 hover:underline-offset-4 transition-all" data-testid="link-plants">
                Pflanzen
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 hover-elevate px-3 py-2 rounded-md hover:underline hover:decoration-secondary hover:decoration-2 hover:underline-offset-4 transition-all" data-testid="dropdown-services">
                  Services
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="bg-background text-foreground border shadow-lg">
                  <DropdownMenuItem asChild>
                    <Link href="/services" className="flex w-full cursor-pointer" data-testid="link-services-overview">
                      Service-Übersicht
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/gartenplanung" className="flex w-full cursor-pointer" data-testid="link-gartenplanung">
                      Gartenplanung
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/landschaftsbau" className="flex w-full cursor-pointer" data-testid="link-landschaftsbau">
                      Landschaftsbau
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/pflanzenpflege" className="flex w-full cursor-pointer" data-testid="link-pflanzenpflege">
                      Pflanzenpflege
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/beratung" className="flex w-full cursor-pointer" data-testid="link-beratung">
                      Beratung
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link href="/about" className="hover-elevate px-3 py-2 rounded-md hover:underline hover:decoration-secondary hover:decoration-2 hover:underline-offset-4 transition-all" data-testid="link-about">
                Über uns
              </Link>
              <Link href="/kontakt" className="hover-elevate px-3 py-2 rounded-md hover:underline hover:decoration-secondary hover:decoration-2 hover:underline-offset-4 transition-all" data-testid="link-contact">
                Kontakt
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <a href="tel:+49123456789" className="hidden lg:flex items-center space-x-1 text-sm hover-elevate px-2 py-1 rounded-md transition-all" data-testid="link-phone">
              <Phone className="w-4 h-4" />
              <span>+49 123 456 789</span>
            </a>
            
            <Link href="/kontakt">
              <Button variant="secondary" size="sm" data-testid="button-contact">
                Beratung anfragen
              </Button>
            </Link>
            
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