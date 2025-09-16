import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { sendContactFormEmail } from "./sendgrid";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Google Maps API key endpoint
  app.get("/api/maps/config", (req, res) => {
    const apiKey = process.env.GOOGLE_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({ error: 'Google Maps API key not configured' });
    }
    
    res.json({ apiKey });
  });

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validationResult = contactFormSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const validationError = fromZodError(validationResult.error);
        return res.status(400).json({ 
          message: "Ungültige Eingabedaten", 
          errors: validationError.details 
        });
      }

      const formData = validationResult.data;
      
      // Business email - in production this should come from environment variables
      const businessEmail = "info@gruene-oase.de"; // This would be configurable
      
      // Send email using SendGrid
      const emailSent = await sendContactFormEmail(formData, businessEmail);
      
      if (!emailSent) {
        return res.status(500).json({ 
          message: "E-Mail konnte nicht gesendet werden. Bitte versuchen Sie es später erneut." 
        });
      }

      // Return success response
      res.status(200).json({ 
        message: "Vielen Dank für Ihre Nachricht! Wir melden uns binnen 24 Stunden bei Ihnen.",
        success: true 
      });

    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ 
        message: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es später erneut." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
