import { Leaf, Facebook, Instagram, Mail, Phone, Shield, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ProtectedEmail } from "@/components/ProtectedEmail";

const footerLinks = {
  company: [
    { label: "Über uns", href: "#about" },
    { label: "Team", href: "/team" }
  ],
  services: [
    { label: "Gartenplanung", href: "/services/gartenplanung" },
    { label: "Landschaftsbau", href: "/services/landschaftsbau" },
    { label: "Pflanzenpflege", href: "/services/pflanzenpflege" },
    { label: "Beratung", href: "/services/beratung" }
  ],
  plants: [
    { label: "Blumen", href: "#flowers" },
    { label: "Kräuter", href: "#herbs" },
    { label: "Bäume", href: "#trees" },
    { label: "Gemüse", href: "#vegetables" }
  ],
  legal: [
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "Impressum", href: "/impressum" }
  ]
};

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" data-testid="footer-main">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link 
              href="/"
              className="flex items-center space-x-2 mb-4 hover-elevate px-2 py-1 rounded-md transition-all"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                console.log('Footer logo clicked - navigating to home and scrolling to top');
              }}
              data-testid="button-footer-logo"
            >
              <Leaf className="w-8 h-8" />
              <h3 className="text-2xl font-bold" data-testid="text-footer-logo">
                Gärtnerei Fritz
              </h3>
            </Link>
            <p className="text-primary-foreground/80 mb-6 max-w-md" data-testid="text-footer-description">
              Ihr Partner für wunderschöne Gärten seit über 30 Jahren. 
              Nachhaltigkeit, Qualität und persönliche Beratung stehen bei uns im Mittelpunkt.
            </p>
            
            <div className="space-y-2 mb-6">
              <div className="flex items-center space-x-2" data-testid="text-footer-address">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Vor dem Bardowicker Tore 6a, 21339 Lüneburg</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="text-footer-phone">
                <Phone className="w-4 h-4" />
                <a href="tel:+49123456789" className="text-sm hover:underline transition-colors">
                  +49 123 456 789
                </a>
              </div>
              <div className="flex items-center space-x-2" data-testid="text-footer-email">
                <Mail className="w-4 h-4" />
                <ProtectedEmail 
                  email="info@gaertnerei-fritz.de" 
                  className="text-sm"
                  data-testid="email-footer-protected"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/kontakt">
                <Button 
                  variant="secondary" 
                  size="sm"
                  data-testid="button-footer-contact"
                >
                  Kontakt
                </Button>
              </Link>
              
              <div className="flex space-x-3">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hover:bg-primary-foreground/10"
                  data-testid="button-social-facebook"
                  onClick={() => console.log('Facebook clicked')}
                >
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hover:bg-primary-foreground/10"
                  data-testid="button-social-instagram"
                  onClick={() => console.log('Instagram clicked')}
                >
                  <Instagram className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Links Sections */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-company-title">Unternehmen</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors hover-elevate px-1 py-1 rounded"
                    data-testid={`link-footer-company-${index}`}
                    onClick={() => console.log(`${link.label} clicked`)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-services-title">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('/') ? (
                    <Link 
                      href={link.href}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors hover-elevate px-1 py-1 rounded"
                      data-testid={`link-footer-services-${index}`}
                      onClick={() => console.log(`${link.label} clicked`)}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a 
                      href={link.href}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors hover-elevate px-1 py-1 rounded"
                      data-testid={`link-footer-services-${index}`}
                      onClick={() => console.log(`${link.label} clicked`)}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-legal-title">Rechtliches</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('/') ? (
                    <Link 
                      href={link.href}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors hover-elevate px-1 py-1 rounded"
                      data-testid={`link-footer-legal-${index}`}
                      onClick={() => console.log(`${link.label} clicked`)}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a 
                      href={link.href}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors hover-elevate px-1 py-1 rounded"
                      data-testid={`link-footer-legal-${index}`}
                      onClick={() => console.log(`${link.label} clicked`)}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-foreground/80" data-testid="text-footer-copyright">
              © {new Date().getFullYear()} Gärtnerei Fritz. Alle Rechte vorbehalten.
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <span className="flex items-center space-x-1" data-testid="text-footer-sustainability">
                <Leaf className="w-4 h-4 text-green-400" />
                <span>100% nachhaltig</span>
              </span>
              <span className="text-primary-foreground/60">•</span>
              <span className="flex items-center space-x-1" data-testid="text-footer-certification">
                <Shield className="w-4 h-4 text-blue-400" />
                <span>Bio-zertifiziert</span>
              </span>
              <span className="text-primary-foreground/60">•</span>
              <span className="flex items-center space-x-1" data-testid="text-footer-regional">
                <MapPin className="w-4 h-4 text-orange-400" />
                <span>Regional verwurzelt</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}