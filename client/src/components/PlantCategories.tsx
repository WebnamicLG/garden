import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { OptimizedImage } from "@/components/OptimizedImage";

import flowersImage from "@assets/generated_images/Colorful_flower_display_9f95a12a.png";
import herbsImage from "@assets/generated_images/Fresh_herb_garden_display_0c45df1b.png";
import treesImage from "@assets/generated_images/Tree_nursery_display_5dd513d6.png";
import vegetablesImage from "@assets/generated_images/Vegetable_seedling_display_dc9a83be.png";

const categories = [
  {
    id: "flowers",
    title: "Blumen & Zierpflanzen",
    description: "Wunderschöne Blumen für jeden Garten und Anlass. Von einjährigen Sommerblumen bis zu mehrjährigen Stauden.",
    image: flowersImage,
    count: "200+ Sorten"
  },
  {
    id: "herbs",
    title: "Kräuter & Heilpflanzen",
    description: "Frische Küchenkräuter und traditionelle Heilpflanzen aus biologischem Anbau für Ihre Gesundheit.",
    image: herbsImage,
    count: "50+ Kräuter"
  },
  {
    id: "trees",
    title: "Bäume & Sträucher",
    description: "Hochwertige Gehölze für Ihren Garten. Obstbäume, Zierbäume und robuste Sträucher in verschiedenen Größen.",
    image: treesImage,
    count: "150+ Arten"
  },
  {
    id: "vegetables",
    title: "Gemüse & Obst",
    description: "Gesunde Gemüsepflanzen und Obstgehölze für den eigenen Anbau. Setzlinge und fertige Pflanzen.",
    image: vegetablesImage,
    count: "80+ Sorten"
  }
];

export default function PlantCategories() {
  return (
    <section className="py-16 bg-background" data-testid="section-plant-categories">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-categories-title">
            Unsere Pflanzenwelt
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-categories-subtitle">
            Entdecken Sie unsere vielfältige Auswahl an hochwertigen Pflanzen für jeden Geschmack und jede Gartensituation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className="group hover-elevate cursor-pointer"
              data-testid={`card-category-${category.id}`}
              onClick={() => console.log(`${category.title} category clicked`)}
            >
              <div className="relative overflow-hidden rounded-t-md">
                <OptimizedImage 
                  src={category.image} 
                  alt={category.title}
                  width={300}
                  height={192}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`img-category-${category.id}`}
                />
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                  {category.count}
                </div>
              </div>
              
              <CardHeader className="pb-2">
                <CardTitle className="text-lg" data-testid={`text-title-${category.id}`}>
                  {category.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4" data-testid={`text-desc-${category.id}`}>
                  {category.description}
                </p>
                
                <Link href="/pflanzen">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-between group"
                    data-testid={`button-view-${category.id}`}
                  >
                    Anzeigen
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}