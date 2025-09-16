import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Leaf, Clock } from "lucide-react";

const stats = [
  { icon: Clock, value: "30+", label: "Jahre Erfahrung", color: "text-blue-600" },
  { icon: Users, value: "5000+", label: "Zufriedene Kunden", color: "text-green-600" },
  { icon: Award, value: "15", label: "Auszeichnungen", color: "text-yellow-600" },
  { icon: Leaf, value: "1000+", label: "Pflanzenarten", color: "text-emerald-600" }
];

const values = [
  {
    title: "Nachhaltigkeit",
    description: "Wir setzen auf umweltfreundliche Anbaumethoden und regionale Pflanzen für einen nachhaltigen Gartenbau.",
    badge: "Bio-zertifiziert"
  },
  {
    title: "Qualität",
    description: "Nur die besten Pflanzen schaffen es in unser Sortiment. Strenge Qualitätskontrollen garantieren gesunde Pflanzen.",
    badge: "Premium Qualität"
  },
  {
    title: "Expertise",
    description: "Unser erfahrenes Team aus Gärtnermeistern und Landschaftsarchitekten berät Sie kompetent und persönlich.",
    badge: "Fachberatung"
  }
];

export default function About() {
  return (
    <section className="py-16 bg-background" data-testid="section-about">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-about-title">
            Über Gärtnerei Fritz
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-subtitle">
            Seit über 30 Jahren sind wir Ihr vertrauensvoller Partner für alle Gartenfragen. 
            Als Familienunternehmen in der dritten Generation verbinden wir traditionelles Gärtnerwissen 
            mit modernsten Anbaumethoden und nachhaltigen Konzepten.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="text-center hover-elevate" data-testid={`card-stat-${index}`}>
                <CardContent className="pt-6 bg-white">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <IconComponent className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {values.map((value, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-value-${index}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground" data-testid={`text-value-title-${index}`}>
                    {value.title}
                  </h3>
                  <Badge variant="secondary" data-testid={`badge-value-${index}`}>
                    {value.badge}
                  </Badge>
                </div>
                <p className="text-muted-foreground" data-testid={`text-value-desc-${index}`}>
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <Card className="bg-card">
          <CardContent className="pt-8">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-2xl font-bold text-card-foreground mb-6" data-testid="text-story-title">
                Unsere Geschichte
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div className="space-y-3">
                  <div className="text-lg font-semibold text-primary" data-testid="text-era-1">1990er Jahre</div>
                  <p className="text-sm text-muted-foreground" data-testid="text-story-1">
                    Gründung als kleine Familiengärtnerei mit Fokus auf regionale Pflanzen und persönliche Beratung.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="text-lg font-semibold text-primary" data-testid="text-era-2">2000er Jahre</div>
                  <p className="text-sm text-muted-foreground" data-testid="text-story-2">
                    Erweiterung um Gartenplanung und Landschaftsbau. Erste Auszeichnungen für nachhaltige Konzepte.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="text-lg font-semibold text-primary" data-testid="text-era-3">Heute</div>
                  <p className="text-sm text-muted-foreground" data-testid="text-story-3">
                    Führende Gärtnerei der Region mit über 1000 Pflanzenarten und modernsten ökologischen Anbaumethoden.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}