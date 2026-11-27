import { NextResponse } from 'next/server';
import { z } from 'zod';
import { xpDataStore } from '@/lib/data';
import { rateLimiter, getClientIp } from '@/lib/rate-limiter';
import { ContactFormSchema } from '@/lib/validators';
import { sanitizeObject, validateHoneypot, validateAdminAuth } from '@/lib/security';
import { dispatchContactIntegration } from '@/lib/integrations';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  // Stricter rate limit on public contact form: 5 submissions per minute per IP
  const rate = rateLimiter.check(`contact-post-${ip}`, 5);
  if (!rate.success) {
    return NextResponse.json(
      { error: 'Too many contact requests from your IP. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const rawBody = await req.json();

    // Check honeypot field for bot suppression
    if (!validateHoneypot(rawBody._honeypot)) {
      console.warn(`[BOT-BLOCKED] Honeypot triggered from IP ${ip}`);
      return NextResponse.json({ error: 'Automated submission detected.' }, { status: 400 });
    }

    const cleanBody = sanitizeObject(rawBody);
    const parsed = ContactFormSchema.parse(cleanBody);

    // Save message into persistent repository
    const savedMsg = xpDataStore.addContactMessage({
      name: parsed.name,
      email: parsed.email,
      subject: parsed.subject,
      message: parsed.message,
    });

    // Trigger Multi-Channel Integrations: Direct Email to xperttech.us@gmail.com + Google Sheet append
    await dispatchContactIntegration({
      name: parsed.name,
      email: parsed.email,
      subject: parsed.subject,
      message: parsed.message,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your message has been securely delivered to xperttech.us@gmail.com. Our team will get back to you within 24 hours.',
        inquiryId: savedMsg.id,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      const firstIssue = err.errors[0];
      const cleanMsg = firstIssue?.message || 'Please check your form entries.';
      return NextResponse.json({ error: cleanMsg }, { status: 400 });
    }
    const message = err instanceof Error ? err.message : 'Invalid contact submission';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(req: Request) {
  if (!validateAdminAuth(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Admin credentials required to view inquiries.' },
      { status: 401 }
    );
  }
  const messages = xpDataStore.getContactMessages();
  return NextResponse.json({
    total: messages.length,
    messages,
  });
}
