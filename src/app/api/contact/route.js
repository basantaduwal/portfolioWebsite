import { NextResponse } from 'next/server';
import { PROFILE } from '../../../data/portfolioData';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message =
      typeof body?.message === 'string' ? body.message.trim() : '';
    const website =
      typeof body?.website === 'string' ? body.website.trim() : '';

    // Silently ignore automated spam filling the hidden honeypot field
    if (website) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    if (!name || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid name.' },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 180) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || message.length > 4000) {
      return NextResponse.json(
        { ok: false, error: 'Please include a message under 4,000 characters.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          ok: false,
          fallback: 'mailto',
          error: 'Direct email transport is not configured yet.',
        },
        { status: 503 }
      );
    }

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [PROFILE.email],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          fallback: 'mailto',
          error: 'Unable to deliver via server right now.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
