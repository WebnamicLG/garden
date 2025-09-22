import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Users, Truck, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import landscapingImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";

const services = [
  {
    id: "landscaping",
    title: "Gartenplanung & Landschaftsbau",
    description: "Professionelle Planung und Umsetzung Ihres Traumgartens. Von der ersten Idee bis zur vollständigen Realisierung.",
    icon: Scissors,
    features: ["3D Gartenplanung", "Komplette Umsetzung", "Nachbetreuung"],
    price: "ab 2.500€"
  },
  {
    id: "consultation",
    title: "Gartenberatung & Pflanzenhilfe",
    description: "Kompetente Beratung für alle Gartenfragen. Unsere Experten helfen bei Pflanzenwahl, Pflege und Gartengestaltung.",
    icon: Users,
    features: ["Vor-Ort-Beratung", "Pflanzenauswahl", "Pflegetipps"],
    price: "ab 80€/h"
  },
  {
    id: "delivery",
    title: "Lieferservice & Pflanzung",
    description: "Bequeme Lieferung direkt zu Ihnen nach Hause. Auf Wunsch übernehmen wir auch die fachgerechte Pflanzung.",
    icon: Truck,
    features: ["Kostenlose Lieferung ab 150€", "Fachgerechte Pflanzung", "Anwachsgarantie"],
    price: "ab 25€"
  },
  {
    id: "maintenance",
    title: "Gartenpflege & Wartung",
    description: "Regelmäßige Pflege Ihres Gartens durch unsere Fachkräfte. Damit Ihre grüne Oase immer perfekt aussieht.",
    icon: MessageCircle,
    features: ["Regelmäßige Pflege", "Saisonale Arbeiten", "Pflanzengesundheit"],
    price: "ab 45€/h"
  }
];

export default function Services() {
  return (
    <section className="py-16 bg-card" data-testid="section-services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-card-foreground mb-4" data-testid="text-services-title">
            Unsere Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Von der Beratung bis zur kompletten Gartengestaltung - wir begleiten Sie auf dem Weg zu Ihrem Traumgarten.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card 
                  key={service.id} 
                  className="hover-elevate"
                  data-testid={`card-service-${service.id}`}
                >
                  <CardHeader className="flex flex-row items-start space-y-0 gap-4 bg-white">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2" data-testid={`text-service-title-${service.id}`}>
                        {service.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground" data-testid={`text-service-desc-${service.id}`}>
                        {service.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-primary" data-testid={`text-price-${service.id}`}>
                        {service.price}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0 bg-white">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {service.features.map((feature, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                          data-testid={`badge-feature-${service.id}-${index}`}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <Link href="/services">
                      <Button 
                        variant="default" 
                        size="sm"
                        data-testid={`button-request-${service.id}`}
                        aria-label={`Mehr über ${service.title} erfahren`}
                      >
                        Mehr erfahren
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="relative">
            <img 
              src={landscapingImage} 
              alt="Professionelle Gartengestaltung"
              className="w-full h-full object-cover rounded-lg shadow-lg"
              data-testid="img-services-showcase"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2" data-testid="text-showcase-title">
                Professionelle Gartengestaltung
              </h3>
              <p className="text-sm opacity-90" data-testid="text-showcase-desc">
                Über 500 erfolgreich realisierte Gartenprojekte
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}