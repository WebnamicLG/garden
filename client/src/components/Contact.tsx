import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";
import { useState } from "react";
import { GoogleMap } from "@/components/GoogleMap";
import { useToast } from "@/hooks/use-toast";
import { encodeEmail } from "@/lib/email-utils";

const contactInfo = [
  {
    icon: Phone,
    title: "Telefon",
    details: ["+49 123 456 789", "Mo-Fr: 8:00-18:00 Uhr"],
    action: "Anrufen"
  },
  {
    icon: Mail,
    title: "E-Mail",
    details: ["info@gaertnerei-fritz.de", "Antwort binnen 24h"],
    action: "E-Mail senden"
  },
  {
    icon: MapPin,
    title: "Adresse",
    details: ["Vor dem Bardowicker Tore 6a", "21339 Lüneburg"],
    action: "Route planen"
  },
  {
    icon: Clock,
    title: "Öffnungszeiten",
    details: ["Mo-Fr: 8:00-18:00", "Sa: 8:00-16:00", "So: 10:00-14:00"],
    action: "Besuchen"
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    privacyConsent: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Reset submitted state when user starts typing again
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData(prev => ({ ...prev, privacyConsent: checked }));
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name.trim()) {
      toast({
        variant: "destructive",
        title: "Fehler",
        description: "Bitte geben Sie Ihren Namen ein."
      });
      return;
    }
    
    if (!formData.email.trim()) {
      toast({
        variant: "destructive", 
        title: "Fehler",
        description: "Bitte geben Sie Ihre E-Mail-Adresse ein."
      });
      return;
    }
    
    if (!formData.message.trim()) {
      toast({
        variant: "destructive",
        title: "Fehler", 
        description: "Bitte geben Sie eine Nachricht ein."
      });
      return;
    }

    if (!formData.privacyConsent) {
      toast({
        variant: "destructive",
        title: "Fehler",
        description: "Bitte stimmen Sie der Datenschutzerklärung zu."
      });
      return;
    }

    // Success - show thank you message
    setIsSubmitted(true);
    toast({
      title: "Danke!",
      description: "Kontaktanfrage erhalten. Wir melden uns bald bei Ihnen.",
      duration: 5000
    });
    
    // Reset form
    setFormData({ name: "", email: "", phone: "", subject: "", message: "", privacyConsent: false });
  };

  return (
    <section className="py-16 bg-card" data-testid="section-contact">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-card-foreground mb-4" data-testid="text-contact-title">
            Kontakt & Beratung
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
            Haben Sie Fragen zu unseren Pflanzen oder Services? Unser Team steht Ihnen gerne zur Verfügung.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-card-foreground mb-6" data-testid="text-contact-info-title">
              Kontaktinformationen
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <Card key={index} className="hover-elevate" data-testid={`card-contact-${index}`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <IconComponent className="w-5 h-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg" data-testid={`text-contact-type-${index}`}>
                          {info.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-1 mb-3">
                        {info.details.map((detail, detailIndex) => (
                          <p 
                            key={detailIndex} 
                            className="text-sm text-muted-foreground"
                            data-testid={`text-contact-detail-${index}-${detailIndex}`}
                          >
                            {index === 0 && detailIndex === 0 ? (
                              <a href="tel:+49123456789" className="hover:underline transition-colors">
                                {detail}
                              </a>
                            ) : index === 1 && detailIndex === 0 ? (
                              <a href="mailto:info@gaertnerei-fritz.de" className="hover:underline transition-colors">
                                {detail}
                              </a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        data-testid={`button-contact-action-${index}`}
                        onClick={() => console.log(`${info.action} clicked`)}
                      >
                        {info.action}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Google Maps */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span data-testid="text-map-title">So finden Sie uns</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <GoogleMap 
                  address="Vor dem Bardowicker Tore 6a, 21339 Lüneburg, Deutschland"
                  className="w-full h-64 rounded-lg border"
                />
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle data-testid="text-form-title">Nachricht senden</CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8" data-testid="success-message">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-green-800 dark:text-green-200">
                          Danke!
                        </h3>
                        <p className="text-muted-foreground">
                          Kontaktanfrage erhalten. Wir melden uns bald bei Ihnen.
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        onClick={() => setIsSubmitted(false)}
                        data-testid="button-new-message"
                      >
                        Neue Nachricht senden
                      </Button>
                    </div>
                  </div>
                ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">E-Mail *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        data-testid="input-email"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefon</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        data-testid="input-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Betreff</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        data-testid="input-subject"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Nachricht *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      data-testid="textarea-message"
                    />
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="privacy-consent"
                      checked={formData.privacyConsent}
                      onCheckedChange={handleCheckboxChange}
                      data-testid="checkbox-privacy"
                      className="mt-0.5"
                    />
                    <Label 
                      htmlFor="privacy-consent" 
                      className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                    >
                      Ich stimme der Verarbeitung meiner Daten gemäß{" "}
                      <a 
                        href="/datenschutz" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        Datenschutz
                      </a>{" "}
                      zu. Die Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
                    </Label>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full"
                    data-testid="button-submit-form"
                  >
                    Nachricht senden
                  </Button>
                </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}