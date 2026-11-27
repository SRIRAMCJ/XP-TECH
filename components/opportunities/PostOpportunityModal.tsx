'use client';

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { OpportunityItem, OpportunityType } from '@/lib/types';
import { GradientButton } from '../ui/GradientButton';
import { CheckCircle2, AlertCircle, Loader2, Briefcase } from 'lucide-react';

interface PostOpportunityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpportunityCreated?: (newOpp: OpportunityItem) => void;
}

export function PostOpportunityModal({
  isOpen,
  onClose,
  onOpportunityCreated,
}: PostOpportunityModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    type: 'JOB' as OpportunityType,
    location: '',
    isRemote: false,
    compensation: '',
    description: '',
    requirementsStr: '',
    tagsStr: '',
    applyUrlOrEmail: '',
    postedByName: '',
    _honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const requirements = formData.requirementsStr
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);

    const tags = formData.tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const res = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          company: formData.company,
          type: formData.type,
          location: formData.location,
          isRemote: formData.isRemote,
          compensation: formData.compensation,
          description: formData.description,
          requirements: requirements.length > 0 ? requirements : ['Passionate builder'],
          tags: tags.length > 0 ? tags : ['Tech'],
          applyUrlOrEmail: formData.applyUrlOrEmail,
          postedByName: formData.postedByName,
          _honeypot: formData._honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit opportunity');
      }

      setSuccess(true);
      if (onOpportunityCreated && data.opportunity) {
        onOpportunityCreated(data.opportunity);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error submitting opportunity';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setError(null);
    setFormData({
      title: '',
      company: '',
      type: 'JOB',
      location: '',
      isRemote: false,
      compensation: '',
      description: '',
      requirementsStr: '',
      tagsStr: '',
      applyUrlOrEmail: '',
      postedByName: '',
      _honeypot: '',
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={success ? 'Opportunity Live!' : 'Post an Opportunity'}
      subtitle="Connect with top students, engineers, and co-founders in XP-Tech"
      maxWidth="lg"
    >
      {success ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
            Your Opportunity has been published!
          </h4>
          <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] max-w-md mx-auto">
            It is now live on the XP-Tech Opportunities Board and visible to hundreds of active community members.
          </p>
          <GradientButton onClick={handleReset} className="w-full">
            Done
          </GradientButton>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Honeypot */}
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
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Opportunity Role Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Lead Frontend Architect / AI Intern"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Company / Startup Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. ApexCloud Technologies"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Opportunity Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value as OpportunityType })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              >
                <option value="JOB">Full-Time Job</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="CO_FOUNDER">Co-Founder Match</option>
                <option value="FREELANCE">Freelance / Contract</option>
              </select>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Location *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Chennai / Bengaluru"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Compensation / Stipend *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. ₹12-18 LPA or 15% Equity"
                value={formData.compensation}
                onChange={(e) => setFormData({ ...formData, compensation: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isRemote"
              checked={formData.isRemote}
              onChange={(e) => setFormData({ ...formData, isRemote: e.target.checked })}
              className="rounded border-[#F4E7D7] text-[#EC1E79] focus:ring-[#EC1E79]"
            />
            <label htmlFor="isRemote" className="text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9]">
              This role is open to 100% Remote builders
            </label>
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Role Description *
            </label>
            <textarea
              rows={3}
              required
              placeholder="What makes this project exciting? What will they build?"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Key Requirements (One per line)
            </label>
            <textarea
              rows={3}
              placeholder="Proficiency in Next.js & TypeScript&#10;Experience with PostgreSQL&#10;High agency and self-starter"
              value={formData.requirementsStr}
              onChange={(e) => setFormData({ ...formData, requirementsStr: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Tags (Comma separated)
              </label>
              <input
                type="text"
                placeholder="Next.js, Python, AI, Full-time"
                value={formData.tagsStr}
                onChange={(e) => setFormData({ ...formData, tagsStr: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
                Apply Link or Email *
              </label>
              <input
                type="text"
                required
                placeholder="https://... or founders@startup.com"
                value={formData.applyUrlOrEmail}
                onChange={(e) => setFormData({ ...formData, applyUrlOrEmail: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Your Name & Role *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ramesh K. (Co-Founder)"
              value={formData.postedByName}
              onChange={(e) => setFormData({ ...formData, postedByName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <div className="pt-2">
            <GradientButton type="submit" disabled={loading} className="w-full py-3">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
                </>
              ) : (
                'Publish to Opportunities Board'
              )}
            </GradientButton>
          </div>
        </form>
      )}
    </Modal>
  );
}
