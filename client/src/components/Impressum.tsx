import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect } from "react";
import { GoogleMap } from "@/components/GoogleMap";
import { ProtectedEmail } from "@/components/ProtectedEmail";

export default function Impressum() {
  useEffect(() => {
    document.title = "Impressum | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Impressum und rechtliche Angaben der Gärtnerei Fritz - Angaben gemäß § 5 TMG, Kontaktdaten und Haftungsausschluss.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="text-impressum-title">
            Impressum
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-impressum-subtitle">
            Angaben gemäß § 5 TMG
          </p>
        </div>

        <div className="space-y-8">
          {/* Unternehmensinformationen */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span data-testid="text-company-info-title">Unternehmensinformationen</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2" data-testid="text-company-name">Gärtnerei Fritz</h3>
                <p className="text-muted-foreground" data-testid="text-company-owner">
                  Inhaber: Fritz Müller
                </p>
              </div>
              
              <div>
                <h4 className="font-medium mb-1" data-testid="text-address-title">Anschrift:</h4>
                <p className="text-muted-foreground" data-testid="text-address-details">
                  Vor dem Bardowicker Tore 6a<br />
                  21339 Lüneburg<br />
                  Deutschland
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Kontaktdaten */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-primary" />
                <span data-testid="text-contact-title">Kontakt</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1" data-testid="text-phone-title">Telefon:</h4>
                  <p className="text-muted-foreground" data-testid="text-phone-number">
                    <a href="tel:+49123456789" className="hover:underline">+49 123 456 789</a>
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-1" data-testid="text-email-title">E-Mail:</h4>
                  <p className="text-muted-foreground" data-testid="text-email-address">
                    <ProtectedEmail 
                      email="info@gaertnerei-fritz.de"
                      data-testid="email-impressum-protected"
                    />
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rechtliche Angaben */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-legal-title">Rechtliche Angaben</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-1" data-testid="text-business-form-title">Rechtsform:</h4>
                <p className="text-muted-foreground" data-testid="text-business-form">
                  Einzelunternehmen
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-1" data-testid="text-responsible-title">Inhaltlich verantwortlich nach § 18 Abs. 2 MStV:</h4>
                <p className="text-muted-foreground" data-testid="text-responsible-person">
                  Fritz Müller<br />
                  Vor dem Bardowicker Tore 6a<br />
                  21339 Lüneburg
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Haftungsausschluss */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-disclaimer-title">Haftungsausschluss</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2" data-testid="text-content-liability-title">Haftung für Inhalte</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-content-liability">
                  Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. 
                  Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen 
                  oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-links-liability-title">Haftung für Links</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-links-liability">
                  Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. 
                  Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten 
                  ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-copyright-title">Urheberrecht</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-copyright">
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. 
                  Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes 
                  bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Standort Karte */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span data-testid="text-location-title">Standort</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <GoogleMap 
                address="Vor dem Bardowicker Tore 6a, 21339 Lüneburg, Deutschland"
                className="w-full h-80 rounded-lg border"
              />
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}