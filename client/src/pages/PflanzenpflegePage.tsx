import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Droplets, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Calendar, 
  Phone, 
  Mail,
  Scissors,
  Bug,
  Leaf,
  Sprout,
  Shield,
  Clock,
  Award,
  Users,
  Heart,
  Sun,
  CloudRain,
  Snowflake,
  TreePine
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { OptimizedImage } from "@/components/OptimizedImage";

import plantCareImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";
import treeNurseryImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import flowerDisplayImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

const plantCareServices = [
  {
    id: "watering",
    title: "Bewässerung & Nährstoffversorgung",
    description: "Professionelle Bewässerungslösungen und optimale Nährstoffversorgung für gesunde Pflanzen.",
    icon: Droplets,
    image: plantCareImage,
    features: ["Bewässerungsanlagen", "Düngeberatung", "Bodenanalyse", "pH-Wert-Optimierung", "Mulching", "Drainage"],
    duration: "Kontinuierlich",
    price: "ab 45€/Monat"
  },
  {
    id: "pruning",
    title: "Fachgerechter Pflanzenschnitt",
    description: "Professioneller Rückschnitt für optimales Wachstum, Blütenbildung und Gesundheit Ihrer Pflanzen.",
    icon: Scissors,
    image: treeNurseryImage,
    features: ["Formschnitt", "Verjüngungsschnitt", "Auslichtung", "Totholzentfernung", "Hecken schneiden", "Obstbaumschnitt"],
    duration: "Saisonal",
    price: "ab 35€/Stunde"
  },
  {
    id: "health",
    title: "Pflanzengesundheit & Schädlingsbekämpfung",
    description: "Diagnose und Behandlung von Pflanzenkrankheiten sowie nachhaltige Schädlingsbekämpfung.",
    icon: Shield,
    image: flowerDisplayImage,
    features: ["Krankheitsdiagnose", "Bio-Schädlingsbekämpfung", "Präventionsmaßnahmen", "Quarantäne-Beratung", "Pflanzenstärkung", "Monitoring"],
    duration: "Nach Bedarf",
    price: "ab 60€/Behandlung"
  }
];

const seasonalCare = [
  {
    season: "Frühling",
    icon: Sprout,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
    tasks: [
      "Frühjahrsschnitt und Auslichtung",
      "Erste Düngung und Bodenverbesserung", 
      "Neupflanzungen und Umtopfen",
      "Schädlingskontrolle und Prävention",
      "Bewässerungssystem aktivieren"
    ]
  },
  {
    season: "Sommer",
    icon: Sun,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50 dark:bg-yellow-950",
    tasks: [
      "Intensive Bewässerung und Mulching",
      "Regelmäßige Schädlingskontrolle",
      "Sommerblüher-Pflege und Nachdüngung",
      "Rasenpflege und Vertikutierung",
      "Schattenmanagement bei Hitze"
    ]
  },
  {
    season: "Herbst",
    icon: Leaf,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950",
    tasks: [
      "Herbstdüngung für Winterfestigkeit",
      "Laub entfernen und kompostieren",
      "Rückschnitt winterharter Stauden",
      "Kübelpflanzen einwintern",
      "Frostschutzmaßnahmen vorbereiten"
    ]
  },
  {
    season: "Winter",
    icon: Snowflake,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
    tasks: [
      "Frostschutz für empfindliche Pflanzen",
      "Schnee von Ästen entfernen",
      "Zimmerpflanzenpflege intensivieren",
      "Planung für das nächste Gartenjahr",
      "Geräte warten und einlagern"
    ]
  }
];

const healthDiagnostics = [
  {
    problem: "Gelbe Blätter",
    causes: ["Überwässerung", "Nährstoffmangel", "Staunässe", "Lichtmangel"],
    solutions: ["Bewässerung reduzieren", "Drainage verbessern", "Standort wechseln", "Düngung anpassen"],
    icon: Leaf
  },
  {
    problem: "Schädlingsbefall",
    causes: ["Blattläuse", "Spinnmilben", "Thripse", "Schildläuse"],
    solutions: ["Nützlinge einsetzen", "Bio-Spritzung", "Quarantäne", "Umgebung optimieren"],
    icon: Bug
  },
  {
    problem: "Wachstumsstörungen",
    causes: ["Wurzelschäden", "Verdichteter Boden", "Falscher pH-Wert", "Platzmangel"],
    solutions: ["Umtopfen", "Boden lockern", "pH korrigieren", "Standort verbessern"],
    icon: Sprout
  },
  {
    problem: "Pilzerkrankungen",
    causes: ["Zu hohe Feuchtigkeit", "Schlechte Belüftung", "Verletzungen", "Stress"],
    solutions: ["Fungizid-Behandlung", "Luftzirkulation verbessern", "Befallene Teile entfernen", "Standort optimieren"],
    icon: Shield
  }
];

const careProcess = [
  {
    step: "1",
    title: "Analyse & Diagnose",
    description: "Umfassende Bewertung des Pflanzenzustands und der Umgebungsbedingungen",
    icon: Users,
    details: [
      "Vor-Ort-Inspektion aller Pflanzen",
      "Bodenanalyse und pH-Wert-Messung",
      "Lichtbedingungen evaluieren",
      "Schädlings- und Krankheitscheck",
      "Bewässerungssystem überprüfen"
    ]
  },
  {
    step: "2",
    title: "Maßgeschneiderter Pflegeplan",
    description: "Individueller Pflege- und Behandlungsplan für optimale Pflanzengesundheit",
    icon: Calendar,
    details: [
      "Jahres-Pflegekalender erstellen",
      "Dünge- und Bewässerungsplan",
      "Schnitttermine festlegen",
      "Schädlingsprävention planen",
      "Kostentransparenz sicherstellen"
    ]
  },
  {
    step: "3",
    title: "Professionelle Umsetzung",
    description: "Fachgerechte Durchführung aller Pflegemaßnahmen durch erfahrene Gärtner",
    icon: Scissors,
    details: [
      "Termingerechte Pflege nach Plan",
      "Verwendung hochwertiger Materialien",
      "Dokumentation aller Maßnahmen",
      "Flexible Anpassung bei Bedarf",
      "Regelmäßige Qualitätskontrolle"
    ]
  },
  {
    step: "4",
    title: "Monitoring & Betreuung",
    description: "Kontinuierliche Überwachung und Anpassung der Pflegemaßnahmen",
    icon: Heart,
    details: [
      "Regelmäßige Erfolgskontrolle",
      "Anpassung bei Wetterextremen",
      "Schnelle Hilfe bei Problemen",
      "Saisonale Pflegeanpassung",
      "Langfristige Pflanzenbegleitung"
    ]
  }
];

const carePackages = [
  {
    name: "Basis-Pflege",
    price: "ab 45€/Monat",
    description: "Grundversorgung für gesunde Pflanzen",
    features: [
      "Monatliche Inspektion",
      "Bewässerungskontrolle",
      "Grunddüngung",
      "Schnelle Problembehandlung",
      "Telefonische Beratung"
    ],
    popular: false
  },
  {
    name: "Premium-Pflege",
    price: "ab 85€/Monat",
    description: "Umfassende Betreuung für Pflanzenliebhaber",
    features: [
      "Wöchentliche Besuche",
      "Professionelle Düngung",
      "Schädlingsprävention",
      "Formschnitt inklusive",
      "24/7 Notfall-Hotline",
      "Saisonale Spezialbehandlungen"
    ],
    popular: true
  },
  {
    name: "Exklusiv-Betreuung",
    price: "ab 150€/Monat",
    description: "Komplettservice für anspruchsvolle Gärten",
    features: [
      "Individuelle Betreuung",
      "Wöchentliche Profi-Pflege",
      "Automatische Bewässerung",
      "Pflanzenaustausch bei Bedarf",
      "Gärtner vor Ort",
      "Ganzjährige Gartenbetreuung",
      "Exklusive Pflanzenauswahl"
    ],
    popular: false
  }
];

const clientTestimonials = [
  {
    name: "Familie Schmidt",
    service: "Premium-Pflege Paket",
    rating: 5,
    text: "Seit einem Jahr betreut das Fritz-Team unseren Garten. Noch nie sahen unsere Pflanzen so gesund und prächtig aus!",
    location: "Lüneburg",
    year: "2024"
  },
  {
    name: "Herr Weber",
    service: "Schädlingsbekämpfung",
    rating: 5,
    text: "Schnelle und effektive Hilfe bei unserem Buchsbaumzünsler-Problem. Kompetent und umweltschonend gelöst.",
    location: "Adendorf",
    year: "2024"
  },
  {
    name: "Frau Dr. Klein",
    service: "Exklusiv-Betreuung",
    rating: 5,
    text: "Der individuelle Service ist fantastisch. Unser Garten ist zur wahren Oase geworden.",
    location: "Bardowick",
    year: "2023"
  }
];

const qualityFeatures = [
  {
    icon: Award,
    title: "Zertifizierte Gärtner",
    description: "Ausgebildete Fachkräfte mit jahrelanger Erfahrung in der Pflanzenpflege"
  },
  {
    icon: Shield,
    title: "Bio-zertifizierte Produkte",
    description: "Umweltschonende Dünger und natürliche Schädlingsbekämpfung"
  },
  {
    icon: Clock,
    title: "Pünktlicher Service",
    description: "Verlässliche Termine und schnelle Reaktion bei Pflanzenproblemen"
  },
  {
    icon: Heart,
    title: "Pflanzenschutz-Garantie",
    description: "Ersatz bei Pflanzenverlust durch unsere Pflegefehler"
  }
];

export default function PflanzenpflegePage() {
  const [selectedSeason, setSelectedSeason] = useState<number | null>(0);
  const [selectedPackage, setSelectedPackage] = useState<number | null>(1);

  useEffect(() => {
    document.title = "Pflanzenpflege | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professionelle Pflanzenpflege von der Gärtnerei Fritz - Bewässerung, Schnitt, Gesundheitscheck und ganzjährige Betreuung für prächtige Pflanzen.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20" data-testid="section-pflanzenpflege-hero">
        <div className="absolute inset-0 z-0">
          <OptimizedImage 
            src={plantCareImage} 
            alt="Professionelle Pflanzenpflege"
            width={1200}
            height={600}
            priority={true}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto text-primary-foreground">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-pflanzenpflege-title">
              Professionelle Pflanzenpflege
            </h1>
            <p className="text-xl mb-8" data-testid="text-pflanzenpflege-subtitle">
              Ihre Pflanzen verdienen die beste Pflege. Unser Expertenteam sorgt ganzjährig 
              für gesunde, prächtige Pflanzen mit nachhaltigen und umweltschonenden Methoden.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Award className="w-4 h-4 mr-2" />
                Zertifizierte Gärtner
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Shield className="w-4 h-4 mr-2" />
                Bio-zertifiziert
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Heart className="w-4 h-4 mr-2" />
                Pflanzenschutz-Garantie
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Plant Care Services */}
      <section className="py-16 bg-background" data-testid="section-care-services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-services-title">
              Unsere Pflanzenpflege-Services
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-services-subtitle">
              Umfassende Betreuung für alle Ihre grünen Lieblinge
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plantCareServices.map((service, index) => {
              const IconComponent = service.icon;
              
              return (
                <Card key={service.id} className="hover-elevate overflow-hidden" data-testid={`card-service-${index}`}>
                  <div className="relative h-48">
                    <OptimizedImage 
                      src={service.image} 
                      alt={service.title}
                      width={400}
                      height={200}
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
                        <span>Intervall: {service.duration}</span>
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
                      <Button variant="outline" className="w-full" data-testid={`button-request-${index}`} aria-label={`${service.title} - Service anfragen`}>
                        Service anfragen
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

      {/* Care Packages */}
      <section className="py-16 bg-card" data-testid="section-packages">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-packages-title">
              Pflege-Pakete für jeden Bedarf
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-packages-subtitle">
              Von Grundversorgung bis Rundum-Betreuung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {carePackages.map((pkg, index) => (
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
                  <p className="text-muted-foreground" data-testid={`package-desc-${index}`}>
                    {pkg.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pkg.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-3" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant={pkg.popular ? "default" : "outline"} 
                    className="w-full mt-6"
                    data-testid={`button-package-${index}`}
                    aria-label={`${pkg.name} Pflegepaket wählen - ${pkg.price}`}
                  >
                    Paket wählen
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Care */}
      <section className="py-16 bg-background" data-testid="section-seasonal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-seasonal-title">
              Saisonale Pflanzenpflege
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-seasonal-subtitle">
              Jede Jahreszeit bringt besondere Pflegeanforderungen mit sich
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonalCare.map((season, index) => {
              const IconComponent = season.icon;
              
              return (
                <Card 
                  key={index} 
                  className={`hover-elevate ${season.bgColor}`}
                  data-testid={`card-season-${index}`}
                >
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${season.bgColor}`}>
                      <IconComponent className={`w-8 h-8 ${season.color}`} />
                    </div>
                    <CardTitle className="text-xl" data-testid={`season-title-${index}`}>
                      {season.season}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      {season.tasks.map((task, taskIndex) => (
                        <div key={taskIndex} className="flex items-start text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5" />
                          <span>{task}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Health Diagnostics */}
      <section className="py-16 bg-card" data-testid="section-diagnostics">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-diagnostics-title">
              Pflanzengesundheit - Probleme erkennen & lösen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-diagnostics-subtitle">
              Häufige Probleme und professionelle Lösungsansätze
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {healthDiagnostics.map((diagnostic, index) => {
              const IconComponent = diagnostic.icon;
              
              return (
                <Card key={index} className="hover-elevate" data-testid={`card-diagnostic-${index}`}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-100 dark:bg-red-950 rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-red-600" />
                      </div>
                      <CardTitle className="text-lg text-red-700 dark:text-red-400" data-testid={`problem-title-${index}`}>
                        {diagnostic.problem}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-2">Mögliche Ursachen:</h4>
                        <div className="space-y-1">
                          {diagnostic.causes.map((cause, causeIndex) => (
                            <div key={causeIndex} className="flex items-center text-sm">
                              <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                              <span>{cause}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-primary mb-2">Unsere Lösungen:</h4>
                        <div className="space-y-1">
                          {diagnostic.solutions.map((solution, solutionIndex) => (
                            <div key={solutionIndex} className="flex items-center text-sm">
                              <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                              <span>{solution}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Care Process */}
      <section className="py-16 bg-background" data-testid="section-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-process-title">
              Unser Pflege-Prozess
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-process-subtitle">
              Systematische Herangehensweise für beste Ergebnisse
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {careProcess.map((step, index) => {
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
              Warum Fritz Pflanzenpflege?
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-quality-subtitle">
              Vertrauen Sie auf unsere Expertise und Qualität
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
              Zufriedene Kunden und gesunde Pflanzen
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
                      {testimonial.service}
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
            Ihre Pflanzen brauchen professionelle Pflege?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Lassen Sie unsere Experten für gesunde, prächtige Pflanzen sorgen. 
            Kostenloses Beratungsgespräch und individuelles Pflegeangebot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-call-pflanzenpflege"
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
                data-testid="button-contact-pflanzenpflege"
              >
                <Mail className="w-5 h-5 mr-2" />
                Pflegepaket anfragen
              </Button>
            </Link>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Zertifizierte Experten</h4>
                <p className="text-primary-foreground/80">
                  Ausgebildete Gärtner<br />
                  mit Pflanzenschutz-Lizenz
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Bio & Nachhaltig</h4>
                <p className="text-primary-foreground/80">
                  Umweltschonende Methoden<br />
                  und Bio-Dünger
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Ganzjährige Betreuung</h4>
                <p className="text-primary-foreground/80">
                  Kontinuierliche Pflege<br />
                  für alle Jahreszeiten
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}