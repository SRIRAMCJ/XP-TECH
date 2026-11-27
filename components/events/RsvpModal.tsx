'use client';

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { EventItem, RoleInTech } from '@/lib/types';
import { GradientButton } from '../ui/GradientButton';
import { CheckCircle2, AlertCircle, Loader2, Calendar, MapPin, Sparkles } from 'lucide-react';

interface RsvpModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
  onRsvpSuccess?: (updatedEvent: EventItem) => void;
}

export function RsvpModal({ event, isOpen, onClose, onRsvpSuccess }: RsvpModalProps) {
  const [formData, setFormData] = useState({
    attendeeName: '',
    attendeeEmail: '',
    roleInTech: 'STUDENT' as RoleInTech,
    linkedinOrGithub: '',
    notes: '',
    _honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!event) return null;

  const remainingSpots = Math.max(0, event.capacity - event.rsvpsCount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const res = await fetch(`/api/events/${event.id}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit RSVP');
      }

      setSuccessMessage(data.message);
      if (onRsvpSuccess) {
        onRsvpSuccess({
          ...event,
          rsvpsCount: event.rsvpsCount + 1,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccessMessage(null);
    setError(null);
    setFormData({
      attendeeName: '',
      attendeeEmail: '',
      roleInTech: 'STUDENT',
      linkedinOrGithub: '',
      notes: '',
      _honeypot: '',
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={successMessage ? 'RSVP Confirmed!' : `RSVP: ${event.title}`}
      subtitle={`${event.date} · ${event.time}`}
    >
      {successMessage ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
            You are officially on the attendee list!
          </h4>
          <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] max-w-md mx-auto leading-relaxed">
            {successMessage}
          </p>
          <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-[#F4E7D7] dark:border-[#3E2468] text-xs text-[#718096] dark:text-[#A0AEC0] space-y-1">
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Official Community Contact:</strong> xperttech.us@gmail.com</p>
          </div>
          <div className="pt-2">
            <GradientButton onClick={handleReset} className="w-full">
              Done & Return to Platform
            </GradientButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Remaining spots indicator */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-orange-500/10 dark:bg-orange-500/15 border border-orange-500/20 text-xs font-semibold text-[#FF6B35]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Limited Seating Capacity
            </span>
            <span>{remainingSpots} spots remaining</span>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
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

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Priyan Sundaram"
              value={formData.attendeeName}
              onChange={(e) => setFormData({ ...formData, attendeeName: e.target.value })}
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
              placeholder="e.g. priyan@example.com"
              value={formData.attendeeEmail}
              onChange={(e) => setFormData({ ...formData, attendeeEmail: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              Primary Role in Tech *
            </label>
            <select
              value={formData.roleInTech}
              onChange={(e) => setFormData({ ...formData, roleInTech: e.target.value as RoleInTech })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            >
              <option value="STUDENT">Student / Campus Builder</option>
              <option value="FOUNDER">Early-Stage Founder / Co-Founder</option>
              <option value="PROFESSIONAL">Software Engineer / Designer / Tech Pro</option>
              <option value="STARTUP">Startup Team / Hiring Lead</option>
              <option value="ORGANIZER">Community Organizer / Volunteer</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              LinkedIn or GitHub Profile
            </label>
            <input
              type="text"
              placeholder="e.g. https://linkedin.com/in/username"
              value={formData.linkedinOrGithub}
              onChange={(e) => setFormData({ ...formData, linkedinOrGithub: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-1">
              What do you hope to learn or share? (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Looking to connect with AI engineers and discuss our side project"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#23153C] text-sm text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <div className="pt-2">
            <GradientButton
              type="submit"
              disabled={loading}
              className="w-full py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Confirming your RSVP...
                </>
              ) : (
                'Confirm Free RSVP'
              )}
            </GradientButton>
          </div>
        </form>
      )}
    </Modal>
  );
}
