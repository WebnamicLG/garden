import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { GoogleMap } from "@/components/GoogleMap";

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
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Vielen Dank für Ihre Nachricht! Wir melden uns bald bei Ihnen.');
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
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
                            {detail}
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
                  
                  <Button 
                    type="submit" 
                    className="w-full"
                    data-testid="button-submit-form"
                  >
                    Nachricht senden
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}