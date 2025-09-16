import Contact from "@/components/Contact";
import { useEffect } from "react";

export default function KontaktPage() {
  useEffect(() => {
    document.title = "Kontakt | Gärtnerei Fritz";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Kontaktieren Sie die Gärtnerei Fritz - Telefon, E-Mail, Adresse und Kontaktformular für Ihre Gartenfragen und Beratungsanfragen.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Contact />
    </div>
  );
}