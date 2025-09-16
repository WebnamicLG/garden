import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Users, 
  Award, 
  Leaf, 
  Clock, 
  MapPin, 
  Star, 
  CheckCircle,
  Sprout,
  TreePine,
  Flower,
  Phone,
  Mail,
  Calendar,
  Scissors,
  Palette,
  GraduationCap,
  Shield
} from "lucide-react";
import { useEffect } from "react";
import { OptimizedImage } from "@/components/OptimizedImage";
import { useLocation } from "wouter";

import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";
import treeNurseryImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import flowerDisplayImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import herbGardenImage from "@assets/generated_images/Fresh_herb_garden_display_0c45df1b.png";

const teamMembers = [
  {
    name: "Klaus Fritz",
    position: "Geschäftsführer & Gründer",
    experience: "35+ Jahre",
    specialties: ["Unternehmensführung", "Gartenplanung", "Kundenkontakt"],
    description: "Gründer der Gärtnerei Fritz mit einer Leidenschaft für nachhaltige Gartengestaltung und persönlichen Kundenservice.",
    qualifications: ["Gärtnermeister", "Betriebswirt", "Nachhaltigkeits-Zertifikat"],
    image: treeNurseryImage,
    phone: "+49 123 456 789",
    icon: Award
  },
  {
    name: "Maria Schneider",
    position: "Gartenplanerin & Designerin",
    experience: "12+ Jahre",
    specialties: ["3D-Visualisierung", "Moderne Gartengestaltung", "Farbkonzepte"],
    description: "Kreative Gartenplanerin mit Fokus auf innovative und nachhaltige Gartenkonzepte. Expertin für 3D-Visualisierung.",
    qualifications: ["Landschaftsarchitektin", "3D-Design-Zertifikat", "Nachhaltigkeits-Spezialistin"],
    image: flowerDisplayImage,
    phone: "+49 123 456 790",
    icon: Palette
  },
  {
    name: "Thomas Müller",
    position: "Landschaftsbau-Meister",
    experience: "18+ Jahre",
    specialties: ["Hardscaping", "Wasserspiele", "Terrassenbau"],
    description: "Erfahrener Landschaftsbau-Meister mit Expertise in komplexen Bauprojekten und handwerklicher Perfektion.",
    qualifications: ["Landschaftsbau-Meister", "Naturstein-Spezialist", "Wasserbau-Zertifikat"],
    image: treeNurseryImage,
    phone: "+49 123 456 791",
    icon: Scissors
  },
  {
    name: "Sarah Weber",
    position: "Pflanzenspezialistin",
    experience: "8+ Jahre",
    specialties: ["Pflanzenzucht", "Bio-Anbau", "Schädlingsbekämpfung"],
    description: "Botanikerin und Pflanzenspezialistin mit umfassendem Wissen über heimische und exotische Pflanzenarten.",
    qualifications: ["Diplom-Biologin", "Bio-Zertifizierung", "Pflanzenschutz-Sachkunde"],
    image: herbGardenImage,
    phone: "+49 123 456 792",
    icon: Sprout
  },
  {
    name: "Michael König",
    position: "Baumpflege-Experte",
    experience: "15+ Jahre",
    specialties: ["Baumschnitt", "Baumpflege", "Gefahrenbaumfällung"],
    description: "Zertifizierter Baumpfleger mit Spezialisierung auf Altbaumerhaltung und professionelle Baumpflegemaßnahmen.",
    qualifications: ["Zertifizierter Baumpfleger", "Motorsägen-Führerschein", "Seilklettertechnik"],
    image: treeNurseryImage,
    phone: "+49 123 456 793",
    icon: TreePine
  },
  {
    name: "Lisa Hoffmann",
    position: "Kundenberaterin",
    experience: "6+ Jahre",
    specialties: ["Kundenbetreuung", "Pflanzenberatung", "Verkauf"],
    description: "Freundliche und kompetente Kundenberaterin mit großem Wissen über Pflanzen und Gartenbedarf.",
    qualifications: ["Gärtnerin", "Verkaufstraining", "Kundenservice-Zertifikat"],
    image: flowerDisplayImage,
    phone: "+49 123 456 794",
    icon: Heart
  }
];

const values = [
  {
    icon: Heart,
    title: "Leidenschaft",
    description: "Wir leben und lieben Pflanzen - diese Begeisterung geben wir gerne an unsere Kunden weiter."
  },
  {
    icon: Leaf,
    title: "Nachhaltigkeit", 
    description: "Umweltbewusstes Handeln steht im Mittelpunkt unserer Arbeit - für eine grünere Zukunft."
  },
  {
    icon: Users,
    title: "Kundenservice",
    description: "Ihre Zufriedenheit ist unser Maßstab. Wir beraten ehrlich und kompetent."
  },
  {
    icon: Award,
    title: "Qualität",
    description: "Nur das Beste für Ihren Garten - von der Pflanze bis zur Beratung."
  }
];

const milestones = [
  {
    year: "1988",
    title: "Gründung",
    description: "Fritz Müller eröffnet die Gärtnerei mit 200m² Gewächshaus"
  },
  {
    year: "1995",
    title: "Expansion",
    description: "Erweiterung um Baumschule und Landschaftsbau"
  },
  {
    year: "2005",
    title: "Modernisierung",
    description: "Neue Gewächshäuser und nachhaltiges Bewässerungssystem"
  },
  {
    year: "2015",
    title: "Auszeichnung",
    description: "Preis für nachhaltige Gartenbau-Praktiken"
  },
  {
    year: "2023",
    title: "Heute",
    description: "Über 35 Jahre Erfahrung, 3.000m² Fläche, 15 Mitarbeiter"
  }
];

const achievements = [
  {
    number: "35+",
    label: "Jahre Erfahrung",
    description: "Seit 1990 verwurzelt in Lüneburg",
    icon: Calendar
  },
  {
    number: "1000+",
    label: "Zufriedene Kunden",
    description: "Erfolgreich realisierte Projekte",
    icon: Users
  },
  {
    number: "15",
    label: "Team-Mitglieder",
    description: "Erfahrene Garten-Experten",
    icon: Heart
  },
  {
    number: "500+",
    label: "Pflanzenarten",
    description: "Vielfältige Auswahl im Sortiment",
    icon: Flower
  }
];

const certifications = [
  {
    title: "Bio-Zertifizierung",
    authority: "DE-ÖKO-001",
    description: "Zertifizierter Bio-Anbau nach EU-Standards",
    icon: Leaf
  },
  {
    title: "Meisterbetrieb",
    authority: "Handwerkskammer Lüneburg",
    description: "Anerkannter Meisterbetrieb für Garten- und Landschaftsbau",
    icon: Award
  },
  {
    title: "Nachhaltigkeit",
    authority: "Umweltzertifikat",
    description: "Ausgezeichnet für nachhaltige Geschäftspraktiken",
    icon: Shield
  }
];

export default function AboutPage() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title = "Über uns | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Lernen Sie die Gärtnerei Fritz kennen - seit 1988 Ihr Partner für Garten, Pflanzen und Landschaftsbau in Lüneburg. Familie, Tradition und Leidenschaft für grüne Welten.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20" data-testid="section-about-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={greenhouseImage} 
            alt="Gewächshaus der Gärtnerei Fritz"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto text-primary-foreground">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-about-title">
              Über die Gärtnerei Fritz
            </h1>
            <p className="text-xl mb-8" data-testid="text-about-subtitle">
              Seit 1988 verwirklichen wir grüne Träume in Lüneburg und Umgebung. 
              Was als kleine Familiengärtnerei begann, ist heute Ihr kompetenter Partner 
              für alle Gartenwünsche geworden.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Clock className="w-4 h-4 mr-2" />
                Seit 1988
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Users className="w-4 h-4 mr-2" />
                Familienbetrieb
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <MapPin className="w-4 h-4 mr-2" />
                Lüneburg
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-card" data-testid="section-achievements">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-stat-${index}`}>
                  <CardHeader className="bg-white">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-4xl font-bold text-primary" data-testid={`stat-number-${index}`}>
                      {achievement.number}
                    </div>
                    <CardTitle className="text-lg" data-testid={`stat-label-${index}`}>
                      {achievement.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="bg-white">
                    <p className="text-muted-foreground text-sm" data-testid={`stat-desc-${index}`}>
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-background" data-testid="section-values">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-values-title">
              Unsere Werte
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-values-subtitle">
              Was uns antreibt und unsere Arbeit prägt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-value-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg" data-testid={`value-title-${index}`}>
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm" data-testid={`value-desc-${index}`}>
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-card" data-testid="section-team">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-team-title">
              Unser Team
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-team-subtitle">
              Die Menschen hinter der Gärtnerei Fritz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => {
              const IconComponent = member.icon;
              
              return (
                <Card key={index} className="hover-elevate overflow-hidden" data-testid={`card-member-${index}`}>
                  <div className="relative h-48">
                    <OptimizedImage 
                      src={member.image} 
                      alt={member.name}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                      data-testid={`img-member-${index}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {member.experience}
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <IconComponent className="w-8 h-8 mb-2" />
                      <h3 className="text-lg font-bold" data-testid={`name-${index}`}>
                        {member.name}
                      </h3>
                      <p className="text-sm opacity-90">{member.position}</p>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-4 text-sm" data-testid={`desc-${index}`}>
                      {member.description}
                    </p>
                    
                    <div className="space-y-3 mb-4">
                      <div>
                        <h4 className="font-semibold text-sm text-primary mb-2">Spezialisierungen:</h4>
                        <div className="flex flex-wrap gap-1">
                          {member.specialties.map((specialty, specialtyIndex) => (
                            <Badge key={specialtyIndex} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm text-primary mb-2">Qualifikationen:</h4>
                        <div className="space-y-1">
                          {member.qualifications.map((qualification, qualIndex) => (
                            <div key={qualIndex} className="flex items-center text-xs">
                              <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                              <span>{qualification}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <a href={`tel:${member.phone}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full" data-testid={`button-call-${index}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          Anrufen
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-card" data-testid="section-certifications">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-cert-title">
              Zertifizierungen & Auszeichnungen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-cert-subtitle">
              Anerkannte Qualität durch offizielle Zertifizierungen
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-cert-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg" data-testid={`cert-title-${index}`}>
                      {cert.title}
                    </CardTitle>
                    <div className="text-sm text-primary font-medium">{cert.authority}</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm" data-testid={`cert-desc-${index}`}>
                      {cert.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-background" data-testid="section-timeline">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-timeline-title">
              Unsere Geschichte
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-timeline-subtitle">
              35 Jahre Wachstum und Entwicklung
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-primary/20"></div>
              
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className={`relative flex items-center mb-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  data-testid={`milestone-${index}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 ${index % 2 === 0 ? 'md:mr-8 md:text-right' : 'md:ml-8'} md:w-1/2`}>
                    <Card className="hover-elevate">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 justify-start">
                          <Badge variant="outline" className="text-xs font-bold">
                            {milestone.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg" data-testid={`milestone-title-${index}`}>
                          {milestone.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm" data-testid={`milestone-desc-${index}`}>
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground" data-testid="section-about-cta">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-about-cta-title">
            Lassen Sie uns gemeinsam Ihren Garten gestalten
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-about-cta-subtitle">
            Mit unserer Erfahrung und Leidenschaft für Pflanzen verwirklichen wir Ihre grünen Träume. 
            Vereinbaren Sie noch heute einen Termin für eine persönliche Beratung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-about-call"
              >
                <Phone className="w-5 h-5 mr-2" />
                +49 123 456 789
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              data-testid="button-about-contact"
              onClick={() => setLocation('/kontakt')}
            >
              <Mail className="w-5 h-5 mr-2" />
              Kontakt aufnehmen
            </Button>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Adresse</h4>
                <p className="text-primary-foreground/80">
                  Vor dem Bardowicker Tore 6a<br />
                  21339 Lüneburg
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Öffnungszeiten</h4>
                <p className="text-primary-foreground/80">
                  Mo-Fr: 8:00-18:00<br />
                  Sa: 8:00-16:00 | So: 10:00-14:00
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Kontakt</h4>
                <p className="text-primary-foreground/80">
                  Telefon: <a href="tel:+49123456789" className="hover:underline">+49 123 456 789</a><br />
                  E-Mail: <a href="mailto:info@gaertnerei-fritz.de" className="hover:underline">info@gaertnerei-fritz.de</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}