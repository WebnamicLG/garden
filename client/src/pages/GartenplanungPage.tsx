import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Scissors, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Calendar, 
  Phone, 
  Mail,
  Ruler,
  Palette,
  TreePine,
  Droplets,
  Sun,
  Lightbulb,
  Eye,
  FileCheck,
  Settings,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

import landscapingImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";
import treeNurseryImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import flowerDisplayImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

const planningServices = [
  {
    id: "consultation",
    title: "Kostenlose Erstberatung",
    description: "Wir kommen zu Ihnen nach Hause und besprechen Ihre Wünsche und Vorstellungen direkt vor Ort.",
    icon: Users,
    image: treeNurseryImage,
    features: ["Vor-Ort-Termin", "Bestandsaufnahme", "Wunschanalyse", "Kostenschätzung", "Zeitplanung"],
    duration: "1-2 Stunden",
    price: "Kostenlos"
  },
  {
    id: "design",
    title: "3D Gartenplanung",
    description: "Professionelle Planung mit modernster 3D-Software. Sehen Sie Ihren Traumgarten bereits vor der Umsetzung.",
    icon: Eye,
    image: landscapingImage,
    features: ["3D Visualisierung", "Pflanzenpläne", "Materiallisten", "Kostenaufstellung", "Zeitplan"],
    duration: "1-3 Wochen",
    price: "ab 850€"
  },
  {
    id: "implementation",
    title: "Professionelle Umsetzung",
    description: "Unser erfahrenes Team setzt Ihre Gartenpläne fachgerecht und termingerecht um.",
    icon: Settings,
    image: flowerDisplayImage,
    features: ["Fachgerechte Umsetzung", "Qualitätsmaterialien", "Termingarantie", "Nachbetreuung", "Garantie"],
    duration: "2-8 Wochen",
    price: "nach Aufwand"
  }
];

const planningFeatures = [
  {
    icon: Ruler,
    title: "Präzise Vermessung",
    description: "Exakte Aufmaß und Vermessung Ihres Gartens als Grundlage für die Planung"
  },
  {
    icon: Palette,
    title: "Designkonzept",
    description: "Individuelle Gestaltungskonzepte passend zu Ihrem Stil und Budget"
  },
  {
    icon: TreePine,
    title: "Pflanzplanung",
    description: "Auswahl standortgerechter Pflanzen für ganzjährige Schönheit"
  },
  {
    icon: Droplets,
    title: "Bewässerungsplanung",
    description: "Effiziente Bewässerungssysteme für optimale Pflanzenpflege"
  },
  {
    icon: Sun,
    title: "Licht & Schatten",
    description: "Berücksichtigung von Lichtverhältnissen und Schattenwurf"
  },
  {
    icon: Lightbulb,
    title: "Beleuchtungskonzept",
    description: "Stimmungsvolle Gartenbeleuchtung für Tag und Nacht"
  }
];

const planningProcess = [
  {
    step: "1",
    title: "Erstberatung & Analyse",
    description: "Kostenlose Beratung vor Ort, Bestandsaufnahme und Wunschanalyse",
    icon: Users,
    details: [
      "Vor-Ort-Termin nach Vereinbarung",
      "Aufnahme der Ist-Situation",
      "Analyse von Boden und Standort",
      "Gespräch über Wünsche und Budget",
      "Erste Ideenskizzen"
    ]
  },
  {
    step: "2",
    title: "Konzept & 3D-Planung",
    description: "Erstellung des Gestaltungskonzepts mit 3D-Visualisierung",
    icon: Eye,
    details: [
      "Vermessung und CAD-Aufnahme",
      "Entwurf verschiedener Varianten",
      "3D-Visualisierung des Gartens",
      "Pflanzpläne und Materiallisten",
      "Kostenaufstellung und Zeitplan"
    ]
  },
  {
    step: "3",
    title: "Planung verfeinern",
    description: "Abstimmung und Verfeinerung der Pläne nach Ihren Wünschen",
    icon: FileCheck,
    details: [
      "Präsentation der 3D-Pläne",
      "Besprechung und Anpassungen",
      "Finale Materialauswahl",
      "Detailplanung der Umsetzung",
      "Vertragsabschluss"
    ]
  },
  {
    step: "4",
    title: "Professionelle Umsetzung",
    description: "Umsetzung durch unser erfahrenes Fachteam",
    icon: Settings,
    details: [
      "Termingerechte Umsetzung",
      "Verwendung hochwertiger Materialien",
      "Regelmäßige Qualitätskontrollen",
      "Dokumentation des Fortschritts",
      "Abnahme mit dem Kunden"
    ]
  }
];

const testimonials = [
  {
    name: "Familie Müller",
    project: "Moderne Gartengestaltung",
    rating: 5,
    text: "Die 3D-Planung war fantastisch! Wir konnten unseren Garten bereits vor der Umsetzung 'begehen' und waren begeistert vom Ergebnis.",
    location: "Lüneburg",
    year: "2023"
  },
  {
    name: "Herr Dr. Weber",
    project: "Japanischer Garten",
    rating: 5,
    text: "Ein wahres Kunstwerk ist entstanden! Die Planung war bis ins Detail durchdacht und die Umsetzung perfekt.",
    location: "Adendorf",
    year: "2023"
  },
  {
    name: "Familie Schmidt",
    project: "Familiengarten mit Pool",
    rating: 5,
    text: "Von der ersten Idee bis zur Fertigstellung - alles war professionell organisiert. Unser Traumgarten ist Realität geworden!",
    location: "Bardowick",
    year: "2024"
  }
];

const portfolioProjects = [
  {
    title: "Moderner Stadtgarten",
    description: "Pflegeleichte Gestaltung mit natürlichen Materialien",
    size: "120m²",
    style: "Modern",
    image: landscapingImage
  },
  {
    title: "Naturnaher Familiengarten",
    description: "Spielbereich für Kinder mit heimischen Pflanzen",
    size: "350m²", 
    style: "Naturnah",
    image: treeNurseryImage
  },
  {
    title: "Mediterraner Terrassengarten",
    description: "Südländisches Flair mit Kräutern und Olivenbäumen",
    size: "80m²",
    style: "Mediterran",
    image: flowerDisplayImage
  }
];

export default function GartenplanungPage() {
  const [selectedProcess, setSelectedProcess] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Gartenplanung | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professionelle Gartenplanung mit 3D-Visualisierung von der Gärtnerei Fritz. Von der Idee bis zur Umsetzung - Ihr Traumgarten wird Wirklichkeit.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20" data-testid="section-gartenplanung-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={landscapingImage} 
            alt="Professionelle Gartenplanung"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto text-primary-foreground">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-gartenplanung-title">
              Professionelle Gartenplanung
            </h1>
            <p className="text-xl mb-8" data-testid="text-gartenplanung-subtitle">
              Von der ersten Idee bis zur traumhaften Realität - wir planen und gestalten Ihren perfekten Garten.
              Mit modernster 3D-Technik visualisieren wir Ihre Wünsche bereits vor der Umsetzung.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Eye className="w-4 h-4 mr-2" />
                3D-Visualisierung
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <CheckCircle className="w-4 h-4 mr-2" />
                Kostenlose Erstberatung
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Calendar className="w-4 h-4 mr-2" />
                Termingarantie
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Planning Services */}
      <section className="py-16 bg-background" data-testid="section-planning-services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-services-title">
              Unser Gartenplanungs-Service
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-services-subtitle">
              Von der Beratung bis zur Umsetzung - alles aus einer Hand
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {planningServices.map((service, index) => {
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
                      <Button variant="outline" className="w-full" data-testid={`button-request-${index}`} aria-label={`${service.title} - Beratung anfragen`}>
                        Beratung anfragen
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

      {/* Planning Features */}
      <section className="py-16 bg-card" data-testid="section-features">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-features-title">
              Was macht unsere Gartenplanung besonders?
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-features-subtitle">
              Durchdachte Planung für langfristige Freude an Ihrem Garten
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {planningFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-feature-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg" data-testid={`feature-title-${index}`}>
                      {feature.title}
                    </CardTitle>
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

      {/* Planning Process */}
      <section className="py-16 bg-background" data-testid="section-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-process-title">
              So entsteht Ihr Traumgarten
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-process-subtitle">
              Unser bewährter 4-Schritte-Prozess für perfekte Ergebnisse
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {planningProcess.map((step, index) => {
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

      {/* Portfolio */}
      <section className="py-16 bg-card" data-testid="section-portfolio">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-portfolio-title">
              Referenzprojekte
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-portfolio-subtitle">
              Ein Einblick in unsere realisierten Gartenprojekte
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioProjects.map((project, index) => (
              <Card key={index} className="hover-elevate overflow-hidden" data-testid={`card-portfolio-${index}`}>
                <div className="relative h-48">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-portfolio-${index}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-bold mb-1" data-testid={`project-title-${index}`}>
                      {project.title}
                    </h3>
                    <p className="text-sm opacity-90">{project.size} • {project.style}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground text-sm" data-testid={`project-desc-${index}`}>
                    {project.description}
                  </p>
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
              Erfahrungen mit unserer Gartenplanung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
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
            Bereit für Ihren Traumgarten?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Vereinbaren Sie noch heute einen kostenlosen Beratungstermin. 
            Unsere Experten freuen sich darauf, Ihre Gartenwünsche zu verwirklichen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-call-planning"
              >
                <Phone className="w-5 h-5 mr-2" />
                Kostenlose Beratung
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground text-primary-foreground"
              data-testid="button-contact-planning"
              onClick={() => console.log('Contact planning clicked')}
            >
              <Mail className="w-5 h-5 mr-2" />
              Nachricht senden
            </Button>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Kostenlose Erstberatung</h4>
                <p className="text-primary-foreground/80">
                  Wir kommen zu Ihnen nach Hause<br />
                  Unverbindlich und kostenfrei
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">3D-Visualisierung</h4>
                <p className="text-primary-foreground/80">
                  Sehen Sie Ihren Garten<br />
                  bereits vor der Umsetzung
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Komplettservice</h4>
                <p className="text-primary-foreground/80">
                  Von der Planung bis zur<br />
                  kompletten Umsetzung
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}