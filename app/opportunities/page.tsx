import React from 'react';
import { OpportunitiesList } from '@/components/opportunities/OpportunitiesList';
import { Badge } from '@/components/ui/Badge';

export const metadata = {
  title: 'Opportunities Board | Jobs, Internships & Co-Founders | XP-Tech',
  description:
    'Browse vetted tech jobs, paid internships, freelance contracts, and co-founder matchmaking within the XP-Tech ecosystem.',
};

export default function OpportunitiesPage() {
  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gradient" size="md">
            Opportunities Board
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            Turn Community into <span className="xp-gradient-text">Real Careers</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            Jobs, internships, freelance gigs, and co-founder matchmaking — curated exclusively for builders, students, and early startups.
          </p>
        </div>

        {/* Board Component */}
        <OpportunitiesList />
      </div>
    </div>
  );
}
