import React from 'react';
import Link from 'next/link';
import {
  Users,
  Calendar,
  TrendingUp,
  Wrench,
  BookOpen,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { GradientButton } from '../ui/GradientButton';

const HIGHLIGHT_INITIATIVES = [
  {
    icon: Users,
    title: 'Networking',
    description: 'Professional and casual, fun-mixed meetups connecting students, founders, professionals, and startups — building genuine relationships, not just contacts.',
    badge: 'Core Community',
  },
  {
    icon: Calendar,
    title: 'Events & Meetups',
    description: 'Online and in-person gatherings, starting in Chennai and scaling globally — from small casual get-togethers to large community meetups.',
    badge: 'Core Community',
  },
  {
    icon: TrendingUp,
    title: 'Technology Updates',
    description: 'Curated updates on the latest in AI, software, tools, and industry trends — keeping the community ahead of the curve.',
    badge: 'Technical Growth',
  },
  {
    icon: Wrench,
    title: 'Building & Innovation',
    description: 'A space to turn raw ideas into real projects and products, with peer support and shared problem-solving along the way.',
    badge: 'Technical Growth',
  },
  {
    icon: BookOpen,
    title: 'Learn & Knowledge Sharing',
    description: 'Workshops, talks, and resource drops covering technical skills, career growth, and startup fundamentals.',
    badge: 'Knowledge',
  },
  {
    icon: Trophy,
    title: 'Competitions & Challenges',
    description: 'Hackathons, coding challenges, and pitch contests that reward creativity, speed, and execution.',
    badge: 'Challenges',
  },
];

export function WhatWeDoGrid() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Actionable Ecosystem"
          title="What We Do at"
          gradientWord="XP-Tech"
          subtitle="Explore the programs and spaces designed to take you from curious beginner to visionary founder."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHT_INITIATIVES.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B35]/15 via-[#EC1E79]/15 to-[#5B2A86]/15 text-[#EC1E79] group-hover:scale-110 group-hover:bg-[#EC1E79] group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B2A86] dark:text-[#FFA07A] bg-[#5B2A86]/10 px-2.5 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F4E7D7]/60 dark:border-[#3E2468]/60">
                  <Link
                    href="/what-we-do"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EC1E79] hover:text-[#FF6B35] transition-colors"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/what-we-do">
            <GradientButton size="md" variant="secondary" className="shadow-sm">
              Explore All 14 Initiatives & Beyond the Basics
              <ArrowRight className="w-4 h-4 ml-1" />
            </GradientButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
