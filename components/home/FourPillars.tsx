import React from 'react';
import { Users, BookOpen, Briefcase, TrendingUp, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';

const PILLARS = [
  {
    icon: Users,
    title: 'People First',
    gradient: 'from-[#FF6B35] to-[#EC1E79]',
    description: 'Tech without human connection is sterile. We create spaces where students, seasoned engineers, and founders meet on equal terms with zero hierarchy.',
    bulletPoints: [
      'Authentic mixer events & casual tech coffee hangouts',
      'Peer accountability circles & mental wellbeing check-ins',
      'Active community Discord & Chennai IRL hub meetups',
    ],
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    gradient: 'from-[#EC1E79] to-[#C9398B]',
    description: 'Demystifying the bleeding edge. From deep-dive applied AI masterclasses to production system design teardowns and curated resource drops.',
    bulletPoints: [
      'Weekly tech updates on generative AI, cloud, & frameworks',
      'Hands-on live coding workshops led by practitioners',
      'Guided open-source contribution drives from day one',
    ],
  },
  {
    icon: Briefcase,
    title: 'Real Opportunities',
    gradient: 'from-[#C9398B] to-[#5B2A86]',
    description: 'Turning community participation into career milestones. Curated job boards, paid internships, freelance contracts, and co-founder matchmaking.',
    bulletPoints: [
      'Direct hiring pipelines with high-growth startups & labs',
      'Vetted co-founder matchmaking for new venture ideas',
      'Community demo days with investor & founder feedback',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Compound Growth',
    gradient: 'from-[#5B2A86] to-[#3E1F6B]',
    description: 'Whether you are shipping your first pull request or scaling a startup to its first 10,000 customers, we provide continuous mentorship and peer support.',
    bulletPoints: [
      '1:1 mentorship from verified tech leads & founders',
      'Rapid 48-hour hackathons with ₹2.5L+ in prize pools',
      'Showcase demo stages to validate your prototypes early',
    ],
  },
];

export function FourPillars() {
  return (
    <section className="py-20 relative bg-[#FAF3E8]/50 dark:bg-[#150A26]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Why XP-Tech"
          title="The Four Pillars of"
          gradientWord="Our Community"
          subtitle="Built by builders, for builders. Here is the foundation that powers everything we do at XperienceTechCommunity."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <Card key={pillar.title} className="relative overflow-hidden group">
                {/* Top accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${pillar.gradient}`}
                />

                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`p-3.5 rounded-2xl bg-gradient-to-br ${pillar.gradient} text-white shadow-md group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed mb-6">
                  {pillar.description}
                </p>

                <ul className="space-y-2.5 pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468]">
                  {pillar.bulletPoints.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9]">
                      <CheckCircle className="w-4 h-4 text-[#EC1E79] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
