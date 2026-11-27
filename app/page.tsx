import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { FourPillars } from '@/components/home/FourPillars';
import { WhatWeDoGrid } from '@/components/home/WhatWeDoGrid';
import { UpcomingEventsTeaser } from '@/components/home/UpcomingEventsTeaser';
import { FoundersSection } from '@/components/home/FoundersSection';
import { SocialFeedSection } from '@/components/home/SocialFeedSection';
import { CtaBanner } from '@/components/home/CtaBanner';

export const metadata = {
  title: 'XP-Tech | Where Tech Meets People | XperienceTechCommunity',
  description:
    'A global tech community for students, founders, professionals and startups to connect, build and grow together. Chennai-rooted, globally growing.',
};

export default function HomePage() {
  return (
    <main className="flex flex-col w-full">
      {/* 1. Hero Section with dynamic brand card and logo */}
      <HeroSection />

      {/* 2. Four Pillars ("Why XP-Tech": People, Learning, Opportunities, Growth) */}
      <FourPillars />

      {/* 3. What We Do Grid (Initiative highlights) */}
      <WhatWeDoGrid />

      {/* 4. Upcoming Events Teaser with RSVP Flow */}
      <UpcomingEventsTeaser />

      {/* 5. Founders Spotlight (Febin Prince & Sriram V) & Vision Statement */}
      <FoundersSection />

      {/* 6. Live Social Feed & Channel Connections (Instagram & LinkedIn) */}
      <SocialFeedSection />

      {/* 7. Bottom Call-To-Action Banner */}
      <CtaBanner />
    </main>
  );
}
