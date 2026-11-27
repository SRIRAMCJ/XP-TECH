import { NextResponse } from 'next/server';
import { xpDataStore } from '@/lib/data';
import { rateLimiter, getClientIp } from '@/lib/rate-limiter';
import { sanitizeObject, validateAdminAuth } from '@/lib/security';

export async function GET(req: Request) {
  const ip = getClientIp(req);
  const rate = rateLimiter.check(`events-get-${ip}`, 100);
  if (!rate.success) {
    return NextResponse.json(
      { error: 'Too many requests. Please slow down.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');
  const status = searchParams.get('status');
  const query = searchParams.get('q')?.toLowerCase();

  let events = xpDataStore.getEvents();

  if (category && category !== 'ALL') {
    events = events.filter((e) => e.category.toUpperCase() === category.toUpperCase());
  }

  if (status && status !== 'ALL') {
    events = events.filter((e) => e.status.toUpperCase() === status.toUpperCase());
  }

  if (query) {
    events = events.filter(
      (e) =>
        e.title.toLowerCase().includes(query) ||
        e.description.toLowerCase().includes(query) ||
        e.location.toLowerCase().includes(query) ||
        e.tags.some((t) => t.toLowerCase().includes(query))
    );
  }

  return NextResponse.json({
    events,
    total: events.length,
  });
}

export async function POST(req: Request) {
  if (!validateAdminAuth(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Only XP-Tech organizers may publish official events.' },
      { status: 401 }
    );
  }

  const ip = getClientIp(req);
  const rate = rateLimiter.check(`events-post-${ip}`, 20);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  }

  try {
    const rawBody = await req.json();
    const cleanBody = sanitizeObject(rawBody);

    if (!cleanBody.title || !cleanBody.date || !cleanBody.category) {
      return NextResponse.json({ error: 'Missing required event fields' }, { status: 400 });
    }

    const created = xpDataStore.addEvent({
      slug: cleanBody.slug || cleanBody.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: cleanBody.title,
      description: cleanBody.description || '',
      longDescription: cleanBody.longDescription,
      category: cleanBody.category,
      date: cleanBody.date,
      time: cleanBody.time || '6:00 PM IST',
      location: cleanBody.location || 'Chennai, India',
      isVirtual: Boolean(cleanBody.isVirtual),
      virtualLink: cleanBody.virtualLink,
      capacity: cleanBody.capacity || 100,
      coverImage: cleanBody.coverImage || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      speakers: cleanBody.speakers || [],
      status: 'UPCOMING',
      tags: cleanBody.tags || ['Community', 'Tech'],
    });

    return NextResponse.json({ success: true, event: created }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid request payload';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
