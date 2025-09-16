import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Mail, Phone, MapPin } from "lucide-react";
import { useEffect } from "react";

export default function Datenschutz() {
  useEffect(() => {
    document.title = "Datenschutz | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Datenschutzerklärung der Gärtnerei Fritz - Informationen zum Umgang mit Ihren personenbezogenen Daten gemäß DSGVO.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="text-datenschutz-title">
            Datenschutzerklärung
          </h1>
          <p className="text-lg text-muted-foreground" data-testid="text-datenschutz-subtitle">
            Informationen zum Datenschutz gemäß DSGVO
          </p>
        </div>

        <div className="space-y-8">
          {/* Verantwortlicher */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary" />
                <span data-testid="text-responsible-title">Verantwortlicher</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2" data-testid="text-responsible-name">Gärtnerei Fritz</h3>
                <p className="text-muted-foreground" data-testid="text-responsible-owner">
                  Inhaber: Fritz Müller
                </p>
              </div>
              
              <div>
                <h4 className="font-medium mb-1" data-testid="text-responsible-address-title">Anschrift:</h4>
                <p className="text-muted-foreground" data-testid="text-responsible-address">
                  Gartenstraße 42<br />
                  12345 Grünstadt<br />
                  Deutschland
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1" data-testid="text-responsible-phone-title">Telefon:</h4>
                  <p className="text-muted-foreground" data-testid="text-responsible-phone">+49 123 456 789</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1" data-testid="text-responsible-email-title">E-Mail:</h4>
                  <p className="text-muted-foreground" data-testid="text-responsible-email">
                    info@gaertnerei-fritz.de
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Allgemeine Hinweise */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-general-title">Allgemeine Hinweise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground" data-testid="text-general-content">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten 
                passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie 
                persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen 
                Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
              </p>
            </CardContent>
          </Card>

          {/* Datenerfassung */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-collection-title">Datenerfassung auf dieser Website</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2" data-testid="text-who-collects-title">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-who-collects">
                  Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten 
                  können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle" in dieser Datenschutzerklärung entnehmen.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-how-collect-title">Wie erfassen wir Ihre Daten?</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-how-collect">
                  Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich 
                  z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch 
                  oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor 
                  allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-why-collect-title">Wofür nutzen wir Ihre Daten?</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-why-collect">
                  Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. 
                  Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden. Daten aus Kontaktformularen 
                  verwenden wir ausschließlich zur Bearbeitung Ihrer Anfragen.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Rechte der Nutzer */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-rights-title">Ihre Rechte bezüglich Ihrer Daten</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground" data-testid="text-rights-intro">
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer 
                gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung 
                oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt 
                haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2" data-testid="text-rights-list-title">Ihre Rechte im Überblick:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1" data-testid="text-rights-list">
                    <li>• Recht auf Auskunft</li>
                    <li>• Recht auf Berichtigung</li>
                    <li>• Recht auf Löschung</li>
                    <li>• Recht auf Einschränkung</li>
                    <li>• Recht auf Datenübertragbarkeit</li>
                    <li>• Recht auf Widerspruch</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2" data-testid="text-complaint-title">Beschwerderecht:</h4>
                  <p className="text-sm text-muted-foreground" data-testid="text-complaint">
                    Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, 
                    dass die Verarbeitung Ihrer personenbezogenen Daten gegen die DSGVO verstößt.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Kontaktformular */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-contact-form-title">Kontaktformular</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2" data-testid="text-contact-data-title">Welche Daten erheben wir?</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-contact-data">
                  Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem 
                  Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung 
                  der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-contact-purpose-title">Zweck der Datenverarbeitung:</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-contact-purpose">
                  Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt ausschließlich zum Zweck 
                  der Bearbeitung Ihrer Anfrage. Eine Weitergabe an Dritte findet nicht statt.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-contact-legal-title">Rechtsgrundlage:</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-contact-legal">
                  Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit 
                  der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen 
                  erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten 
                  Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-contact-duration-title">Speicherdauer:</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-contact-duration">
                  Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns zur Löschung 
                  auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung 
                  entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage). Zwingende gesetzliche Bestimmungen 
                  – insbesondere Aufbewahrungsfristen – bleiben unberührt.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Website-Nutzung */}
          <Card>
            <CardHeader>
              <CardTitle data-testid="text-website-title">Allgemeine Hinweise und Pflichtinformationen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2" data-testid="text-server-logs-title">Server-Log-Dateien</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-server-logs">
                  Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, 
                  die Ihr Browser automatisch an uns übermittelt. Dies sind: Browsertyp und Browserversion, verwendetes 
                  Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2" data-testid="text-cookies-title">Cookies</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-cookies">
                  Diese Website verwendet keine Cookies zur Speicherung von Nutzerdaten. Sollten in Zukunft Cookies 
                  eingesetzt werden, werden Sie entsprechend informiert und um Ihre Einwilligung gebeten.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Kontakt für Datenschutz */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-primary" />
                <span data-testid="text-contact-privacy-title">Kontakt in Datenschutzfragen</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground" data-testid="text-contact-privacy">
                Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte eine E-Mail oder wenden Sie sich 
                direkt an die für den Datenschutz verantwortliche Person in unserem Unternehmen:
              </p>
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="font-medium" data-testid="text-privacy-contact-name">Fritz Müller</p>
                <p className="text-sm text-muted-foreground" data-testid="text-privacy-contact-email">
                  E-Mail: datenschutz@gaertnerei-fritz.de
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}