import { NextResponse } from 'next/server';
import { z } from 'zod';
import { xpDataStore } from '@/lib/data';
import { rateLimiter, getClientIp } from '@/lib/rate-limiter';
import { JoinCommunitySchema } from '@/lib/validators';
import { sanitizeObject, validateHoneypot, validateAdminAuth } from '@/lib/security';
import { dispatchJoinIntegration } from '@/lib/integrations';

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rate = rateLimiter.check(`join-post-${ip}`, 5);
  if (!rate.success) {
    return NextResponse.json(
      { error: 'Too many registration requests. Please wait a moment.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const rawBody = await req.json();

    if (!validateHoneypot(rawBody._honeypot)) {
      return NextResponse.json({ error: 'Automated request rejected' }, { status: 400 });
    }

    // Auto-normalize URLs if user forgot http(s)://
    if (rawBody.linkedinUrl && typeof rawBody.linkedinUrl === 'string' && rawBody.linkedinUrl.trim()) {
      const trimmed = rawBody.linkedinUrl.trim();
      if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
        rawBody.linkedinUrl = 'https://' + trimmed;
      }
    }
    if (rawBody.githubUrl && typeof rawBody.githubUrl === 'string' && rawBody.githubUrl.trim()) {
      const trimmed = rawBody.githubUrl.trim();
      if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
        rawBody.githubUrl = 'https://' + trimmed;
      }
    }

    const cleanBody = sanitizeObject(rawBody);
    const parsed = JoinCommunitySchema.parse(cleanBody);

    // Check if already registered
    const existing = xpDataStore.getCommunityMembers().find(
      (m) => m.email.toLowerCase() === parsed.email.toLowerCase()
    );
    if (existing) {
      return NextResponse.json(
        { error: 'This email is already part of the XP-Tech Community! Check your inbox or reach out on Instagram/LinkedIn.' },
        { status: 400 }
      );
    }

    const member = xpDataStore.addCommunityMember({
      fullName: parsed.fullName,
      email: parsed.email,
      roleInTech: parsed.roleInTech,
      currentRoleOrCollege: parsed.currentRoleOrCollege,
      location: parsed.location,
      interests: parsed.interests,
      linkedinUrl: parsed.linkedinUrl,
      githubUrl: parsed.githubUrl,
      portfolioUrl: parsed.portfolioUrl,
      whyJoin: parsed.whyJoin,
    });

    // Trigger Multi-Channel Integrations: Direct Email to xperttech.us@gmail.com + Google Sheet append
    await dispatchJoinIntegration({
      fullName: parsed.fullName,
      email: parsed.email,
      roleInTech: parsed.roleInTech,
      currentRoleOrCollege: parsed.currentRoleOrCollege,
      location: parsed.location,
      interests: parsed.interests,
      linkedinUrl: parsed.linkedinUrl,
      githubUrl: parsed.githubUrl,
      portfolioUrl: parsed.portfolioUrl,
      whyJoin: parsed.whyJoin,
    });

    return NextResponse.json(
      {
        success: true,
        message: `Welcome to XP-Tech, ${parsed.fullName}! Your membership is activated. Check ${parsed.email} for your onboarding kit and community access links.`,
        memberId: member.id,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      const firstIssue = err.errors[0];
      const cleanMsg = firstIssue?.message || 'Please check your form entries.';
      return NextResponse.json({ error: cleanMsg }, { status: 400 });
    }
    const message = err instanceof Error ? err.message : 'Invalid onboarding data';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(req: Request) {
  if (!validateAdminAuth(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Admin credentials required to view member roster.' },
      { status: 401 }
    );
  }
  const members = xpDataStore.getCommunityMembers();
  return NextResponse.json({
    total: members.length,
    members,
  });
}
