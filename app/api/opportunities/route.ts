import { NextResponse } from 'next/server';
import { xpDataStore } from '@/lib/data';
import { rateLimiter, getClientIp } from '@/lib/rate-limiter';
import { OpportunitySchema } from '@/lib/validators';
import { sanitizeObject } from '@/lib/security';

export async function GET(req: Request) {
  const ip = getClientIp(req);
  const rate = rateLimiter.check(`opps-get-${ip}`, 100);
  if (!rate.success) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const remote = searchParams.get('remote');
  const query = searchParams.get('q')?.toLowerCase();

  let items = xpDataStore.getOpportunities();

  if (type && type !== 'ALL') {
    items = items.filter((o) => o.type.toUpperCase() === type.toUpperCase());
  }

  if (remote === 'true') {
    items = items.filter((o) => o.isRemote);
  }

  if (query) {
    items = items.filter(
      (o) =>
        o.title.toLowerCase().includes(query) ||
        o.company.toLowerCase().includes(query) ||
        o.location.toLowerCase().includes(query) ||
        o.tags.some((t) => t.toLowerCase().includes(query)) ||
        o.description.toLowerCase().includes(query)
    );
  }

  return NextResponse.json({
    opportunities: items,
    total: items.length,
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rate = rateLimiter.check(`opps-post-${ip}`, 15);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  }

  try {
    const rawBody = await req.json();
    const cleanBody = sanitizeObject(rawBody);
    const parsed = OpportunitySchema.parse(cleanBody);

    const created = xpDataStore.addOpportunity({
      title: parsed.title,
      company: parsed.company,
      type: parsed.type,
      location: parsed.location,
      isRemote: parsed.isRemote,
      compensation: parsed.compensation,
      description: parsed.description,
      requirements: parsed.requirements,
      tags: parsed.tags,
      applyUrlOrEmail: parsed.applyUrlOrEmail,
      postedByName: parsed.postedByName,
    });

    console.log(`[OPPORTUNITY-POSTED] "${parsed.title}" by ${parsed.postedByName} at ${parsed.company}`);

    return NextResponse.json(
      {
        success: true,
        message: 'Opportunity successfully posted and live on the XP-Tech board.',
        opportunity: created,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid opportunity payload';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
