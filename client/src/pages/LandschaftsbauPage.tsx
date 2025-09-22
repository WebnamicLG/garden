import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Hammer, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Calendar, 
  Phone, 
  Mail,
  Mountain,
  Waves,
  Home,
  Trees,
  Lightbulb,
  Shield,
  Clock,
  Award,
  Users,
  MapPin
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

import landscapingImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";
import treeNurseryImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import flowerDisplayImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

const landscapingServices = [
  {
    id: "hardscaping",
    title: "Terrassen & Wegbau",
    description: "Hochwertige Pflasterarbeiten, Natursteinterrassen und professioneller Wegebau für dauerhafte Schönheit.",
    icon: Mountain,
    image: landscapingImage,
    features: ["Natursteinarbeiten", "Pflasterungen", "Terrassenbau", "Wegegestaltung", "Treppenanlagen", "Mauerbau"],
    duration: "1-4 Wochen",
    price: "ab 120€/m²"
  },
  {
    id: "water-features",
    title: "Wasserspiele & Teiche",
    description: "Von kleinen Gartenteichen bis zu großen Wasserspielen - wir schaffen lebendige Wasserwelten.",
    icon: Waves,
    image: treeNurseryImage,
    features: ["Teichbau", "Wasserfälle", "Springbrunnen", "Bachläufe", "Teichfilter", "Beleuchtung"],
    duration: "2-6 Wochen",
    price: "ab 2.800€"
  },
  {
    id: "outdoor-living",
    title: "Outdoor-Küchen & Pergolen",
    description: "Erweitern Sie Ihren Wohnraum ins Freie mit maßgeschneiderten Outdoor-Living-Lösungen.",
    icon: Home,
    image: flowerDisplayImage,
    features: ["Outdoor-Küchen", "Pergolen", "Pavillons", "Grillplätze", "Sitzecken", "Markisen"],
    duration: "2-8 Wochen",
    price: "ab 4.500€"
  }
];

const constructionFeatures = [
  {
    icon: Mountain,
    title: "Erdarbeiten & Modellierung",
    description: "Professionelle Geländemodellierung und Erdarbeiten als Grundlage für Ihr Projekt"
  },
  {
    icon: Shield,
    title: "Drainage & Entwässerung",
    description: "Fachgerechte Entwässerungssysteme für langfristig trockene Fundamente"
  },
  {
    icon: Trees,
    title: "Bepflanzung & Integration",
    description: "Harmonische Verbindung von Hardscape und Softscape-Elementen"
  },
  {
    icon: Lightbulb,
    title: "Gartenbeleuchtung",
    description: "Stimmungsvolle LED-Beleuchtung für Sicherheit und Atmosphäre"
  },
  {
    icon: Waves,
    title: "Bewässerungssysteme",
    description: "Automatische Bewässerung für optimale Pflanzenpflege"
  },
  {
    icon: Award,
    title: "Qualitätsgarantie",
    description: "5 Jahre Garantie auf alle Konstruktions- und Materialleistungen"
  }
];

const constructionProcess = [
  {
    step: "1",
    title: "Planung & Vermessung",
    description: "Detaillierte Aufmaß, Bodenuntersuchung und technische Planung",
    icon: MapPin,
    details: [
      "Vermessung des Geländes",
      "Bodenanalyse und Tragfähigkeitsprüfung",
      "Technische Zeichnungen",
      "Baugenehmigung (falls erforderlich)",
      "Zeitplan und Kostenaufstellung"
    ]
  },
  {
    step: "2",
    title: "Vorbereitung & Erdarbeiten",
    description: "Professionelle Erdarbeiten und Vorbereitung der Baustelle",
    icon: Mountain,
    details: [
      "Absteckung und Baustelleneinrichtung",
      "Aushub und Geländemodellierung",
      "Drainage und Leitungsverlegung",
      "Unterbau und Verdichtung",
      "Qualitätskontrolle der Fundamente"
    ]
  },
  {
    step: "3",
    title: "Konstruktion & Bau",
    description: "Fachgerechte Umsetzung aller Hardscape-Elemente",
    icon: Hammer,
    details: [
      "Mauer- und Fundamentarbeiten",
      "Pflaster- und Natursteinverlegung",
      "Installation von Wasserelementen",
      "Beleuchtung und Elektroinstallation",
      "Pergolen und Holzkonstruktionen"
    ]
  },
  {
    step: "4",
    title: "Fertigstellung & Übergabe",
    description: "Finale Arbeiten, Bepflanzung und Projektübergabe",
    icon: Trees,
    details: [
      "Oberflächenbehandlung und Reinigung",
      "Integration der Bepflanzung",
      "Inbetriebnahme aller Systeme",
      "Einweisung in die Bedienung",
      "Dokumentation und Garantieleistungen"
    ]
  }
];

const projectShowcase = [
  {
    title: "Moderne Stadtvilla",
    description: "Komplette Gartengestaltung mit Natursteinpoolbereich",
    features: ["Infinity Pool", "Natursteinmauern", "LED-Beleuchtung"],
    size: "450m²",
    duration: "8 Wochen",
    image: landscapingImage
  },
  {
    title: "Mediterrane Terrassenanlage",
    description: "Mehrstufige Terrassenlandschaft mit Wasserspiel",
    features: ["Travertinterrassen", "Wasserkaskade", "Olivenbäume"],
    size: "280m²",
    duration: "6 Wochen",
    image: treeNurseryImage
  },
  {
    title: "Japanischer Garten",
    description: "Traditioneller Steingarten mit Teichanlage",
    features: ["Koi-Teich", "Steinlaternen", "Bambushain"],
    size: "320m²",
    duration: "10 Wochen",
    image: flowerDisplayImage
  }
];

const clientTestimonials = [
  {
    name: "Familie Bergmann",
    project: "Poollandschaft mit Terrasse",
    rating: 5,
    text: "Die Umsetzung war perfekt! Von der ersten Planung bis zur Fertigstellung - alles termingerecht und in höchster Qualität.",
    location: "Lüneburg",
    year: "2024"
  },
  {
    name: "Herr Dr. Neumann",
    project: "Teichanlage mit Natursteinmauern",
    rating: 5,
    text: "Beeindruckende handwerkliche Qualität. Der Teich ist zum Herzstück unseres Gartens geworden.",
    location: "Adendorf",
    year: "2023"
  },
  {
    name: "Familie Koch",
    project: "Outdoor-Küche und Pergola",
    rating: 5,
    text: "Unser neuer Outdoor-Bereich hat unsere Erwartungen übertroffen. Wir verbringen jetzt viel mehr Zeit im Garten!",
    location: "Bardowick",
    year: "2024"
  }
];

const qualityStandards = [
  {
    icon: Award,
    title: "Meisterbetrieb",
    description: "Zertifizierter Landschaftsbau-Meisterbetrieb mit 30+ Jahren Erfahrung"
  },
  {
    icon: Shield,
    title: "5 Jahre Garantie",
    description: "Umfassende Garantie auf alle Konstruktions- und Materialleistungen"
  },
  {
    icon: Clock,
    title: "Termingarantie",
    description: "Pünktliche Fertigstellung oder Entschädigung"
  },
  {
    icon: CheckCircle,
    title: "Qualitätsmaterialien",
    description: "Ausschließlich hochwertige, frostbeständige Materialien"
  }
];

export default function LandschaftsbauPage() {
  const [selectedProcess, setSelectedProcess] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Landschaftsbau | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professioneller Landschaftsbau von der Gärtnerei Fritz - Terrassen, Wasserspiele, Outdoor-Küchen und mehr. Meisterbetrieb mit 5 Jahren Garantie.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20" data-testid="section-landschaftsbau-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={landscapingImage} 
            alt="Professioneller Landschaftsbau"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto text-primary-foreground">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-landschaftsbau-title">
              Professioneller Landschaftsbau
            </h1>
            <p className="text-xl mb-8" data-testid="text-landschaftsbau-subtitle">
              Verwandeln Sie Ihren Garten in ein Meisterwerk aus Stein, Wasser und Pflanzen.
              Unser Meisterbetrieb schafft dauerhafte Werte mit höchster handwerklicher Qualität.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Award className="w-4 h-4 mr-2" />
                Meisterbetrieb
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Shield className="w-4 h-4 mr-2" />
                5 Jahre Garantie
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Clock className="w-4 h-4 mr-2" />
                30+ Jahre Erfahrung
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Landscaping Services */}
      <section className="py-16 bg-background" data-testid="section-landscaping-services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-services-title">
              Unsere Landschaftsbau-Leistungen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-services-subtitle">
              Von Hardscape bis Outdoor-Living - wir realisieren Ihre Träume
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {landscapingServices.map((service, index) => {
              const IconComponent = service.icon;
              
              return (
                <Card key={service.id} className="hover-elevate overflow-hidden" data-testid={`card-service-${index}`}>
                  <div className="relative h-48">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                      data-testid={`img-service-${index}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {service.price}
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <IconComponent className="w-8 h-8 mb-2" />
                      <h3 className="text-lg font-bold" data-testid={`title-${index}`}>
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-4" data-testid={`desc-${index}`}>
                      {service.description}
                    </p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>Dauer: {service.duration}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <h4 className="font-semibold text-sm text-primary">Leistungen:</h4>
                      <div className="space-y-1">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-xs">
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Link href="/kontakt">
                      <Button variant="outline" className="w-full" data-testid={`button-request-${index}`} aria-label={`${service.title} - Angebot anfragen`}>
                        Angebot anfragen
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-16 bg-card" data-testid="section-quality">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-quality-title">
              Unsere Qualitätsstandards
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-quality-subtitle">
              Warum Sie sich für Fritz Landschaftsbau entscheiden sollten
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityStandards.map((standard, index) => {
              const IconComponent = standard.icon;
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-quality-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg" data-testid={`quality-title-${index}`}>
                      {standard.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm" data-testid={`quality-desc-${index}`}>
                      {standard.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Construction Features */}
      <section className="py-16 bg-background" data-testid="section-features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-features-title">
              Unser Leistungsspektrum
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-features-subtitle">
              Umfassende Lösungen für Ihren Traumgarten
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {constructionFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg" data-testid={`feature-title-${index}`}>
                        {feature.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm" data-testid={`feature-desc-${index}`}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Construction Process */}
      <section className="py-16 bg-card" data-testid="section-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-process-title">
              So entsteht Ihr Landschaftsprojekt
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-process-subtitle">
              Professioneller Ablauf für perfekte Ergebnisse
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {constructionProcess.map((step, index) => {
                const IconComponent = step.icon;
                const isSelected = selectedProcess === index;
                
                return (
                  <Card 
                    key={index} 
                    className={`hover-elevate cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary' : ''}`}
                    data-testid={`card-process-${index}`}
                    onClick={() => setSelectedProcess(isSelected ? null : index)}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                          {step.step}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2" data-testid={`step-title-${index}`}>
                            {step.title}
                          </CardTitle>
                          <p className="text-muted-foreground" data-testid={`step-desc-${index}`}>
                            {step.description}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                    </CardHeader>
                    
                    {isSelected && (
                      <CardContent className="pt-0 border-t">
                        <h4 className="font-semibold text-primary mb-3 mt-4">Details:</h4>
                        <div className="space-y-2">
                          {step.details.map((detail, detailIndex) => (
                            <div key={detailIndex} className="flex items-center text-sm">
                              <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-16 bg-background" data-testid="section-showcase">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-showcase-title">
              Referenzprojekte
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-showcase-subtitle">
              Beispiele unserer handwerklichen Meisterschaft
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projectShowcase.map((project, index) => (
              <Card key={index} className="hover-elevate overflow-hidden" data-testid={`card-showcase-${index}`}>
                <div className="relative h-48">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-showcase-${index}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-bold mb-1" data-testid={`project-title-${index}`}>
                      {project.title}
                    </h3>
                    <p className="text-sm opacity-90">{project.size} • {project.duration}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground text-sm mb-4" data-testid={`project-desc-${index}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, featureIndex) => (
                      <Badge key={featureIndex} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card" data-testid="section-testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-testimonials-title">
              Was unsere Kunden sagen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-testimonials-subtitle">
              Erfahrungen mit unserem Landschaftsbau
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clientTestimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold" data-testid={`customer-name-${index}`}>
                      {testimonial.name}
                    </h4>
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">
                      {testimonial.project}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.year}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-sm font-medium text-primary">{testimonial.location}</p>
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
            Bereit für Ihr Landschaftsprojekt?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Lassen Sie uns gemeinsam Ihren Traum verwirklichen. 
            Vereinbaren Sie noch heute einen kostenlosen Beratungstermin mit unserem Meisterteam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-call-landscaping"
              >
                <Phone className="w-5 h-5 mr-2" />
                Kostenlose Beratung
              </Button>
            </a>
            <Link href="/kontakt">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary-foreground text-primary-foreground"
                data-testid="button-contact-landscaping"
              >
                <Mail className="w-5 h-5 mr-2" />
                Angebot anfragen
              </Button>
            </Link>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Meisterbetrieb</h4>
                <p className="text-primary-foreground/80">
                  Zertifizierte Qualität<br />
                  30+ Jahre Erfahrung
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">5 Jahre Garantie</h4>
                <p className="text-primary-foreground/80">
                  Auf alle Konstruktionen<br />
                  und Materialien
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Komplettservice</h4>
                <p className="text-primary-foreground/80">
                  Von der Planung bis zur<br />
                  finalen Umsetzung
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}