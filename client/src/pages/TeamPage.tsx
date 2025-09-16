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
  Award,
  Heart,
  Leaf,
  Scissors,
  Palette,
  GraduationCap,
  MapPin,
  Clock,
  Sprout,
  TreePine,
  Flower,
  Shield
} from "lucide-react";
import { useEffect } from "react";
import { OptimizedImage } from "@/components/OptimizedImage";

import teamHeroImage from "@assets/generated_images/Landscaping_service_image_586a28e6.png";
import treeNurseryImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import flowerDisplayImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

const teamMembers = [
  {
    name: "Klaus Fritz",
    position: "Geschäftsführer & Gründer",
    experience: "35+ Jahre",
    specialties: ["Unternehmensführung", "Gartenplanung", "Kundenkontakt"],
    description: "Gründer der Gärtnerei Fritz mit einer Leidenschaft für nachhaltige Gartengestaltung und persönlichen Kundenservice.",
    qualifications: ["Gärtnermeister", "Betriebswirt", "Nachhaltigkeits-Zertifikat"],
    image: teamHeroImage,
    phone: "+49 123 456 789",
    email: "klaus.fritz@gaertnerei-fritz.de",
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
    email: "maria.schneider@gaertnerei-fritz.de",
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
    email: "thomas.mueller@gaertnerei-fritz.de",
    icon: Scissors
  },
  {
    name: "Sarah Weber",
    position: "Pflanzenspezialistin",
    experience: "8+ Jahre",
    specialties: ["Pflanzenzucht", "Bio-Anbau", "Schädlingsbekämpfung"],
    description: "Botanikerin und Pflanzenspezialistin mit umfassendem Wissen über heimische und exotische Pflanzenarten.",
    qualifications: ["Diplom-Biologin", "Bio-Zertifizierung", "Pflanzenschutz-Sachkunde"],
    image: greenhouseImage,
    phone: "+49 123 456 792",
    email: "sarah.weber@gaertnerei-fritz.de",
    icon: Sprout
  },
  {
    name: "Michael König",
    position: "Baumpflege-Experte",
    experience: "15+ Jahre",
    specialties: ["Baumschnitt", "Baumpflege", "Gefahrenbaumfällung"],
    description: "Zertifizierter Baumpfleger mit Spezialisierung auf Altbaumerhaltung und professionelle Baumpflegemaßnahmen.",
    qualifications: ["Zertifizierter Baumpfleger", "Motorsägen-Führerschein", "Seilklettertechnik"],
    image: teamHeroImage,
    phone: "+49 123 456 793",
    email: "michael.koenig@gaertnerei-fritz.de",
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
    email: "lisa.hoffmann@gaertnerei-fritz.de",
    icon: Heart
  }
];

const teamValues = [
  {
    title: "Nachhaltigkeit",
    description: "Umweltbewusstes Handeln in allen Bereichen unserer Arbeit",
    icon: Leaf,
    color: "text-green-600"
  },
  {
    title: "Qualität",
    description: "Höchste Standards bei Pflanzen, Service und Beratung",
    icon: Award,
    color: "text-blue-600"
  },
  {
    title: "Leidenschaft",
    description: "Begeisterung für Gärten und Pflanzen in allem was wir tun",
    icon: Heart,
    color: "text-red-600"
  },
  {
    title: "Expertise",
    description: "Fundiertes Fachwissen und kontinuierliche Weiterbildung",
    icon: GraduationCap,
    color: "text-purple-600"
  }
];

const companyStats = [
  {
    number: "35+",
    label: "Jahre Erfahrung",
    icon: Calendar,
    description: "Seit 1990 verwurzelt in Lüneburg"
  },
  {
    number: "1000+",
    label: "Zufriedene Kunden",
    icon: Users,
    description: "Erfolgreich realisierte Projekte"
  },
  {
    number: "15",
    label: "Team-Mitglieder",
    icon: Heart,
    description: "Erfahrene Garten-Experten"
  },
  {
    number: "500+",
    label: "Pflanzenarten",
    icon: Flower,
    description: "Vielfältige Auswahl im Sortiment"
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

export default function TeamPage() {
  useEffect(() => {
    document.title = "Unser Team | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Lernen Sie das Team der Gärtnerei Fritz kennen - Erfahrene Gärtner, Landschaftsplaner und Pflanzenexperten mit Leidenschaft für Ihren Garten.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20" data-testid="section-team-hero">
        <div className="absolute inset-0 z-0">
          <OptimizedImage 
            src={teamHeroImage} 
            alt="Team der Gärtnerei Fritz"
            width={1200}
            height={600}
            priority={true}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto text-primary-foreground">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-team-title">
              Unser Experten-Team
            </h1>
            <p className="text-xl mb-8" data-testid="text-team-subtitle">
              Lernen Sie die Menschen kennen, die mit Leidenschaft und Fachwissen 
              Ihre Gartenträume verwirklichen. Ein eingespieltes Team aus Experten verschiedener Fachbereiche.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Users className="w-4 h-4 mr-2" />
                15 Mitarbeiter
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <Award className="w-4 h-4 mr-2" />
                Meisterbetrieb
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
                <GraduationCap className="w-4 h-4 mr-2" />
                Zertifizierte Experten
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 bg-background" data-testid="section-team-members">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-members-title">
              Unsere Experten
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-members-subtitle">
              Erfahrene Fachkräfte mit Leidenschaft für perfekte Gärten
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
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        data-testid={`button-email-${index}`}
                        onClick={() => console.log(`Email ${member.name} clicked`)}
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        E-Mail
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 bg-card" data-testid="section-values">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-values-title">
              Unsere Werte
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-values-subtitle">
              Was uns antreibt und unsere Arbeit prägt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamValues.map((value, index) => {
              const IconComponent = value.icon;
              
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-value-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-card-foreground/5 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className={`w-8 h-8 ${value.color}`} />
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

      {/* Company Stats */}
      <section className="py-16 bg-background" data-testid="section-stats">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-stats-title">
              Fritz in Zahlen
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-stats-subtitle">
              Unsere Erfolgsgeschichte in Zahlen
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => {
              const IconComponent = stat.icon;
              
              return (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-stat-${index}`}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-4xl font-bold text-primary" data-testid={`stat-number-${index}`}>
                      {stat.number}
                    </div>
                    <CardTitle className="text-lg" data-testid={`stat-label-${index}`}>
                      {stat.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm" data-testid={`stat-desc-${index}`}>
                      {stat.description}
                    </p>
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

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground" data-testid="section-cta">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-cta-title">
            Arbeiten Sie mit unserem Expertenteam
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Vertrauen Sie auf die Erfahrung und Leidenschaft unseres Teams. 
            Kontaktieren Sie uns für eine persönliche Beratung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+49123456789">
              <Button 
                variant="secondary" 
                size="lg"
                data-testid="button-call-team"
              >
                <Phone className="w-5 h-5 mr-2" />
                Team kontaktieren
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground text-primary-foreground"
              data-testid="button-visit-team"
              onClick={() => console.log('Visit team clicked')}
            >
              <MapPin className="w-5 h-5 mr-2" />
              Uns besuchen
            </Button>
          </div>
          
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Vor-Ort-Service</h4>
                <p className="text-primary-foreground/80">
                  Persönliche Beratung<br />
                  direkt bei Ihnen
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Fachkompetenz</h4>
                <p className="text-primary-foreground/80">
                  Zertifizierte Experten<br />
                  mit langjähriger Erfahrung
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Rundum-Service</h4>
                <p className="text-primary-foreground/80">
                  Von der Beratung bis zur<br />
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