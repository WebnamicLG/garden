import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Calendar, 
  Phone, 
  Mail,
  MapPin,
  Lightbulb,
  Clipboard,
  Home,
  Sprout,
  Shield,
  Clock,
  Award,
  Heart,
  Camera,
  FileText,
  Target,
  Palette,
  Calculator,
  MessageCircle
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

import consultingImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";
import treeNurseryImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import flowerDisplayImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

const consultingServices = [
  {
    id: "garden-planning",
    title: "Individuelle Gartenplanung",
    description: "Maßgeschneiderte Gartenpläne von der ersten Idee bis zur detaillierten 3D-Visualisierung.",
    icon: Palette,
    image: consultingImage,
    features: ["3D-Visualisierung", "Pflanzpläne", "Materialauswahl", "Kostenplanung", "Phasenplanung", "Nachbetreuung"],
    duration: "2-4 Wochen",
    price: "ab 350€"
  },
  {
    id: "site-analysis",
    title: "Standort- & Bodenanalyse",
    description: "Professionelle Analyse der Gartenbedingungen für optimale Pflanzenauswahl und Gestaltung.",
    icon: Target,
    image: treeNurseryImage,
    features: ["Bodenanalyse", "Lichtverhältnisse", "Mikroklima-Check", "Drainage-Bewertung", "pH-Wert-Test", "Empfehlungen"],
    duration: "1 Tag",
    price: "ab 180€"
  },
  {
    id: "renovation",
    title: "Garten-Renovierungskonzept",
    description: "Umgestaltung bestehender Gärten mit modernen Konzepten und nachhaltigen Lösungen.",
    icon: Home,
    image: flowerDisplayImage,
    features: ["Bestandsanalyse", "Erhaltungskonzept", "Modernisierung", "Kostenoptimierung", "Phasenweise Umsetzung", "Nachhaltigkeit"],
    duration: "1-3 Wochen",
    price: "ab 280€"
  }
];

const consultingTypes = [
  {
    type: "Vor-Ort-Beratung",
    icon: MapPin,
    description: "Persönliche Beratung direkt in Ihrem Garten",
    duration: "2-3 Stunden",
    price: "ab 120€",
    includes: [
      "Ausführliche Gartenbegehung",
      "Sofortberatung zu aktuellen Problemen",
      "Pflanzenempfehlungen vor Ort",
      "Schriftliche Zusammenfassung",
      "Foto-Dokumentation"
    ]
  },
  {
    type: "Online-Beratung",
    icon: MessageCircle,
    description: "Flexible Beratung per Video-Call mit Gartenplanung",
    duration: "1-2 Stunden",
    price: "ab 80€",
    includes: [
      "Video-Beratungsgespräch",
      "Analyse Ihrer Gartenfotos",
      "Digitale Planungsskizzen",
      "Pflanzenlisten per E-Mail",
      "Follow-up Gespräch inklusive"
    ]
  },
  {
    type: "Planungsberatung",
    icon: FileText,
    description: "Detaillierte Gartenpläne mit 3D-Visualisierung",
    duration: "2-4 Wochen",
    price: "ab 350€",
    includes: [
      "Maßstabsgetreue Gartenpläne",
      "3D-Visualisierungen",
      "Detaillierte Pflanzpläne",
      "Material- und Kostenlisten",
      "Umsetzungsbegleitung"
    ]
  },
  {
    type: "Problemlösung",
    icon: Shield,
    description: "Spezialisierte Hilfe bei Gartenproblemen",
    duration: "1-2 Stunden",
    price: "ab 90€",
    includes: [
      "Problemdiagnose vor Ort",
      "Ursachenanalyse",
      "Lösungskonzept",
      "Behandlungsplan",
      "Erfolgsgarantie"
    ]
  }
];

const consultingProcess = [
  {
    step: "1",
    title: "Erstgespräch & Wunschermittlung",
    description: "Kennenlernen und Erfassung Ihrer Gartenwünsche und -bedürfnisse",
    icon: MessageCircle,
    details: [
      "Ausführliches Beratungsgespräch",
      "Wunsch- und Bedarfsanalyse",
      "Budget- und Zeitrahmen klären",
      "Lebensstil und Nutzung besprechen",
      "Erste Ideensammlung"
    ]
  },
  {
    step: "2",
    title: "Analyse & Aufmaß",
    description: "Detaillierte Analyse der örtlichen Gegebenheiten und Vermessung",
    icon: Target,
    details: [
      "Präzise Gartenvermessung",
      "Boden- und Standortanalyse",
      "Bestandsaufnahme der Vegetation",
      "Licht- und Schattenverhältnisse",
      "Topografische Gegebenheiten"
    ]
  },
  {
    step: "3",
    title: "Konzeptentwicklung",
    description: "Erstellung eines individuellen Gartenkonzepts mit Visualisierung",
    icon: Lightbulb,
    details: [
      "Gestaltungskonzept entwickeln",
      "3D-Visualisierung erstellen",
      "Pflanzplan ausarbeiten",
      "Material- und Farbkonzept",
      "Alternative Lösungen aufzeigen"
    ]
  },
  {
    step: "4",
    title: "Präsentation & Planung",
    description: "Vorstellung des Konzepts und detaillierte Umsetzungsplanung",
    icon: FileText,
    details: [
      "Konzeptpräsentation beim Kunden",
      "Detaillierte Kostenkalkulation",
      "Zeitplanung für die Umsetzung",
      "Anpassungen nach Kundenwunsch",
      "Finale Planunterlagen"
    ]
  },
  {
    step: "5",
    title: "Umsetzungsbegleitung",
    description: "Begleitung und Beratung während der Gartenrealisierung",
    icon: Users,
    details: [
      "Bauherrenvertretung möglich",
      "Qualitätskontrolle vor Ort",
      "Koordination der Gewerke",
      "Abnahme und Dokumentation",
      "Nachbetreuung und Pflege-Tipps"
    ]
  }
];

const expertiseAreas = [
  {
    title: "Moderne Gartengestaltung",
    description: "Zeitgemäße Gärten mit klaren Linien und nachhaltigen Materialien",
    icon: Palette,
    specialties: ["Minimalistisches Design", "Nachhaltige Materialien", "Pflegeleichte Bepflanzung", "Smart-Garden-Technik"]
  },
  {
    title: "Naturnahe Gärten",
    description: "Ökologische Gartenkonzepte für Mensch, Tier und Umwelt",
    icon: Sprout,
    specialties: ["Heimische Pflanzen", "Insektenfreundlich", "Regenwassermanagement", "Permakultur-Prinzipien"]
  },
  {
    title: "Kleine Gärten & Balkone",
    description: "Maximale Wirkung auf minimaler Fläche durch clevere Gestaltung",
    icon: Home,
    specialties: ["Vertikale Gärten", "Platzsparende Lösungen", "Multifunktionale Bereiche", "Optische Vergrößerung"]
  },
  {
    title: "Problemlösungen",
    description: "Spezielle Lösungen für schwierige Standorte und Gartensituationen",
    icon: Shield,
    specialties: ["Hanggärten", "Schattenbereiche", "Schwierige Böden", "Wassermanagement"]
  }
];

const consultingPackages = [
  {
    name: "Schnellberatung",
    price: "120€",
    duration: "2 Stunden vor Ort",
    description: "Kompakte Beratung für konkrete Fragen",
    features: [
      "Gartenbegehung mit Experte",
      "Sofortlösungen für Probleme",
      "Mündliche Empfehlungen",
      "Kurze schriftliche Zusammenfassung",
      "Pflanzenliste"
    ],
    popular: false,
    bestFor: "Kleine Probleme, erste Orientierung"
  },
  {
    name: "Komplettberatung",
    price: "450€",
    duration: "Mehrstufiger Prozess",
    description: "Umfassende Gartenplanung mit Visualisierung",
    features: [
      "Ausführliche Bestandsanalyse",
      "3D-Gartenvisualisierung",
      "Detaillierte Pflanzpläne", 
      "Material- und Kostenlisten",
      "Umsetzungsbegleitung",
      "3 Monate Nachbetreuung"
    ],
    popular: true,
    bestFor: "Gartenneumgestaltung, große Projekte"
  },
  {
    name: "Renovierungsberatung",
    price: "280€",
    duration: "1-2 Wochen Planung",
    description: "Modernisierung bestehender Gärten",
    features: [
      "Bestandsaufnahme und -bewertung",
      "Erhaltungskonzept entwickeln",
      "Modernisierungsvorschläge",
      "Phasenweise Umsetzungsplanung",
      "Kostenoptimierung",
      "Nachhaltigkeitsberatung"
    ],
    popular: false,
    bestFor: "Bestehende Gärten aufwerten"
  }
];

const clientTestimonials = [
  {
    name: "Familie Müller",
    project: "Komplettberatung Gartenneugestaltung",
    rating: 5,
    text: "Die Beratung war so detailliert und hilfreich! Unser Garten ist genau so geworden, wie wir ihn uns erträumt haben.",
    location: "Lüneburg",
    year: "2024"
  },
  {
    name: "Herr Dr. Hoffmann",
    project: "Problemlösung Schattengarten",
    rating: 5,
    text: "Endlich blüht etwas in unserem schattigen Garten! Die Expertenberatung hat das scheinbar Unmögliche möglich gemacht.",
    location: "Adendorf",
    year: "2024"
  },
  {
    name: "Frau Schneider",
    project: "Balkongestaltung Beratung",
    rating: 5,
    text: "Aus meinem kleinen Balkon wurde eine grüne Oase. Die Beratung war jeden Euro wert!",
    location: "Bardowick",
    year: "2023"
  }
];

const qualityFeatures = [
  {
    icon: Award,
    title: "Zertifizierte Gartenplaner",
    description: "Ausgebildete Landschaftsarchitekten und Gartendesigner mit jahrelanger Erfahrung"
  },
  {
    icon: Lightbulb,
    title: "Innovative Lösungen",
    description: "Kreative und nachhaltige Gartenkonzepte mit modernster 3D-Visualisierung"
  },
  {
    icon: Clock,
    title: "Termingarantie",
    description: "Pünktliche Beratungstermine und Einhaltung aller vereinbarten Fristen"
  },
  {
    icon: Heart,
    title: "Persönliche Betreuung",
    description: "Individuelle Beratung mit Fokus auf Ihre Bedürfnisse und Wünsche"
  }
];

export default function BeratungPage() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(1);
  const [selectedConsultingType, setSelectedConsultingType] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Beratung | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professionelle Gartenberatung von der Gärtnerei Fritz - Individuelle Planung, 3D-Visualisierung und Expertenberatung für Ihren Traumgarten.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20" data-testid="section-beratung-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={consultingImage} 
            alt="Professionelle Gartenberatung"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto text-primary-foreground">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-beratung-title">
              Professionelle Gartenberatung
            </h1>
            <p className="text-xl mb-8" data-testid="text-beratung-subtitle">
              Von der ersten Idee bis zum fertigen Gartenparadies. Unsere Experten entwickeln 
              mit Ihnen gemeinsam maßgeschneiderte Lösungen für Ihren Traumgarten.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Award className="w-4 h-4 mr-2" />
                Zertifizierte Planer
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Camera className="w-4 h-4 mr-2" />
                3D-Visualisierung
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Heart className="w-4 h-4 mr-2" />
                Individuelle Betreuung
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Services */}
      <section className="py-16 bg-background" data-testid="section-consulting-services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-services-title">
              Unsere Beratungsleistungen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-services-subtitle">
              Professionelle Gartenberatung für jeden Bedarf
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {consultingServices.map((service, index) => {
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

      {/* Consulting Types */}
      <section className="py-16 bg-card" data-testid="section-consulting-types">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-types-title">
              Beratungsformen für jeden Bedarf
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-types-subtitle">
              Wählen Sie die passende Beratungsform für Ihr Projekt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {consultingTypes.map((type, index) => {
              const IconComponent = type.icon;
              const isSelected = selectedConsultingType === index;
              
              return (
                <Card 
                  key={index} 
                  className={`hover-elevate cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-primary' : ''
                  }`}
                  data-testid={`card-type-${index}`}
                  onClick={() => setSelectedConsultingType(isSelected ? null : index)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl" data-testid={`type-title-${index}`}>
                          {type.type}
                        </CardTitle>
                        <p className="text-muted-foreground text-sm">{type.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{type.price}</div>
                        <div className="text-sm text-muted-foreground">{type.duration}</div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  {isSelected && (
                    <CardContent className="pt-0 border-t">
                      <h4 className="font-semibold text-primary mb-3 mt-4">Leistungen:</h4>
                      <div className="space-y-2">
                        {type.includes.map((include, includeIndex) => (
                          <div key={includeIndex} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                            <span>{include}</span>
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
      </section>

      {/* Expertise Areas */}
      <section className="py-16 bg-background" data-testid="section-expertise">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-expertise-title">
              Unsere Fachbereiche
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-expertise-subtitle">
              Spezialisierte Expertise für jede Gartensituation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertiseAreas.map((area, index) => {
              const IconComponent = area.icon;
              
              return (
                <Card key={index} className="hover-elevate" data-testid={`card-expertise-${index}`}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg" data-testid={`expertise-title-${index}`}>
                          {area.title}
                        </CardTitle>
                        <p className="text-muted-foreground text-sm">{area.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm text-primary">Schwerpunkte:</h4>
                      <div className="flex flex-wrap gap-2">
                        {area.specialties.map((specialty, specialtyIndex) => (
                          <Badge key={specialtyIndex} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consulting Packages */}
      <section className="py-16 bg-card" data-testid="section-packages">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-packages-title">
              Beratungspakete
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-packages-subtitle">
              Passende Lösungen für jedes Budget und jeden Anspruch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultingPackages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`hover-elevate cursor-pointer transition-all ${
                  pkg.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''
                } ${selectedPackage === index ? 'ring-2 ring-secondary' : ''}`}
                data-testid={`card-package-${index}`}
                onClick={() => setSelectedPackage(selectedPackage === index ? null : index)}
              >
                <CardHeader className="text-center">
                  {pkg.popular && (
                    <Badge variant="default" className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      Beliebteste Wahl
                    </Badge>
                  )}
                  <CardTitle className="text-2xl" data-testid={`package-name-${index}`}>
                    {pkg.name}
                  </CardTitle>
                  <div className="text-3xl font-bold text-primary" data-testid={`package-price-${index}`}>
                    {pkg.price}
                  </div>
                  <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                  <p className="text-muted-foreground" data-testid={`package-desc-${index}`}>
                    {pkg.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-4">
                    {pkg.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-3" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t">
                    <p className="text-xs text-primary font-medium">Ideal für: {pkg.bestFor}</p>
                  </div>
                  <Button 
                    variant={pkg.popular ? "default" : "outline"} 
                    className="w-full mt-6"
                    data-testid={`button-package-${index}`}
                    aria-label={`${pkg.name} Beratungspaket buchen - ${pkg.price}`}
                  >
                    Paket buchen
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Process */}
      <section className="py-16 bg-background" data-testid="section-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-process-title">
              Unser Beratungsprozess
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-process-subtitle">
              Von der ersten Idee bis zur Umsetzung - professionell begleitet
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {consultingProcess.map((step, index) => {
                const IconComponent = step.icon;
                
                return (
                  <Card key={index} className="hover-elevate" data-testid={`card-process-${index}`}>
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
                    <CardContent className="pl-20">
                      <div className="space-y-2">
                        {step.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Features */}
      <section className="py-16 bg-card" data-testid="section-quality">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-quality-title">
              Warum Fritz Gartenberatung?
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-quality-subtitle">
              Vertrauen Sie auf unsere Expertise und Erfahrung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-quality-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg" data-testid={`quality-title-${index}`}>
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm" data-testid={`quality-desc-${index}`}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background" data-testid="section-testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
              Das sagen unsere Kunden
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-testimonials-subtitle">
              Erfolgreiche Beratungsprojekte und zufriedene Gartenbesitzer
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
            Bereit für Ihren Traumgarten?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Lassen Sie uns gemeinsam Ihre Gartenträume verwirklichen. 
            Vereinbaren Sie noch heute Ihren persönlichen Beratungstermin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-call-beratung"
              >
                <Phone className="w-5 h-5 mr-2" />
                Beratungstermin vereinbaren
              </Button>
            </a>
            <Link href="/kontakt">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary-foreground text-primary-foreground"
                data-testid="button-contact-beratung"
              >
                <Mail className="w-5 h-5 mr-2" />
                Unverbindlich anfragen
              </Button>
            </Link>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Kostenlose Erstberatung</h4>
                <p className="text-primary-foreground/80">
                  Unverbindliches Gespräch<br />
                  ohne versteckte Kosten
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">3D-Visualisierung</h4>
                <p className="text-primary-foreground/80">
                  Sehen Sie Ihren Garten<br />
                  vor der Umsetzung
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Komplette Betreuung</h4>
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