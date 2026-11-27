import React from 'react';
import { Instagram, Linkedin, ExternalLink, MessageCircle, Heart, Share2, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { GradientButton } from '../ui/GradientButton';

const SOCIAL_HIGHLIGHTS = [
  {
    platform: 'Instagram',
    handle: '@xperiencetechcommunity',
    url: 'https://www.instagram.com/xperiencetechcommunity/',
    type: 'Community Carousel',
    date: 'Recent',
    caption: '“Where tech meets people” isn’t a tagline — it’s the blueprint of every meetup we host in Chennai. From first-year coders to funded founders, everyone learns at the same table. 🚀🔥',
    tags: ['#XPTech', '#ChennaiTech', '#TechCommunity', '#BuildInPublic'],
    stats: '1.2k views · 34 comments',
    color: 'from-[#EC1E79] to-[#FF6B35]',
  },
  {
    platform: 'LinkedIn',
    handle: 'xperiencetech-community',
    url: 'https://www.linkedin.com/in/xperiencetech-community/',
    type: 'Founder Insight',
    date: 'Recent',
    caption: 'Announcing our 2026 Roadmap: 14 Core Initiatives spanning open-source drives, 1:1 mentorship circles, and our curated Opportunities Board. Excited to build with you all!',
    tags: ['#AI', '#Startups', '#Engineering', '#Innovation'],
    stats: '840 reactions · 62 shares',
    color: 'from-[#0A66C2] to-[#5B2A86]',
  },
  {
    platform: 'Instagram',
    handle: '@xperiencetechcommunity',
    url: 'https://www.instagram.com/xperiencetechcommunity/',
    type: 'Reel Highlights',
    date: 'Recent',
    caption: 'Behind the scenes at our latest Autonomous Agents Architecture teardown. When Sriram unpacked multi-model evals, the room was buzzing! 🔥 Catch the full recap.',
    tags: ['#AIEngineering', '#DevCommunity', '#ChennaiBuilders'],
    stats: '2.8k plays · 128 saves',
    color: 'from-[#EC1E79] to-[#C9398B]',
  },
];

export function SocialFeedSection() {
  return (
    <section className="py-20 relative bg-[#FAF3E8]/60 dark:bg-[#150A26]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pill="Social Pulse"
          title="Connect with Our"
          gradientWord="Live Stream"
          subtitle="Stay plugged into the daily conversations, event snapshots, and tech breakdowns across our official channels."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOCIAL_HIGHLIGHTS.map((post, idx) => (
            <Card
              key={idx}
              className="flex flex-col justify-between p-6 border hover:border-[#EC1E79]/40 group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-tr ${post.color} text-white shadow-sm`}
                    >
                      {post.platform === 'Instagram' ? (
                        <Instagram className="w-4 h-4" />
                      ) : (
                        <Linkedin className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                        {post.platform}
                      </p>
                      <p className="text-[10px] text-[#718096] dark:text-[#A0AEC0]">
                        {post.handle}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#EC1E79] bg-[#EC1E79]/10 px-2 py-0.5 rounded-full">
                    {post.type}
                  </span>
                </div>

                {/* Caption */}
                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed mb-4">
                  {post.caption}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] text-[#EC1E79] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-[#F4E7D7] dark:border-[#3E2468] flex items-center justify-between text-xs">
                <span className="text-[#718096] dark:text-[#A0AEC0] text-[11px]">
                  {post.stats}
                </span>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#5B2A86] dark:text-[#FFA07A] hover:text-[#EC1E79] transition-colors"
                >
                  View Post <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Action Follow Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto shadow-sm">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <Sparkles className="w-6 h-6 text-[#EC1E79] shrink-0" />
            <div>
              <p className="text-sm font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                Follow us for real-time announcements & meetup drops
              </p>
              <p className="text-xs text-[#718096] dark:text-[#A0AEC0]">
                Official handles managed directly by the founding team
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/xperiencetechcommunity/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GradientButton size="sm" variant="secondary">
                <Instagram className="w-3.5 h-3.5 text-[#EC1E79]" /> Instagram
              </GradientButton>
            </a>
            <a
              href="https://www.linkedin.com/in/xperiencetech-community/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GradientButton size="sm" variant="secondary">
                <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" /> LinkedIn
              </GradientButton>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
