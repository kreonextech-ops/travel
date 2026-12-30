import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface MemoryPayload {
  name?: string;
  trip?: string;
  rating?: number;
  experience?: string;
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
    const body = (await request.json()) as MemoryPayload;
    const name = body.name?.trim() || '';
    const trip = body.trip?.trim() || 'Not specified';
    const experience = body.experience?.trim() || '';
    const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

    if (!name || !experience) {
      return NextResponse.json(
        { error: 'Please enter your name and your travel experience.' },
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

    const starsText = '★'.repeat(rating) + '☆'.repeat(5 - rating);

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Destination Packers Website" <${user}>`,
      to: toEmail,
      subject: `New Guest Memory (${rating}/5 ★) from ${name}`,
      text: [
        'New Guest Memory — Destination Packers',
        `Name: ${name}`,
        `Trip / Place: ${trip}`,
        `Rating: ${starsText} (${rating}/5)`,
        `Experience: ${experience}`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #14231C;">
          <h2 style="color: #EA580C; margin-bottom: 12px;">New Guest Memory — Destination Packers</h2>
          <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
            <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Trip / Place:</td><td>${escapeHtml(trip)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Rating:</td><td style="color: #D97706; font-size: 16px;">${starsText} (${rating}/5)</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold; vertical-align: top;">Experience:</td><td>${escapeHtml(experience)}</td></tr>
          </table>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Memory email error:', err);
    return NextResponse.json(
      { error: 'Failed to submit your memory. Please try again.' },
      { status: 500 }
    );
  }
}
