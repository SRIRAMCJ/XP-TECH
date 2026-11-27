import { NextResponse } from 'next/server';
import { xpDataStore } from '@/lib/data';

export async function GET(req: Request) {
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
