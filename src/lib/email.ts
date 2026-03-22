import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendContactAdminEmail(name: string, email: string, message: string) {
  const adminEmail = process.env.EMAIL_USER;
  
  const mailOptions = {
    from: `"${process.env.EMAIL_FROM_NAME || 'Devverse IT'}" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: `New Contact Inquiry from ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #a855f7, #ec4899); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px; }
          .label { font-weight: bold; color: #a855f7; }
          .value { margin-bottom: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2 style="margin: 0;">📬 New Contact Inquiry</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Devverse IT Solutions</p>
          </div>
          <div class="content">
            <p><span class="label">Name:</span> ${name}</p>
            <p><span class="label">Email:</span> <a href="mailto:${email}">${email}</a></p>
            <p><span class="label">Message:</span></p>
            <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #a855f7;">
              ${message.replace(/\n/g, '<br>')}
            </div>
            <p style="margin-top: 20px; color: #666; font-size: 12px;">
              Received at: ${new Date().toLocaleString()}
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  return transporter.sendMail(mailOptions);
}

export async function sendUserConfirmationEmail(name: string, email: string) {
  const mailOptions = {
    from: `"${process.env.EMAIL_FROM_NAME || 'Devverse IT'}" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Thank you for contacting Devverse IT Solutions',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #a855f7, #ec4899); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .success-icon { font-size: 48px; margin-bottom: 10px; }
          .button { display: inline-block; background: linear-gradient(135deg, #a855f7, #ec4899); color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="success-icon">✅</div>
            <h2 style="margin: 0;">Thank You, ${name}!</h2>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Your message has been received</p>
          </div>
          <div class="content">
            <p>We appreciate you reaching out to <strong>Devverse IT Solutions</strong>.</p>
            <p>Our team has received your inquiry and will review it shortly. We typically respond within 24-48 hours.</p>
            <p>If your matter is urgent, please feel free to reply to this email or call us directly.</p>
            <div style="text-align: center;">
              <a href="https://devverseit.com" class="button">Visit Our Website</a>
            </div>
          </div>
          <div class="footer">
            <p>Best regards,<br>The Devverse IT Solutions Team</p>
            <p>🚀 Building Innovative Solutions</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  return transporter.sendMail(mailOptions);
}