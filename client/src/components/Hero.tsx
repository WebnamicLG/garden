import { Button } from "@/components/ui/button";
import { Leaf, Heart, Star } from "lucide-react";
import { useLocation } from "wouter";
import greenhouseImage from "@assets/generated_images/Greenhouse_interior_hero_image_99425e7f.png";

export default function Hero() {
  const [, setLocation] = useLocation();

  return (
    <section className="relative h-[600px] flex items-center justify-center text-center overflow-hidden" data-testid="section-hero">
      {/* Optimized hero background image for better LCP */}
      <img 
        src={greenhouseImage}
        alt="Gärtnerei Fritz Gewächshaus"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        sizes="100vw"
        data-testid="img-hero-background"
        ref={(img) => {
          if (img) img.setAttribute('fetchpriority', 'high');
        }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container mx-auto px-4 text-white relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="text-hero-title">
            Willkommen bei Gärtnerei Fritz
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-cream-white/90" data-testid="text-hero-subtitle">
            Ihre Gärtnerei für wunderschöne Pflanzen, professionelle Gartenberatung 
            und nachhaltige Landschaftsgestaltung seit über 30 Jahren.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              variant="default"
              className="bg-primary text-white hover:bg-primary/90"
              data-testid="button-explore-plants"
              onClick={() => setLocation('/pflanzen')}
              aria-label="Zu unserem Pflanzen-Sortiment wechseln"
            >
              <Leaf className="w-5 h-5 mr-2" />
              Pflanzen entdecken
            </Button>
            <Button 
              size="lg" 
              variant="default"
              className="bg-primary text-white hover:bg-primary/90"
              data-testid="button-consultation"
              onClick={() => setLocation('/kontakt')}
              aria-label="Kostenlose Gartenberatung buchen"
            >
              Beratung buchen
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center space-x-2" data-testid="feature-quality">
              <Star className="w-5 h-5 text-yellow-400" />
              <span>Premium Qualität</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="feature-sustainability">
              <Heart className="w-5 h-5 text-red-400" />
              <span>Nachhaltig & Regional</span>
            </div>
            <div className="flex items-center space-x-2" data-testid="feature-experience">
              <Leaf className="w-5 h-5 text-green-400" />
              <span>30+ Jahre Erfahrung</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}