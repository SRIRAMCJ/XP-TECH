import React from 'react';
import Link from 'next/link';
import { FOUNDERS_DATA } from '@/lib/data';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { Linkedin, Instagram, Sparkles, ArrowRight } from 'lucide-react';
import { GradientButton } from '../ui/GradientButton';

export function FoundersSection() {
  return (
    <section className="py-20 relative bg-[#FAF3E8]/60 dark:bg-[#150A26]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Leadership & Vision"
          title="Meet the"
          gradientWord="Founders"
          subtitle="XP-Tech is founded and led by two builders who share a common vision — making technology, opportunity, and community accessible to everyone, everywhere."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-14">
          {FOUNDERS_DATA.map((founder) => (
            <Card
              key={founder.name}
              className="flex flex-col items-center text-center p-8 relative overflow-hidden group border-2 border-transparent hover:border-[#EC1E79]/30"
            >
              {/* Background subtle gradient glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/5 via-[#EC1E79]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              {/* Avatar Initials Badge matching PDF */}
              <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#FF6B35] via-[#EC1E79] to-[#5B2A86] text-white text-2xl font-black shadow-lg mb-4 group-hover:scale-105 transition-transform">
                {founder.initials}
              </div>

              <h3 className="text-2xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                {founder.name}
              </h3>
              <p className="text-xs font-bold uppercase tracking-widest text-[#EC1E79] dark:text-[#FFA07A] mt-1 mb-4">
                {founder.role}
              </p>

              <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed mb-6">
                {founder.bio}
              </p>

              {/* Founder Skills Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                {founder.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-[#5B2A86] dark:text-[#D1C4E9]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Social Channels */}
              <div className="flex items-center gap-3 pt-2 border-t border-[#F4E7D7] dark:border-[#3E2468] w-full justify-center relative z-10">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl text-[#5B2A86] dark:text-[#D1C4E9] hover:text-[#EC1E79] hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
                  aria-label={`${founder.name} LinkedIn`}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl text-[#EC1E79] dark:text-[#FFA07A] hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
                  aria-label={`${founder.name} Instagram`}
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Vision Statement Banner matching PDF Page 4 */}
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#2B1A4A] via-[#5B2A86] to-[#1A0F2E] text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFA07A]">
                Our Collective Vision
              </span>
              <h4
                style={{ color: '#ffffff' }}
                className="text-2xl sm:text-3xl font-extrabold tracking-tight"
              >
                Join Us. Build With Us. Grow With Us.
              </h4>
              <p className="text-sm text-purple-200/90 max-w-xl leading-relaxed">
                To build a global, Chennai-rooted tech community where students, founders, professionals, and startups don’t just network — they learn, build, mentor, and grow together, both professionally and as people.
              </p>
            </div>
            <Link href="/join" className="shrink-0">
              <GradientButton size="lg" className="shadow-xp-glow">
                <Sparkles className="w-4 h-4" />
                Become a Member
              </GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
