import React from 'react';
import { InitiativesGrid } from '@/components/what-we-do/InitiativesGrid';
import { Badge } from '@/components/ui/Badge';
import { Sparkles } from 'lucide-react';

export const metadata = {
  title: 'What We Do | 14 Core Initiatives & Ecosystem | XP-Tech',
  description:
    'Explore the 14 core initiatives of XP-Tech: Networking, Events, Tech Updates, Building & Innovation, Learning, Hackathons, Mentorship, Opportunities, Showcases, and more.',
};

export default function WhatWeDoPage() {
  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gradient" size="md">
            14 Core Initiatives
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            What We Do & <span className="xp-gradient-text">Beyond the Basics</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            As we scale, XP-Tech is built to offer much more than events and updates — a complete ecosystem for growth, opportunity, and collaboration.
          </p>
        </div>

        {/* Interactive Initiatives Catalog */}
        <InitiativesGrid />
      </div>
    </div>
  );
}
