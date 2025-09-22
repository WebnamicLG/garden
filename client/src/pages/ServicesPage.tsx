import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Scissors, Users, Truck, MessageCircle, CheckCircle, ArrowRight, Star, Calendar, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { OptimizedImage } from "@/components/OptimizedImage";

import landscapingImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";

const services = [
  {
    id: "landscaping",
    title: "Gartenplanung & Landschaftsbau",
    description: "Professionelle Planung und Umsetzung Ihres Traumgartens. Von der ersten Idee bis zur vollständigen Realisierung.",
    longDescription: "Unser erfahrenes Team erstellt maßgeschneiderte Gartenpläne, die perfekt zu Ihren Wünschen und Ihrem Budget passen. Mit moderner 3D-Visualisierung können Sie Ihren Traumgarten bereits vor der Umsetzung erleben.",
    icon: Scissors,
    image: landscapingImage,
    features: ["3D Gartenplanung", "Komplette Umsetzung", "Nachbetreuung", "Wasserspiele", "Beleuchtungskonzepte", "Terrassenbau"],
    price: "ab 2.500€",
    duration: "2-8 Wochen",
    process: [
      "Erstberatung vor Ort",
      "3D-Planung & Kostenvoranschlag", 
      "Umsetzung durch Fachkräfte",
      "Abnahme & Nachbetreuung"
    ]
  },
  {
    id: "consultation",
    title: "Gartenberatung & Pflanzenhilfe",
    description: "Kompetente Beratung für alle Gartenfragen. Unsere Experten helfen bei Pflanzenwahl, Pflege und Gartengestaltung.",
    longDescription: "Unsere Gartenexperten kommen zu Ihnen nach Hause und beraten Sie individuell. Egal ob Neubepflanzung, Problemdiagnose oder Pflegetipps - wir finden gemeinsam die beste Lösung für Ihren Garten.",
    icon: Users,
    image: landscapingImage,
    features: ["Vor-Ort-Beratung", "Pflanzenauswahl", "Pflegetipps", "Bodenanalyse", "Krankheitsdiagnose", "Düngeberatung"],
    price: "ab 80€/h",
    duration: "1-3 Stunden",
    process: [
      "Terminvereinbarung",
      "Vor-Ort-Analyse", 
      "Beratung & Empfehlungen",
      "Schriftlicher Pflegeplan"
    ]
  },
  {
    id: "delivery",
    title: "Lieferservice & Pflanzung",
    description: "Bequeme Lieferung direkt zu Ihnen nach Hause. Auf Wunsch übernehmen wir auch die fachgerechte Pflanzung.",
    longDescription: "Sparen Sie sich schweres Tragen und lange Wege. Wir liefern Ihre Pflanzen direkt zu Ihnen und pflanzen sie auf Wunsch fachgerecht ein. Mit unserer Anwachsgarantie sind Sie auf der sicheren Seite.",
    icon: Truck,
    image: landscapingImage,
    features: ["Kostenlose Lieferung ab 150€", "Fachgerechte Pflanzung", "Anwachsgarantie", "Flexible Termine", "Große Pflanzen möglich", "Entsorgung alter Pflanzen"],
    price: "ab 25€",
    duration: "1-2 Stunden",
    process: [
      "Bestellung & Terminabsprache",
      "Lieferung zum Wunschtermin", 
      "Professionelle Pflanzung",
      "6 Monate Anwachsgarantie"
    ]
  },
  {
    id: "maintenance",
    title: "Gartenpflege & Wartung",
    description: "Regelmäßige Pflege Ihres Gartens durch unsere Fachkräfte. Damit Ihre grüne Oase immer perfekt aussieht.",
    longDescription: "Lehnen Sie sich zurück und genießen Sie Ihren Garten. Unser Pflegeteam übernimmt alle anfallenden Arbeiten - vom Rasenschnitt bis zum Rosenschnitt, von der Bewässerung bis zur Schädlingsbekämpfung.",
    icon: MessageCircle,
    image: landscapingImage,
    features: ["Regelmäßige Pflege", "Saisonale Arbeiten", "Pflanzengesundheit", "Rasenpflege", "Heckenschnitt", "Unkrautentfernung"],
    price: "ab 45€/h",
    duration: "Regelmäßig",
    process: [
      "Erstbegehung & Pflegeplan",
      "Regelmäßige Termine", 
      "Saisonale Anpassungen",
      "Dokumentation & Berichte"
    ]
  }
];

const testimonials = [
  {
    name: "Familie Müller",
    service: "Gartenplanung",
    rating: 5,
    text: "Unser Garten ist ein absoluter Traum geworden! Die 3D-Planung hat uns sehr geholfen und das Team war super professionell.",
    project: "Komplette Gartenumgestaltung"
  },
  {
    name: "Herr Schmidt",
    service: "Gartenpflege", 
    rating: 5,
    text: "Seit 2 Jahren lasse ich meinen Garten von Fritz pflegen. Perfekte Arbeit, zuverlässig und immer freundlich.",
    project: "Regelmäßige Gartenpflege"
  },
  {
    name: "Frau Weber",
    service: "Beratung",
    rating: 5,
    text: "Die Beratung war Gold wert! Endlich weiß ich, welche Pflanzen in meinen Garten passen und wie ich sie pflege.",
    project: "Pflanzberatung"
  }
];

const processSteps = [
  {
    step: "1",
    title: "Erstberatung",
    description: "Kostenlose Beratung vor Ort oder in unserer Gärtnerei"
  },
  {
    step: "2", 
    title: "Planung",
    description: "Individuelle Planung nach Ihren Wünschen und Budget"
  },
  {
    step: "3",
    title: "Umsetzung",
    description: "Professionelle Umsetzung durch unsere Fachkräfte"
  },
  {
    step: "4",
    title: "Nachbetreuung",
    description: "Begleitung und Pflege für langfristige Freude"
  }
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Services | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professionelle Garten-Services von der Gärtnerei Fritz - Gartenplanung, Beratung, Lieferservice und Gartenpflege aus einer Hand.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary/10 to-primary/20" data-testid="section-services-hero">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6" data-testid="text-services-title">
              Unsere Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid="text-services-subtitle">
              Von der ersten Beratung bis zur kompletten Gartengestaltung - wir begleiten Sie auf dem Weg zu Ihrem Traumgarten.
              Professionell, zuverlässig und mit über 30 Jahren Erfahrung.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                30+ Jahre Erfahrung
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <CheckCircle className="w-4 h-4 mr-2" />
                Vollservice
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Calendar className="w-4 h-4 mr-2" />
                Termingarantie
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-background" data-testid="section-services-overview">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-overview-title">
              Unsere Leistungen im Detail
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-overview-subtitle">
              Klicken Sie auf einen Service für weitere Details
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const isSelected = selectedService === service.id;
              
              return (
                <Card 
                  key={service.id} 
                  className={`group hover-elevate cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary' : ''}`}
                  data-testid={`card-service-${service.id}`}
                  onClick={() => setSelectedService(isSelected ? null : service.id)}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative h-64 md:h-auto">
                      <OptimizedImage 
                        src={service.image} 
                        alt={service.title}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        data-testid={`img-service-${service.id}`}
                      />
                      <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                        {service.price}
                      </div>
                      <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm p-2 rounded-full">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3" data-testid={`text-title-${service.id}`}>
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid={`text-description-${service.id}`}>
                        {service.description}
                      </p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Dauer: {service.duration}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.features.slice(0, 3).map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {service.features.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{service.features.length - 3} weitere
                          </Badge>
                        )}
                      </div>
                      
                      {isSelected && (
                        <div className="space-y-4 border-t pt-4">
                          <div>
                            <h4 className="font-semibold text-sm text-primary mb-2">Beschreibung:</h4>
                            <p className="text-sm text-muted-foreground">{service.longDescription}</p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-sm text-primary mb-2">Alle Leistungen:</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {service.features.map((feature, featureIndex) => (
                                <div key={featureIndex} className="flex items-center text-xs">
                                  <CheckCircle className="w-3 h-3 text-green-600 mr-1" />
                                  <span>{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-sm text-primary mb-2">Ablauf:</h4>
                            <div className="space-y-2">
                              {service.process.map((step, stepIndex) => (
                                <div key={stepIndex} className="flex items-center text-xs">
                                  <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center mr-2 text-xs">
                                    {stepIndex + 1}
                                  </span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {service.id === 'landscaping' ? (
                        <Link href="/services/gartenplanung" onClick={(e) => e.stopPropagation()}>
                          <Button 
                            variant="outline" 
                            className="w-full mt-4"
                            data-testid={`button-request-${service.id}`}
                            aria-label={`Mehr über ${service.title} - Zur Gartenplanung`}
                          >
                            Mehr zur Gartenplanung
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      ) : (
                        <Button 
                          variant="outline" 
                          className="w-full mt-4"
                          data-testid={`button-request-${service.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log(`Request ${service.title} clicked`);
                          }}
                          aria-label={`${service.title} - Anfrage stellen`}
                        >
                          Anfrage stellen
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-card" data-testid="section-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-process-title">
              So funktioniert's
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-process-subtitle">
              Unser bewährter 4-Schritte-Prozess für Ihren Erfolg
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <Card key={step.step} className="text-center hover-elevate" data-testid={`card-process-${index}`}>
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {step.step}
                  </div>
                  <CardTitle data-testid={`text-process-title-${index}`}>{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background" data-testid="section-testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
              Was unsere Kunden sagen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-testimonials-subtitle">
              Zufriedene Kunden sind unser bester Beweis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold" data-testid={`text-customer-name-${index}`}>
                      {testimonial.name}
                    </h4>
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {testimonial.service}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-sm font-medium text-primary">{testimonial.project}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground" data-testid="section-cta">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-cta-title">
            Bereit für Ihren Traumgarten?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Kontaktieren Sie uns noch heute für eine kostenlose Erstberatung. 
            Unsere Experten freuen sich darauf, Ihre Gartenwünsche zu verwirklichen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-call-now"
              >
                <Phone className="w-5 h-5 mr-2" />
                Jetzt anrufen
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              data-testid="button-contact-form"
              onClick={() => console.log('Contact form clicked')}
            >
              <Mail className="w-5 h-5 mr-2" />
              Kontaktformular
            </Button>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <p className="text-primary-foreground/80 mb-4">Oder besuchen Sie uns direkt:</p>
            <div className="text-sm space-y-1">
              <p>Vor dem Bardowicker Tore 6a, 21339 Lüneburg</p>
              <p>Mo-Fr: 8:00-18:00 | Sa: 8:00-16:00 | So: 10:00-14:00</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}