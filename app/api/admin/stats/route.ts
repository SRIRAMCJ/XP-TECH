import { NextResponse } from 'next/server';
import { xpDataStore } from '@/lib/data';
import { validateAdminAuth } from '@/lib/security';

export async function GET(req: Request) {
  if (!validateAdminAuth(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Admin credentials required to access metrics.' },
      { status: 401 }
    );
  }

  const stats = xpDataStore.getStats();
  const recentRsvps = xpDataStore.getRsvps().slice(0, 10);
  const recentMembers = xpDataStore.getCommunityMembers().slice(0, 10);
  const recentInquiries = xpDataStore.getContactMessages().slice(0, 10);

  return NextResponse.json({
    stats,
    recentRsvps,
    recentMembers,
    recentInquiries,
  });
}
