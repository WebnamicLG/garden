import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import { sendContactFormEmail } from "./sendgrid";
import { fromZodError } from "zod-validation-error";
import { uploadSingle, uploadMultiple } from "./upload";
import { cloudinary, uploadImage, getOptimizedUrl, deleteImage } from "./cloudinary";
import { Readable } from "stream";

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

  // Image upload endpoint (single image) - DISABLED for security
  // TODO: Enable with proper authentication in production
  app.post("/api/upload/image", (req, res) => {
    res.status(503).json({ 
      message: "Upload-Funktionalität ist derzeit deaktiviert. Kontaktieren Sie den Administrator." 
    });
  });
  
  // DEVELOPMENT ONLY - Environment secured
  if (process.env.NODE_ENV === 'development') {
    app.post("/api/dev/upload/image", uploadSingle, async (req, res) => {
      try {
        if (!req.file) {
          return res.status(400).json({ message: "Keine Datei hochgeladen" });
        }

      // Convert buffer to stream for Cloudinary upload
      const stream = Readable.from(req.file.buffer);
      
      // Upload to Cloudinary using stream
      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: 'image',
            folder: 'gaertnerei-fritz', // Organize uploads in a folder
            use_filename: true,
            unique_filename: false, // Keep consistent naming
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.pipe(uploadStream);
      });

      res.status(200).json({
        message: "Bild erfolgreich hochgeladen",
        url: (uploadResult as any).secure_url,
        publicId: (uploadResult as any).public_id,
      });

    } catch (error) {
      console.error("Image upload error:", error);
      res.status(500).json({ 
        message: "Fehler beim Hochladen des Bildes" 
      });
    }
    });

  // Multiple images upload endpoint - DISABLED for security  
  // TODO: Enable with proper authentication in production
  app.post("/api/upload/images", (req, res) => {
    res.status(503).json({ 
      message: "Upload-Funktionalität ist derzeit deaktiviert. Kontaktieren Sie den Administrator." 
    });
  });

    app.post("/api/dev/upload/images", uploadMultiple, async (req, res) => {
    try {
      if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
        return res.status(400).json({ message: "Keine Dateien hochgeladen" });
      }

      const uploadPromises = req.files.map(async (file) => {
        const stream = Readable.from(file.buffer);
        
        return new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              resource_type: 'image',
              folder: 'gaertnerei-fritz',
              use_filename: true,
              unique_filename: false, // Keep consistent naming
            },
            (error, result) => {
              if (error) reject(error);
              else resolve({
                url: result?.secure_url,
                publicId: result?.public_id,
                originalName: file.originalname,
              });
            }
          );
          stream.pipe(uploadStream);
        });
      });

      const results = await Promise.all(uploadPromises);

      res.status(200).json({
        message: `${results.length} Bilder erfolgreich hochgeladen`,
        images: results,
      });

    } catch (error) {
      console.error("Multiple images upload error:", error);
      res.status(500).json({ 
        message: "Fehler beim Hochladen der Bilder" 
      });
    }
    });
  } // End development-only endpoints

  // Get optimized image URL endpoint
  app.post("/api/images/optimize", (req, res) => {
    try {
      const { publicId, width, height, crop, quality } = req.body;
      
      if (!publicId) {
        return res.status(400).json({ message: "Public ID ist erforderlich" });
      }

      const optimizedUrl = getOptimizedUrl(publicId, {
        width,
        height,
        crop,
        quality,
      });

      res.status(200).json({
        optimizedUrl,
        publicId,
      });

    } catch (error) {
      console.error("Image optimization error:", error);
      res.status(500).json({ 
        message: "Fehler bei der Bildoptimierung" 
      });
    }
  });

  // Delete image endpoint - REMOVED for security
  // Deleting images should be done through admin interface with proper authentication
  // app.delete("/api/images/:publicId", ...) - DISABLED

  const httpServer = createServer(app);

  return httpServer;
}
