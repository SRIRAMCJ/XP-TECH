import { NextResponse } from 'next/server';
import { xpDataStore } from '@/lib/data';
import { rateLimiter, getClientIp } from '@/lib/rate-limiter';
import { RsvpSchema } from '@/lib/validators';
import { sanitizeObject, validateHoneypot } from '@/lib/security';

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const ip = getClientIp(req);
  const rate = rateLimiter.check(`rsvp-${ip}`, 15);
  if (!rate.success) {
    return NextResponse.json(
      { error: 'Too many RSVP attempts. Please wait a few moments.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const rawBody = await req.json();
    const eventId = params.id;

    // Validate honeypot spam protection
    if (!validateHoneypot(rawBody._honeypot)) {
      return NextResponse.json({ error: 'Automated submission blocked' }, { status: 400 });
    }

    const cleanBody = sanitizeObject({ ...rawBody, eventId });
    const parsed = RsvpSchema.parse(cleanBody);

    const event = xpDataStore.getEventBySlug(eventId);
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    if (event.rsvpsCount >= event.capacity) {
      return NextResponse.json(
        { error: 'This event has reached full capacity. Join our Discord for waitlist announcements.' },
        { status: 409 }
      );
    }

    // Check duplicate RSVP by email
    const existing = xpDataStore.getRsvpsByEvent(event.id).find(
      (r) => r.attendeeEmail.toLowerCase() === parsed.attendeeEmail.toLowerCase()
    );
    if (existing) {
      return NextResponse.json(
        { error: 'You are already registered for this event with this email address.' },
        { status: 400 }
      );
    }

    const rsvpRecord = xpDataStore.addRsvp({
      eventId: event.id,
      eventTitle: event.title,
      attendeeName: parsed.attendeeName,
      attendeeEmail: parsed.attendeeEmail,
      roleInTech: parsed.roleInTech,
      linkedinOrGithub: parsed.linkedinOrGithub,
      notes: parsed.notes,
    });

    // In production, dispatch confirmation email via Resend to attendeeEmail & notify xperttech.us@gmail.com
    console.log(`[RSVP-CONFIRMATION] Event: "${event.title}", Attendee: ${parsed.attendeeName} <${parsed.attendeeEmail}>. Logged.`);

    return NextResponse.json({
      success: true,
      message: `RSVP Confirmed for ${event.title}! A confirmation has been generated for ${parsed.attendeeEmail}.`,
      rsvp: rsvpRecord,
      updatedAttendeeCount: event.rsvpsCount,
    }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid RSVP data';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const event = xpDataStore.getEventBySlug(params.id);
  if (!event) {
    return NextResponse.json({ error: 'Event not found' }, { status: 404 });
  }

  const rsvps = xpDataStore.getRsvpsByEvent(event.id);
  return NextResponse.json({
    eventId: event.id,
    eventTitle: event.title,
    capacity: event.capacity,
    confirmedCount: event.rsvpsCount,
    remainingSpots: Math.max(0, event.capacity - event.rsvpsCount),
    rsvps,
  });
}
