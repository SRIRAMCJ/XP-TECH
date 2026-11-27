'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FOUNDERS_DATA } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { GradientButton } from '@/components/ui/GradientButton';
import { Modal } from '@/components/ui/Modal';
import {
  Linkedin,
  Instagram,
  Sparkles,
  Heart,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Users,
} from 'lucide-react';

const COMMUNITY_LEADS = [
  {
    name: 'Karthik Raja',
    role: 'Lead, Open-Source Drives',
    focus: 'DevOps & Tooling',
    initials: 'KR',
    bio: 'Passionate about democratizing first pull requests and mentoring campus developers.',
  },
  {
    name: 'Aishwarya M.',
    role: 'Lead, AI Engineering Sprints',
    focus: 'LLMs & Multi-Agent Systems',
    initials: 'AM',
    bio: 'Building benchmark evals and running hands-on weekend hack tables.',
  },
  {
    name: 'Dinesh Kumar',
    role: 'Organizer, Chennai Chapter',
    focus: 'IRL Meetups & Venue Relations',
    initials: 'DK',
    bio: 'Bridging partnerships with research parks, student tech clubs, and startups.',
  },
  {
    name: 'Nivetha R.',
    role: 'Coordinator, Opportunities Board',
    focus: 'Founder-Engineer Matchmaking',
    initials: 'NR',
    bio: 'Vetting startup roles and connecting high-agency builders with founding teams.',
  },
];

export default function TeamPage() {
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    domain: 'Event Operations & Logistics',
    experience: '',
    _honeypot: '',
  });
  const [volunteerStatus, setVolunteerStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: volunteerForm.name,
          email: volunteerForm.email,
          subject: `[VOLUNTEER APPLICATION] ${volunteerForm.domain}`,
          message: `Applicant: ${volunteerForm.name}\nDomain: ${volunteerForm.domain}\nBackground: ${volunteerForm.experience}`,
          _honeypot: volunteerForm._honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setVolunteerStatus(
        'Thank you! Your volunteer application has been sent directly to Febin & Sriram. We will reach out shortly!'
      );
    } catch {
      setVolunteerStatus('Failed to send application. Please email xperttech.us@gmail.com directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gradient" size="md">
            Our Team & Leadership
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            Built by Builders, <span className="xp-gradient-text">for Builders</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            XP-Tech is founded and led by two builders who share a common vision — making technology, opportunity, and community accessible to everyone, everywhere.
          </p>
        </div>

        {/* Founders Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {FOUNDERS_DATA.map((founder) => (
            <Card
              key={founder.name}
              className="p-8 sm:p-10 flex flex-col items-center text-center border-2 border-[#F4E7D7] dark:border-[#3E2468] hover:border-[#EC1E79]/40 relative overflow-hidden group shadow-md"
            >
              {/* Initials Avatar */}
              <div className="w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#FF6B35] via-[#EC1E79] to-[#5B2A86] text-white text-3xl font-black shadow-xl mb-4 group-hover:scale-105 transition-transform">
                {founder.initials}
              </div>

              <h3 className="text-2xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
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
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-[#5B2A86] dark:text-[#D1C4E9]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Social Channels - Top-level clickable buttons with clear labels */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468] w-full justify-center relative z-30">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[#0A66C2] dark:text-[#60A5FA] bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border border-[#0A66C2]/20 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-sm"
                  aria-label={`${founder.name} LinkedIn Profile`}
                  title={`${founder.name} on LinkedIn`}
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[#EC1E79] dark:text-[#FFA07A] bg-[#EC1E79]/10 hover:bg-[#EC1E79]/20 border border-[#EC1E79]/20 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-sm"
                  aria-label={`${founder.name} Instagram Profile`}
                  title={`${founder.name} on Instagram`}
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Community Organizers & Working Group Leads */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Community Leads & Organizers
            </h3>
            <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9]">
              The dedicated builders driving working groups, campus hackathons, and open-source sprints.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMUNITY_LEADS.map((lead) => (
              <Card key={lead.name} className="p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center bg-black/5 dark:bg-white/5 border border-[#F4E7D7] dark:border-[#3E2468] text-[#5B2A86] dark:text-[#FFA07A] font-bold text-lg">
                  {lead.initials}
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    {lead.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#EC1E79]">
                    {lead.role}
                  </p>
                  <span className="inline-block text-[10px] text-[#718096] dark:text-[#A0AEC0] mt-1 bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded">
                    {lead.focus}
                  </span>
                </div>
                <p className="text-xs text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                  {lead.bio}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Join as an Organizer Banner */}
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#2B1A4A] via-[#5B2A86] to-[#1A0F2E] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFA07A]">
              Want to Lead with Us?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold !text-white text-white drop-shadow-sm">
              Join the XP-Tech Organizing Core
            </h3>
            <p className="text-sm !text-purple-100 text-purple-100 max-w-xl">
              We are expanding working groups in AI, open-source maintainership, campus outreach, and content design. Gain real leadership experience.
            </p>
          </div>
          <GradientButton
            onClick={() => setIsVolunteerModalOpen(true)}
            size="lg"
            className="shadow-xp-glow shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            Apply to Join Core Team
          </GradientButton>
        </div>
      </div>

      {/* Volunteer Application Modal */}
      <Modal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        title="Join the XP-Tech Organizing Core"
        subtitle="Help build Chennai's premier builder ecosystem and scale it globally"
      >
        {volunteerStatus ? (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9]">
              {volunteerStatus}
            </p>
            <GradientButton onClick={() => setIsVolunteerModalOpen(false)}>
              Close
            </GradientButton>
          </div>
        ) : (
          <form onSubmit={handleVolunteerSubmit} className="space-y-4 text-xs">
            {/* Honeypot */}
            <input
              type="text"
              name="_honeypot"
              value={volunteerForm._honeypot}
              onChange={(e) =>
                setVolunteerForm({ ...volunteerForm, _honeypot: e.target.value })
              }
              className="hidden"
            />

            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priyan Sundaram"
                value={volunteerForm.name}
                onChange={(e) =>
                  setVolunteerForm({ ...volunteerForm, name: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="e.g. priyan@example.com"
                value={volunteerForm.email}
                onChange={(e) =>
                  setVolunteerForm({ ...volunteerForm, email: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Preferred Area to Contribute *
              </label>
              <select
                value={volunteerForm.domain}
                onChange={(e) =>
                  setVolunteerForm({ ...volunteerForm, domain: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              >
                <option value="Event Operations & Logistics">Event Operations & Logistics</option>
                <option value="Technical Workshops & Hackathon Mentoring">Technical Workshops & Hackathon Mentoring</option>
                <option value="Creative Design & Media Production">Creative Design & Media Production</option>
                <option value="Campus & College Community Partnerships">Campus & College Community Partnerships</option>
                <option value="Open Source Repository Maintainer">Open Source Repository Maintainer</option>
              </select>
            </div>

            <div>
              <label className="block font-bold uppercase text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Tell us about your background & motivation *
              </label>
              <textarea
                rows={3}
                required
                placeholder="What projects have you worked on? What motivates you to organize tech events?"
                value={volunteerForm.experience}
                onChange={(e) =>
                  setVolunteerForm({ ...volunteerForm, experience: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8]"
              />
            </div>

            <div className="pt-2">
              <GradientButton type="submit" disabled={loading} className="w-full py-3">
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  'Submit Core Application'
                )}
              </GradientButton>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
