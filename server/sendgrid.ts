import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable not set - email functionality will be disabled");
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn("Cannot send email: SENDGRID_API_KEY not configured");
    return false;
  }
  
  try {
    const emailData: any = {
      to: params.to,
      from: params.from,
      subject: params.subject,
    };
    
    if (params.text) emailData.text = params.text;
    if (params.html) emailData.html = params.html;
    
    await mailService.send(emailData);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendContactFormEmail(
  formData: ContactFormData,
  businessEmail: string
): Promise<boolean> {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Neue Kontaktanfrage - Grüne Oase</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 20px; background-color: #f9f9f9; }
        .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background-color: #2d5016; color: white; padding: 20px; border-radius: 8px 8px 0 0; margin: -30px -30px 30px -30px; }
        .header h1 { margin: 0; font-size: 24px; }
        .field { margin-bottom: 20px; }
        .field-label { font-weight: bold; color: #2d5016; margin-bottom: 5px; }
        .field-value { background-color: #f8f9fa; padding: 10px; border-radius: 4px; border-left: 4px solid #2d5016; }
        .message-field { background-color: #f8f9fa; padding: 15px; border-radius: 4px; border-left: 4px solid #2d5016; white-space: pre-wrap; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 14px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🌿 Neue Kontaktanfrage</h1>
          <p style="margin: 10px 0 0 0; opacity: 0.9;">Grüne Oase Gartenzentrum</p>
        </div>
        
        <div class="field">
          <div class="field-label">📧 Betreff:</div>
          <div class="field-value">${formData.subject || 'Allgemeine Anfrage'}</div>
        </div>
        
        <div class="field">
          <div class="field-label">👤 Name:</div>
          <div class="field-value">${formData.name}</div>
        </div>
        
        <div class="field">
          <div class="field-label">✉️ E-Mail:</div>
          <div class="field-value"><a href="mailto:${formData.email}" style="color: #2d5016;">${formData.email}</a></div>
        </div>
        
        ${formData.phone ? `
        <div class="field">
          <div class="field-label">📞 Telefon:</div>
          <div class="field-value"><a href="tel:${formData.phone}" style="color: #2d5016;">${formData.phone}</a></div>
        </div>
        ` : ''}
        
        <div class="field">
          <div class="field-label">💬 Nachricht:</div>
          <div class="message-field">${formData.message}</div>
        </div>
        
        <div class="footer">
          <p><strong>Nächste Schritte:</strong></p>
          <ul>
            <li>Antworten Sie direkt auf diese E-Mail oder</li>
            <li>Rufen Sie ${formData.phone ? 'unter der angegebenen Nummer ' : 'den Kunden '}an: ${formData.phone || formData.email}</li>
            <li>Bearbeitungszeit: Binnen 24 Stunden</li>
          </ul>
          <p style="margin-top: 20px; font-style: italic;">Diese E-Mail wurde automatisch über das Kontaktformular der Website generiert.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const textContent = `
Neue Kontaktanfrage - Grüne Oase Gartenzentrum

Betreff: ${formData.subject || 'Allgemeine Anfrage'}
Name: ${formData.name}
E-Mail: ${formData.email}
${formData.phone ? `Telefon: ${formData.phone}` : ''}

Nachricht:
${formData.message}

---
Bitte antworten Sie dem Kunden innerhalb von 24 Stunden.
Diese E-Mail wurde automatisch über das Kontaktformular generiert.
  `;

  return await sendEmail({
    to: businessEmail,
    from: formData.email,
    subject: `Kontaktanfrage: ${formData.subject || ('Neue Anfrage von ' + formData.name)}`,
    text: textContent,
    html: htmlContent,
  });
}