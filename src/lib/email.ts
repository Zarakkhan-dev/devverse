import nodemailer from 'nodemailer';
import ejs from 'ejs';
import path from 'path';
import connectDB from '@/db/config';
import EmailTemplate from '@/db/models/EmailTemplate';
import SiteInfo from '@/db/models/SiteInfo';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const fileFallbacks: Record<string, string> = {
  'admin-notification': 'admin-notification.ejs',
  'user-confirmation': 'user-confirmation.ejs',
};

async function getSiteUrl(): Promise<string> {
  try {
    await connectDB();
    const info = await SiteInfo.findOne();
    return info?.siteUrl || 'https://devverseit.com';
  } catch {
    return 'https://devverseit.com';
  }
}

async function getCompanyName(): Promise<string> {
  try {
    await connectDB();
    const info = await SiteInfo.findOne();
    return info?.companyName || 'Devverse IT Solution';
  } catch {
    return 'Devverse IT Solution';
  }
}

async function loadTemplate(type: string, vars: Record<string, any>) {
  const companyName = await getCompanyName();
  const siteUrl = await getSiteUrl();
  const allVars = { ...vars, companyName, siteUrl };

  try {
    await connectDB();
    const tmpl = await EmailTemplate.findOne({ type, isActive: true }).sort({ updatedAt: -1 });
    if (tmpl) {
      const subject = ejs.render(tmpl.subject, allVars);
      const html = ejs.render(tmpl.content, allVars);
      return { subject, html };
    }
  } catch {}

  const file = fileFallbacks[type];
  if (file) {
    const fallbackSubject = type === 'admin-notification'
      ? `New Contact Inquiry from ${vars.name || ''}`
      : `Thank you for contacting ${companyName}`;
    const html = await ejs.renderFile(path.join(process.cwd(), 'templates', file), allVars);
    return { subject: fallbackSubject, html };
  }
  return null;
}

export async function sendContactAdminEmail(name: string, email: string, message: string) {
  const adminEmail = process.env.EMAIL_USER;
  const vars = {
    name, email, message,
    receivedAt: new Date().toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
  };
  const tmpl = await loadTemplate('admin-notification', vars);
  if (!tmpl) return;
  return transporter.sendMail({
    from: `"${process.env.EMAIL_FROM_NAME || 'Devverse IT'}" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: tmpl.subject,
    html: tmpl.html,
  });
}

export async function sendUserConfirmationEmail(name: string, email: string) {
  const vars = { name };
  const tmpl = await loadTemplate('user-confirmation', vars);
  if (!tmpl) return;
  return transporter.sendMail({
    from: `"${process.env.EMAIL_FROM_NAME || 'Devverse IT'}" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: tmpl.subject,
    html: tmpl.html,
  });
}
