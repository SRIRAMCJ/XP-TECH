'use client';

import React, { useState } from 'react';
import { RoleInTech } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { GradientButton } from '@/components/ui/GradientButton';
import { Badge } from '@/components/ui/Badge';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Users,
  GraduationCap,
  Rocket,
  Code2,
  Building2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';

const TECH_INTERESTS = [
  'Applied AI & LLMs',
  'Autonomous Coding Agents',
  'Full-Stack Web (Next.js/React)',
  'Cloud & Distributed Systems',
  'UI/UX & Design Systems',
  'Startup Building & Zero-to-One',
  'Open Source Contributions',
  'FinTech & Blockchain',
];

export default function JoinPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    roleInTech: 'STUDENT' as RoleInTech,
    currentRoleOrCollege: '',
    location: '',
    interests: ['Applied AI & LLMs', 'Full-Stack Web (Next.js/React)'],
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
    whyJoin: '',
    _honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const toggleInterest = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return {
          ...prev,
          interests: prev.interests.filter((i) => i !== interest),
        };
      } else {
        return {
          ...prev,
          interests: [...prev.interests, interest],
        };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (formData.interests.length === 0) {
      setError('Please select at least one area of interest.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application');
      }

      setSuccess(data.message);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-16 relative">
      {/* Background glow blobs */}
      <div className="blob-shape top-20 left-10 w-80 h-80 bg-[#FF6B35]/20" />
      <div className="blob-shape top-80 right-10 w-96 h-96 bg-[#EC1E79]/20" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="gradient" size="md" className="mb-3">
            Community Onboarding
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            Join <span className="xp-gradient-text">XP-Tech Community</span>
          </h1>
          <p className="mt-4 text-base text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            Where Tech Meets People. Connect with founders, engineers, and mentors in Chennai and across the globe. Free, zero spam, and builder-first.
          </p>
        </div>

        {success ? (
          <Card className="text-center p-10 max-w-xl mx-auto space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/15 text-emerald-500 mx-auto flex items-center justify-center border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h2 className="text-2xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Welcome to the XP-Tech Family!
            </h2>

            <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
              {success}
            </p>

            <div className="p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468] text-xs text-[#718096] dark:text-[#A0AEC0] space-y-2 text-left">
              <p className="font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">What happens next:</p>
              <p>1. Check your email for our community starter kit and private invite link.</p>
              <p>2. Introduce yourself in the #intros channel on our community server.</p>
              <p>3. Drop by our upcoming Chennai meetups or virtual hackathons!</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link href="/events" className="flex-1">
                <GradientButton className="w-full">
                  Browse Upcoming Events
                </GradientButton>
              </Link>
              <Link href="/" className="flex-1">
                <GradientButton variant="secondary" className="w-full">
                  Return to Home
                </GradientButton>
              </Link>
            </div>
          </Card>
        ) : (
          <Card className="p-6 sm:p-10 shadow-xl border-2 border-[#F4E7D7] dark:border-[#3E2468]">
            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="flex items-center gap-2 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs sm:text-sm text-rose-600 dark:text-rose-400">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Honeypot hidden input */}
              <input
                type="text"
                name="_honeypot"
                value={formData._honeypot}
                onChange={(e) => setFormData({ ...formData, _honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Step 1: Role Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-3">
                  1. Which best describes you? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { role: 'STUDENT', label: 'Student / Learner', icon: GraduationCap },
                    { role: 'FOUNDER', label: 'Founder / Builder', icon: Rocket },
                    { role: 'PROFESSIONAL', label: 'Software / Tech Pro', icon: Code2 },
                    { role: 'STARTUP', label: 'Startup Team / Lead', icon: Building2 },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = formData.roleInTech === item.role;
                    return (
                      <button
                        key={item.role}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, roleInTech: item.role as RoleInTech })
                        }
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all ${
                          isSelected
                            ? 'border-[#EC1E79] bg-gradient-to-tr from-[#FF6B35]/10 to-[#EC1E79]/10 shadow-sm'
                            : 'border-[#F4E7D7] dark:border-[#3E2468] hover:border-[#EC1E79]/40 bg-white dark:bg-[#23153C]'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white'
                              : 'bg-black/5 dark:bg-white/5 text-[#5B2A86] dark:text-[#D1C4E9]'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Details */}
              <div className="space-y-4 pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8]">
                  2. Personal Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sriram / Priyan"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                      Current College / Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anna University / Freelance Builder"
                      value={formData.currentRoleOrCollege}
                      onChange={(e) =>
                        setFormData({ ...formData, currentRoleOrCollege: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                      City / Region *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chennai, India / Remote"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Interests */}
              <div className="space-y-3 pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468]">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8]">
                    3. Areas of Passion & Interest *
                  </h3>
                  <span className="text-[11px] text-[#718096]">Select all that apply</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TECH_INTERESTS.map((interest) => {
                    const isSelected = formData.interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                            : 'bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] text-[#4A5568] dark:text-[#D1C4E9] hover:border-[#EC1E79]/40'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Social Links & Motivation */}
              <div className="space-y-4 pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8]">
                  4. Social Links & Goals
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                      LinkedIn Profile (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/username"
                      value={formData.linkedinUrl}
                      onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                      GitHub or Portfolio (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/username"
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] mb-1">
                    What brings you to XP-Tech? What do you hope to build or learn? *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us a bit about your journey, what projects you're working on, or what you'd like to collaborate on..."
                    value={formData.whyJoin}
                    onChange={(e) => setFormData({ ...formData, whyJoin: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 space-y-4">
                {error && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs sm:text-sm text-rose-600 dark:text-rose-400 animate-pulse">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <GradientButton
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="w-full shadow-xp-glow"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Activating Membership...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Complete Membership Registration
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </GradientButton>

                <p className="mt-3 text-center text-xs text-[#718096] dark:text-[#A0AEC0] flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Your information is never sold or shared with advertisers. 100% free forever.
                </p>
              </div>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
