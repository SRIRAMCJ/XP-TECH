import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { GradientButton } from '@/components/ui/GradientButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  Compass,
  MapPin,
  Globe2,
  Users2,
  Cpu,
  Target,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export const metadata = {
  title: 'About XP-Tech | Who We Are, Vision & Journey',
  description:
    'Learn about XperienceTechCommunity (XP-Tech), our Chennai-rooted and globally-growing story, our mission, and our 2026-2028 roadmap.',
};

const TIMELINE = [
  {
    year: '2024',
    title: 'The Spark in Chennai',
    description:
      'Febin Prince and Sriram V recognized the deep disconnect between academic computer science curriculum and the reality of production engineering. The first informal coffee-and-code meetups were born.',
  },
  {
    year: '2025',
    title: 'Formalizing XperienceTechCommunity',
    description:
      'Grew to 500+ active members. Launched hands-on AI workshops, weekend hackathons, and our first college partnerships across Tamil Nadu.',
  },
  {
    year: '2026',
    title: '14 Core Initiatives & Global Scale',
    description:
      'Unveiled the comprehensive 14-pillar ecosystem. Over 1,480 builders across 18 countries, launching the Opportunities Board, 1:1 mentorship circles, and autonomous hackathons.',
  },
  {
    year: '2027+',
    title: 'The Global Builder Network',
    description:
      'Expanding physical chapter pods in Bengaluru, Singapore, and San Francisco while keeping our heartbeat firmly rooted in Chennai.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge variant="gradient" size="md">
            Who We Are
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8] leading-tight">
            Chennai-Rooted. <span className="xp-gradient-text">Globally Growing.</span>
          </h1>
          <p className="text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            XperienceTechCommunity (XP-Tech) is built for students, founders, professionals, and startups who want to connect, build, and grow together. We bring technology and people closer — blending professional velocity with genuine human warmth.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EC1E79]">
              Our Origin Story
            </span>
            <h2 className="text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Why We Rejected the "Sterile Tech Club" Paradigm
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
              <p>
                In 2024, if you were a student in Chennai with a hunger to build production software, your options were bleak: theoretical classroom lectures, superficial certificates, or cutthroat LinkedIn networking where everyone is selling something.
              </p>
              <p>
                Founders faced an identical bottleneck: finding dependable, high-agency engineers who care about craft rather than just clocking hours.
              </p>
              <p>
                Co-founders <strong>Febin Prince</strong> and <strong>Sriram V</strong> asked a simple question: <em className="text-[#EC1E79] font-medium">What if a tech community operated like a studio workshop rather than a conference hall?</em>
              </p>
              <p>
                XP-Tech was formed as an antidote. A space where you can ask &ldquo;stupid&rdquo; questions, demo unpolished prototypes, receive brutal yet constructive peer feedback, and find lifelong collaborators.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl p-8 bg-gradient-to-br from-[#FFF5ED] to-white dark:from-[#23153C] dark:to-[#1A0F2E] border-2 border-[#EC1E79]/30 shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-[#EC1E79] text-white flex items-center justify-center shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    Our Core Vision
                  </h3>
                  <p className="text-xs text-[#718096]">The guiding north star</p>
                </div>
              </div>

              <blockquote className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border-l-4 border-[#EC1E79] text-sm sm:text-base font-medium italic text-[#2B1A4A] dark:text-[#FAF3E8] leading-relaxed">
                &ldquo;To build a global, Chennai-rooted tech community where students, founders, professionals, and startups don&apos;t just network — they learn, build, mentor, and grow together, both professionally and as people.&rdquo;
              </blockquote>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468]">
                  <p className="text-2xl font-black xp-gradient-text">1,480+</p>
                  <p className="text-xs text-[#718096]">Community Members</p>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468]">
                  <p className="text-2xl font-black text-[#5B2A86] dark:text-[#FFA07A]">18</p>
                  <p className="text-xs text-[#718096]">Countries Represented</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community Values */}
        <div>
          <SectionHeading
            pill="Core Values"
            title="How We Run"
            gradientWord="XP-Tech"
            subtitle="The non-negotiable principles that guide our spaces, events, and culture."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Zero Posturing',
                desc: 'Check your titles at the door. Junior students learn alongside seasoned architects with total mutual respect.',
                icon: Users2,
              },
              {
                title: 'Relentless Building',
                desc: 'Talk is cheap; working software speaks. We celebrate prototypes, pull requests, and real products over theoretical chatter.',
                icon: Cpu,
              },
              {
                title: 'Generous Knowledge',
                desc: 'When you learn a breakthrough in AI, cloud, or design, you bring it back to the circle. No gatekeeping.',
                icon: Compass,
              },
              {
                title: 'Chennai to Global',
                desc: 'Proud of our Tamil Nadu roots and engineering heritage, scaling our open-source ethos across the world.',
                icon: Globe2,
              },
            ].map((val, i) => {
              const Icon = val.icon;
              return (
                <Card key={i} className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6B35]/20 via-[#EC1E79]/20 to-[#5B2A86]/20 text-[#EC1E79] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8] mb-2">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                    {val.desc}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div>
          <SectionHeading
            pill="Evolution"
            title="Our Community"
            gradientWord="Milestones & Roadmap"
            subtitle="How we started, where we stand today, and what we are building for tomorrow."
          />

          <div className="relative border-l-2 border-[#EC1E79]/30 ml-4 md:ml-32 space-y-12">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Year dot */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] ring-4 ring-[#FDF6EC] dark:ring-[#1A0F2E]" />

                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider text-[#EC1E79]">
                    {item.year}
                  </span>
                  <h4 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] max-w-2xl leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="text-center pt-8">
          <Link href="/join">
            <GradientButton size="lg" className="shadow-xp-glow">
              <Sparkles className="w-5 h-5" />
              Join the Movement Today
              <ArrowRight className="w-4 h-4 ml-1" />
            </GradientButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
