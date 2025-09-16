import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Leaf, Sun, Droplets, Thermometer, ShoppingCart, Heart, Star } from "lucide-react";
import { useEffect, useState } from "react";

import flowersImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import herbsImage from "@assets/generated_images/Fresh_herb_garden_display_0c45df1b.png";
import treesImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import vegetablesImage from "@assets/generated_images/Vegetable_seedling_display_dc9a83be.png";

const plantCategories = [
  {
    id: "flowers",
    title: "Blumen & Zierpflanzen",
    description: "Wunderschöne Blumen für jeden Garten und Anlass. Von einjährigen Sommerblumen bis zu mehrjährigen Stauden.",
    image: flowersImage,
    count: "200+ Sorten",
    featured: [
      { name: "Rosen", varieties: "45 Sorten", price: "ab 12,90 €" },
      { name: "Lavendel", varieties: "8 Sorten", price: "ab 7,50 €" },
      { name: "Hortensien", varieties: "15 Sorten", price: "ab 18,90 €" }
    ]
  },
  {
    id: "herbs",
    title: "Kräuter & Heilpflanzen",
    description: "Frische Küchenkräuter und traditionelle Heilpflanzen aus biologischem Anbau für Ihre Gesundheit.",
    image: herbsImage,
    count: "50+ Kräuter",
    featured: [
      { name: "Basilikum", varieties: "6 Sorten", price: "ab 3,50 €" },
      { name: "Rosmarin", varieties: "4 Sorten", price: "ab 5,90 €" },
      { name: "Thymian", varieties: "8 Sorten", price: "ab 4,20 €" }
    ]
  },
  {
    id: "trees",
    title: "Bäume & Sträucher",
    description: "Hochwertige Gehölze für Ihren Garten. Obstbäume, Zierbäume und robuste Sträucher.",
    image: treesImage,
    count: "150+ Arten",
    featured: [
      { name: "Apfelbäume", varieties: "12 Sorten", price: "ab 35,90 €" },
      { name: "Rhododendron", varieties: "20 Sorten", price: "ab 24,90 €" },
      { name: "Buchsbaum", varieties: "5 Sorten", price: "ab 8,90 €" }
    ]
  },
  {
    id: "vegetables",
    title: "Gemüse & Obst",
    description: "Gesunde Gemüsepflanzen und Obstgehölze für den eigenen Anbau. Setzlinge und fertige Pflanzen.",
    image: vegetablesImage,
    count: "80+ Sorten",
    featured: [
      { name: "Tomaten", varieties: "15 Sorten", price: "ab 2,90 €" },
      { name: "Erdbeeren", varieties: "8 Sorten", price: "ab 4,50 €" },
      { name: "Salate", varieties: "12 Sorten", price: "ab 1,90 €" }
    ]
  }
];

const seasonalHighlights = [
  {
    season: "Frühling",
    plants: ["Tulpen", "Narzissen", "Primeln", "Stiefmütterchen"],
    color: "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200"
  },
  {
    season: "Sommer", 
    plants: ["Geranien", "Petunien", "Begonien", "Impatiens"],
    color: "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200"
  },
  {
    season: "Herbst",
    plants: ["Chrysanthemen", "Heide", "Astern", "Zierkohl"],
    color: "bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200"
  },
  {
    season: "Winter",
    plants: ["Christrosen", "Winterheide", "Koniferen", "Misteln"],
    color: "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200"
  }
];

const careGuide = [
  {
    icon: Sun,
    title: "Standort",
    tips: ["Lichtverhältnisse beachten", "Windschutz berücksichtigen", "Bodenbeschaffenheit prüfen"]
  },
  {
    icon: Droplets,
    title: "Bewässerung",
    tips: ["Regelmäßig aber nicht zu viel", "Morgens oder abends gießen", "Staunässe vermeiden"]
  },
  {
    icon: Thermometer,
    title: "Temperatur",
    tips: ["Frostschutz beachten", "Pflanzentyp berücksichtigen", "Akklimatisierung einplanen"]
  },
  {
    icon: Leaf,
    title: "Pflege",
    tips: ["Regelmäßig düngen", "Verblühtes entfernen", "Bei Bedarf zurückschneiden"]
  }
];

export default function PflanzenPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Pflanzen | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Entdecken Sie unsere große Auswahl an Pflanzen - Blumen, Kräuter, Bäume und Gemüse. Hochwertige Qualität aus der Gärtnerei Fritz.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary/10 to-primary/20" data-testid="section-plants-hero">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6" data-testid="text-plants-title">
              Unsere Pflanzenwelt
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid="text-plants-subtitle">
              Entdecken Sie über 500 verschiedene Pflanzenarten aus nachhaltiger Zucht. 
              Von seltenen Stauden bis zu bewährten Klassikern – hier finden Sie die perfekten Pflanzen für Ihren Garten.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                Bio-zertifiziert
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Heart className="w-4 h-4 mr-2" />
                Regional gezüchtet
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                <Leaf className="w-4 h-4 mr-2" />
                Nachhaltig produziert
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Highlights */}
      <section className="py-16 bg-card" data-testid="section-seasonal-highlights">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-seasonal-title">
              Saisonale Highlights
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-seasonal-subtitle">
              Die richtige Pflanze zur richtigen Zeit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonalHighlights.map((season, index) => (
              <Card key={season.season} className="hover-elevate" data-testid={`card-season-${index}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span data-testid={`text-season-${index}`}>{season.season}</span>
                    <Badge className={season.color}>{season.plants.length} Arten</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {season.plants.map((plant, plantIndex) => (
                      <div 
                        key={plant} 
                        className="flex items-center space-x-2"
                        data-testid={`plant-${index}-${plantIndex}`}
                      >
                        <Leaf className="w-4 h-4 text-primary" />
                        <span className="text-sm">{plant}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Plant Categories */}
      <section className="py-16 bg-background" data-testid="section-plant-categories">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-categories-title">
              Pflanzenkategorien
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-categories-subtitle">
              Stöbern Sie durch unsere vielfältigen Kategorien
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {plantCategories.map((category, index) => (
              <Card 
                key={category.id} 
                className="group hover-elevate cursor-pointer overflow-hidden"
                data-testid={`card-category-${category.id}`}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative h-64 md:h-auto">
                    <img 
                      src={category.image} 
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      data-testid={`img-category-${category.id}`}
                    />
                    <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {category.count}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3" data-testid={`text-title-${category.id}`}>
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4" data-testid={`text-description-${category.id}`}>
                      {category.description}
                    </p>
                    
                    {selectedCategory === category.id && (
                      <div className="space-y-3 border-t pt-4">
                        <h4 className="font-semibold text-sm text-primary">Beliebte Sorten:</h4>
                        {category.featured.map((plant, plantIndex) => (
                          <div key={plant.name} className="flex items-center justify-between text-sm">
                            <div>
                              <span className="font-medium">{plant.name}</span>
                              <span className="text-muted-foreground ml-2">({plant.varieties})</span>
                            </div>
                            <span className="font-semibold text-primary">{plant.price}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <Button 
                      variant="outline" 
                      className="w-full mt-4"
                      data-testid={`button-category-${category.id}`}
                    >
                      Mehr anzeigen
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Care Guide */}
      <section className="py-16 bg-card" data-testid="section-care-guide">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-card-foreground mb-4" data-testid="text-care-title">
              Pflegetipps für Ihren Erfolg
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-care-subtitle">
              Damit Ihre Pflanzen optimal gedeihen
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careGuide.map((guide, index) => {
              const IconComponent = guide.icon;
              return (
                <Card key={guide.title} className="text-center hover-elevate" data-testid={`card-care-${index}`}>
                  <CardHeader>
                    <div className="mx-auto p-3 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle data-testid={`text-care-title-${index}`}>{guide.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {guide.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start space-x-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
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
            Bereit für Ihren Traumgarten?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto" data-testid="text-cta-subtitle">
            Besuchen Sie uns in der Gärtnerei oder lassen Sie sich von unseren Experten beraten. 
            Wir helfen Ihnen dabei, die perfekten Pflanzen für Ihr Zuhause zu finden.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              data-testid="button-visit-us"
              onClick={() => console.log('Visit us clicked')}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Gärtnerei besuchen
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              data-testid="button-contact-expert"
              onClick={() => console.log('Contact expert clicked')}
            >
              Beratung vereinbaren
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}