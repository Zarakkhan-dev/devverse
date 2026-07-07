import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import connectDB from '@/db/config';
import EmailTemplate from '@/db/models/EmailTemplate';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'devverse-secret-key-change-in-production'
);

async function verifyAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return false;
  try { await jwtVerify(token, JWT_SECRET); return true; }
  catch { return false; }
}

const defaultTemplates = [
  {
    name: 'Admin Notification',
    subject: 'New Contact Inquiry from <%= name %>',
    type: 'admin-notification' as const,
    content: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background: #f4f4f8; }
    .container { max-width: 600px; margin: 40px auto; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.1); }
    .header { background: linear-gradient(135deg, #0EA5E9, #38BDF8); color: white; padding: 32px 40px; }
    .header h2 { margin: 0; font-size: 22px; }
    .header p { margin: 6px 0 0; opacity: 0.9; font-size: 14px; }
    .content { background: white; padding: 32px 40px; }
    .label { font-size: 12px; font-weight: 700; color: #0EA5E9; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
    .value { margin-bottom: 20px; font-size: 15px; color: #1a1a2e; }
    .message-box { background: #f8fafc; padding: 16px 20px; border-radius: 10px; border-left: 4px solid #0EA5E9; margin-bottom: 20px; font-size: 14px; color: #334155; line-height: 1.7; }
    .footer-text { color: #94a3b8; font-size: 12px; margin-top: 24px; text-align: center; }
    .badge { display: inline-block; background: #0EA5E9; color: white; font-size: 11px; padding: 2px 10px; border-radius: 20px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header"><span class="badge">New Inquiry</span><h2>Contact Form Submission</h2><p><%= companyName %></p></div>
    <div class="content">
      <div class="label">Name</div><div class="value"><%= name %></div>
      <div class="label">Email</div><div class="value"><a href="mailto:<%= email %>" style="color:#0EA5E9;"><%= email %></a></div>
      <div class="label">Message</div><div class="message-box"><%- message.replace(/\\n/g, '<br>') %></div>
      <div style="margin-top:28px; padding-top:20px; border-top:1px solid #e2e8f0;">
        <table style="width:100%; font-size:13px; color:#64748b;">
          <tr><td style="padding:4px 0;">Received</td><td style="text-align:right; font-weight:600; color:#1a1a2e;"><%= receivedAt %></td></tr>
          <tr><td style="padding:4px 0;">Source</td><td style="text-align:right; font-weight:600; color:#1a1a2e;">Contact Form</td></tr>
        </table>
      </div>
      <div class="footer-text"><p>This email was sent from the contact form on <a href="<%= siteUrl %>" style="color:#0EA5E9;"><%= siteUrl %></a></p></div>
    </div>
  </div>
</body>
</html>`,
    isActive: true,
  },
  {
    name: 'User Confirmation',
    subject: 'Thank you for contacting <%= companyName %>',
    type: 'user-confirmation' as const,
    content: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background: #f4f4f8; }
    .container { max-width: 600px; margin: 40px auto; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.1); }
    .header { background: linear-gradient(135deg, #0EA5E9, #38BDF8); color: white; padding: 40px; text-align: center; }
    .header .icon { font-size: 48px; margin-bottom: 12px; display: block; }
    .header h2 { margin: 0; font-size: 24px; }
    .header p { margin: 8px 0 0; opacity: 0.9; font-size: 15px; }
    .content { background: white; padding: 40px; }
    .content p { font-size: 15px; color: #334155; margin: 0 0 16px; }
    .button { display: inline-block; background: linear-gradient(135deg, #0EA5E9, #38BDF8); color: white; padding: 14px 36px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 14px; margin: 8px 0 16px; }
    .divider { height: 1px; background: #e2e8f0; margin: 24px 0; }
    .details { background: #f8fafc; border-radius: 12px; padding: 20px; margin: 16px 0; }
    .footer { text-align: center; padding: 24px 40px; background: #f8fafc; }
    .footer p { color: #94a3b8; font-size: 12px; margin: 4px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header"><span class="icon">&#10003;</span><h2>Thank You, <%= name %>!</h2><p>Your message has been received</p></div>
    <div class="content">
      <p>We appreciate you reaching out to <strong><%= companyName %></strong>.</p>
      <p>Our team has received your inquiry and will review it shortly. We typically respond within <strong>24-48 hours</strong>.</p>
      <div class="details">
        <p style="margin:0 0 8px;"><strong>What happens next?</strong></p>
        <p style="margin:0 0 4px; font-size:14px; color:#475569;">1. Our team reviews your message</p>
        <p style="margin:0 0 4px; font-size:14px; color:#475569;">2. We evaluate your requirements</p>
        <p style="margin:0; font-size:14px; color:#475569;">3. A team member reaches out to you</p>
      </div>
      <p>If your matter is urgent, please reply to this email or contact us directly through our website.</p>
      <div style="text-align:center;"><a href="<%= siteUrl %>" class="button">Visit Our Website</a></div>
      <div class="divider"></div>
      <p style="font-size:13px; color:#64748b; text-align:center;">This is an automated confirmation. Please do not reply directly to this email.</p>
    </div>
    <div class="footer">
      <p><strong><%= companyName %></strong></p>
      <p>Building Innovative Digital Solutions</p>
      <p>&copy; 2026 <%= companyName %>. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`,
    isActive: true,
  },
];

async function seedDefaults() {
  await connectDB();
  const count = await EmailTemplate.countDocuments();
  if (count === 0) {
    await EmailTemplate.insertMany(defaultTemplates);
  }
}

export async function GET() {
  try {
    await connectDB();
    await seedDefaults();
    const templates = await EmailTemplate.find().sort({ type: 1, name: 1 });
    return NextResponse.json({ templates }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { name, subject, content, type, isActive } = await request.json();
    if (!name || !subject || !content || !type) {
      return NextResponse.json({ error: 'Name, subject, content, and type are required' }, { status: 400 });
    }
    const template = new EmailTemplate({ name, subject, content, type, isActive });
    await template.save();
    return NextResponse.json({ template, message: 'Template created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create template' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();
    if (!id) return NextResponse.json({ error: 'Template ID required' }, { status: 400 });
    body.updatedAt = new Date();
    const template = await EmailTemplate.findByIdAndUpdate(id, body, { new: true });
    if (!template) return NextResponse.json({ error: 'Template not found' }, { status: 404 });
    return NextResponse.json({ template, message: 'Template updated' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to update template' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Template ID required' }, { status: 400 });
    await EmailTemplate.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Template deleted' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to delete template' }, { status: 500 });
  }
}
