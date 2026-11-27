'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { GradientButton } from '@/components/ui/GradientButton';
import { Badge } from '@/components/ui/Badge';
import {
  Mail,
  Linkedin,
  Instagram,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
  Sparkles,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';

const FAQS = [
  {
    q: 'What is XP-Tech (XperienceTechCommunity)?',
    a: 'XP-Tech is a global, Chennai-rooted community for students, founders, engineers, and startups. We host meetups, hackathons, open-source drives, and maintain a curated opportunities board to accelerate careers and foster authentic relationships.',
  },
  {
    q: 'Is membership free?',
    a: 'Yes, 100% free! All our general meetups, community Discord channels, resource drops, and open-source contribution drives are free and open to anyone passionate about technology.',
  },
  {
    q: 'How can our company or college collaborate with XP-Tech?',
    a: 'We actively partner with engineering colleges, startup accelerators, and tech companies for co-hosted hackathons, campus workshops, and hiring pipelines. Fill out the contact form or email xperttech.us@gmail.com directly.',
  },
  {
    q: 'Where are the in-person meetups held?',
    a: 'Our primary offline chapter is rooted in Chennai (frequently at IIT Madras Research Park and local tech hubs), with regional meetups and global virtual events running year-round.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSuccess(data.message);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        _honeypot: '',
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="gradient" size="md" className="mb-3">
            Get in Touch
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            Connect with <span className="xp-gradient-text">XP-Tech</span>
          </h1>
          <p className="mt-4 text-base text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            Have a partnership proposal, want to sponsor a hackathon, speak at a meetup, or just say hello? We’d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct channels and info */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-8 space-y-6">
              <h3 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                Direct Contacts & Official Channels
              </h3>

              <div className="space-y-4">
                <a
                  href="mailto:xperttech.us@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468] hover:border-[#EC1E79]/40 transition-colors group"
                >
                  <div className="p-3 rounded-xl bg-orange-500/10 text-[#FF6B35] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider">
                      Official Email
                    </p>
                    <p className="text-sm font-bold text-[#2B1A4A] dark:text-[#FAF3E8] break-all">
                      xperttech.us@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/xperiencetech-community/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468] hover:border-[#EC1E79]/40 transition-colors group"
                >
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-600 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider">
                      LinkedIn Page
                    </p>
                    <p className="text-sm font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                      linkedin.com/in/xperiencetech-community
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/xperiencetechcommunity/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468] hover:border-[#EC1E79]/40 transition-colors group"
                >
                  <div className="p-3 rounded-xl bg-pink-500/10 text-[#EC1E79] group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider">
                      Instagram Handle
                    </p>
                    <p className="text-sm font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                      @xperiencetechcommunity
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#1A0F2E] border border-[#F4E7D7] dark:border-[#3E2468]">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-[#5B2A86] dark:text-[#D1C4E9]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider">
                      Community Headquarters
                    </p>
                    <p className="text-sm font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                      Chennai, Tamil Nadu, India
                    </p>
                    <p className="text-xs text-[#718096] mt-0.5">
                      Chennai-rooted · Active chapters worldwide
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick FAQ Section */}
            <Card className="p-6">
              <h4 className="text-base font-bold text-[#2B1A4A] dark:text-[#FAF3E8] mb-4 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#EC1E79]" /> Frequently Asked Questions
              </h4>

              <div className="space-y-3">
                {FAQS.map((faq, i) => {
                  const isExpanded = expandedFaq === i;
                  return (
                    <div
                      key={i}
                      className="border border-[#F4E7D7] dark:border-[#3E2468] rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setExpandedFaq(isExpanded ? null : i)}
                        className="w-full p-3.5 text-left text-xs font-bold text-[#2B1A4A] dark:text-[#FAF3E8] flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gray-400 transition-transform ${
                            isExpanded ? 'rotate-180 text-[#EC1E79]' : ''
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <div className="p-3.5 pt-0 text-xs text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed border-t border-[#F4E7D7]/60 dark:border-[#3E2468]/60">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card className="p-8 sm:p-10 shadow-xl border-2 border-[#F4E7D7] dark:border-[#3E2468]">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-[#718096] dark:text-[#A0AEC0] mt-1">
                  Messages are sent straight to the founder inbox at xperttech.us@gmail.com
                </p>
              </div>

              {success ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] max-w-md mx-auto">
                    {success}
                  </p>
                  <GradientButton onClick={() => setSuccess(null)} variant="secondary">
                    Send Another Message
                  </GradientButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400">
                      <AlertCircle className="w-4 h-4 shrink-0" />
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Febin / Sriram"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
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

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Collaboration Proposal / Hackathon Sponsorship / Speaker Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Write your message here. Please include any relevant details, dates, or collaboration ideas..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
                    />
                  </div>

                  <div className="pt-2">
                    <GradientButton
                      type="submit"
                      disabled={loading}
                      size="lg"
                      className="w-full shadow-xp-glow"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending message...
                        </>
                      ) : (
                        <>
                          <MessageSquare className="w-5 h-5" />
                          Send Message to xperttech.us@gmail.com
                        </>
                      )}
                    </GradientButton>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
