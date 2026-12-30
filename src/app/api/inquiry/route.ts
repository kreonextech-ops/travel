import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface InquiryPayload {
  name?: string;
  phone?: string;
  region?: string;
  month?: string;
  notes?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = body.name?.trim() || '';
    const phone = body.phone?.trim() || '';
    const region = body.region?.trim() || 'Not specified';
    const month = body.month?.trim() || 'Not specified';
    const notes = body.notes?.trim() || 'None';

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone number are required.' },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE !== 'false' && port === 465;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const toEmail = process.env.INQUIRY_TO_EMAIL || user;

    if (!user || !pass || !toEmail) {
      return NextResponse.json(
        {
          error:
            'Email service is not configured yet. Please set SMTP_USER, SMTP_PASS, and INQUIRY_TO_EMAIL in .env.local.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Destination Packers Website" <${user}>`,
      to: toEmail,
      subject: `New Trip Inquiry from ${name} (${region})`,
      text: [
        'New Trip Inquiry — Destination Packers',
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Preferred Circuit: ${region}`,
        `Travel Window: ${month}`,
        `Notes: ${notes}`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #14231C;">
          <h2 style="color: #EA580C; margin-bottom: 12px;">New Trip Inquiry — Destination Packers</h2>
          <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
            <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Phone / WhatsApp:</td><td>${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Preferred Circuit:</td><td>${escapeHtml(region)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Travel Window:</td><td>${escapeHtml(month)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Notes:</td><td>${escapeHtml(notes)}</td></tr>
          </table>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Inquiry email error:', err);
    return NextResponse.json(
      { error: 'Failed to send inquiry email. Please try WhatsApp or call us directly.' },
      { status: 500 }
    );
  }
}
