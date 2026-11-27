'use client';

import React, { useState } from 'react';
import { EventItem, EventCategory } from '@/lib/types';
import { INITIAL_EVENTS } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { GradientButton } from '@/components/ui/GradientButton';
import { RsvpModal } from '@/components/events/RsvpModal';
import { Modal } from '@/components/ui/Modal';
import {
  Calendar,
  MapPin,
  Users,
  Video,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Download,
  Share2,
  ExternalLink,
} from 'lucide-react';

const CATEGORIES = ['ALL', 'MEETUP', 'WORKSHOP', 'HACKATHON', 'AMA'];

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [statusTab, setStatusTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [rsvpEvent, setRsvpEvent] = useState<EventItem | null>(null);
  const [detailsEvent, setDetailsEvent] = useState<EventItem | null>(null);

  const filtered = events.filter((e) => {
    const matchesStatus = e.status === statusTab;
    const matchesCat = selectedCategory === 'ALL' || e.category === selectedCategory;
    const matchesSearch =
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesCat && matchesSearch;
  });

  const handleRsvpSuccess = (updatedEvent: EventItem) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
    );
  };

  // Helper to generate and download .ics calendar file
  const downloadIcs = (event: EventItem) => {
    const dateFormatted = event.date.replace(/-/g, '');
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//XP-Tech Community//Events//EN
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
DTSTART:${dateFormatted}T123000Z
DTEND:${dateFormatted}T153000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${event.slug}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gradient" size="md">
            Official XP-Tech Calendar
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            XP-Tech <span className="xp-gradient-text">Official Events & Meetups</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            Curated, hosted, and moderated exclusively by the XP-Tech core team. We do not list third-party promotions; every gathering is an official XP-Tech community initiative.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/70 dark:bg-[#23153C]/70 backdrop-blur-md border border-[#F4E7D7] dark:border-[#3E2468]">
          {/* Upcoming vs Past Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/5">
            <button
              onClick={() => setStatusTab('UPCOMING')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                statusTab === 'UPCOMING'
                  ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                  : 'text-[#4A5568] dark:text-[#D1C4E9]'
              }`}
            >
              Upcoming ({events.filter((e) => e.status === 'UPCOMING').length})
            </button>
            <button
              onClick={() => setStatusTab('PAST')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                statusTab === 'PAST'
                  ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                  : 'text-[#4A5568] dark:text-[#D1C4E9]'
              }`}
            >
              Past Recordings ({events.filter((e) => e.status === 'PAST').length})
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#5B2A86] text-white'
                    : 'text-[#718096] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search events by topic, venue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#1A0F2E] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>
        </div>

        {/* Events Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-3xl bg-white/50 dark:bg-[#23153C]/50 border border-[#F4E7D7] dark:border-[#3E2468]">
            <Calendar className="w-12 h-12 text-[#EC1E79] mx-auto mb-3 opacity-60" />
            <h4 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              No events found matching this filter
            </h4>
            <p className="text-xs text-[#718096] dark:text-[#A0AEC0] mt-1">
              Check back soon or suggest a topic you&apos;d like our Chennai chapter to host!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event) => {
              const remaining = Math.max(0, event.capacity - event.rsvpsCount);
              const isPast = event.status === 'PAST';

              return (
                <Card
                  key={event.id}
                  className="flex flex-col justify-between p-0 overflow-hidden group border hover:border-[#EC1E79]/40 cursor-pointer"
                  onClick={() => setDetailsEvent(event)}
                >
                  {/* Top Cover */}
                  <div className="h-44 relative bg-gradient-to-tr from-[#2B1A4A] via-[#5B2A86] to-[#EC1E79] overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-500"
                      style={{ backgroundImage: `url(${event.coverImage})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white text-[10px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> XP-Tech Official
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                        {event.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                      <span className="flex items-center gap-1.5 drop-shadow">
                        <Calendar className="w-3.5 h-3.5 text-[#FFA07A]" />
                        {event.date}
                      </span>
                      <span className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-[11px]">
                        {event.time}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8] group-hover:text-[#EC1E79] transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-xs text-[#4A5568] dark:text-[#D1C4E9] line-clamp-2 mt-2 leading-relaxed">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="flex items-center gap-2 text-xs text-[#718096] dark:text-[#A0AEC0]">
                        {event.isVirtual ? (
                          <>
                            <Video className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            <span className="truncate">Virtual Event</span>
                          </>
                        ) : (
                          <>
                            <MapPin className="w-3.5 h-3.5 text-[#EC1E79] shrink-0" />
                            <span className="truncate">{event.location}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs font-semibold pt-3 border-t border-[#F4E7D7] dark:border-[#3E2468]">
                        <span className="text-[#4A5568] dark:text-[#D1C4E9] flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#5B2A86]" />
                          {event.rsvpsCount} attendees
                        </span>
                        {!isPast && (
                          <span className="text-[#FF6B35]">
                            {remaining} spots left
                          </span>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
                        {!isPast ? (
                          <GradientButton
                            onClick={() => setRsvpEvent(event)}
                            className="flex-1"
                            size="sm"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            RSVP Free
                          </GradientButton>
                        ) : (
                          <button
                            onClick={() => setDetailsEvent(event)}
                            className="flex-1 py-2 px-3 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] text-xs font-bold text-[#2B1A4A] dark:text-[#FAF3E8] hover:bg-black/5 dark:hover:bg-white/5"
                          >
                            Watch Recording
                          </button>
                        )}
                        <button
                          onClick={() => downloadIcs(event)}
                          title="Add to Calendar (.ics)"
                          className="p-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] text-gray-500 hover:text-[#EC1E79] hover:bg-black/5 dark:hover:bg-white/5"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* RSVP Modal */}
      <RsvpModal
        event={rsvpEvent}
        isOpen={Boolean(rsvpEvent)}
        onClose={() => setRsvpEvent(null)}
        onRsvpSuccess={handleRsvpSuccess}
      />

      {/* Event Details Modal */}
      <Modal
        isOpen={Boolean(detailsEvent)}
        onClose={() => setDetailsEvent(null)}
        title={detailsEvent?.title || ''}
        subtitle={`${detailsEvent?.date} · ${detailsEvent?.time}`}
        maxWidth="lg"
      >
        {detailsEvent && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gradient" size="sm">
                {detailsEvent.category}
              </Badge>
              <span className="text-xs font-semibold text-[#718096]">
                {detailsEvent.isVirtual ? 'Virtual Stream' : detailsEvent.location}
              </span>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-2">
                Event Description
              </h4>
              <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                {detailsEvent.longDescription || detailsEvent.description}
              </p>
            </div>

            {detailsEvent.speakers && detailsEvent.speakers.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-3">
                  Featured Speakers
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {detailsEvent.speakers.map((sp, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white flex items-center justify-center font-bold text-xs">
                        {sp.name[0]}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                          {sp.name}
                        </p>
                        <p className="text-[10px] text-[#718096]">
                          {sp.role} · {sp.company}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468] flex items-center justify-between">
              {detailsEvent.status === 'UPCOMING' ? (
                <GradientButton
                  onClick={() => {
                    const e = detailsEvent;
                    setDetailsEvent(null);
                    setRsvpEvent(e);
                  }}
                  size="sm"
                >
                  <Sparkles className="w-4 h-4" />
                  Proceed to RSVP
                </GradientButton>
              ) : (
                <span className="text-xs font-semibold text-[#718096]">
                  Past event archive
                </span>
              )}

              <button
                onClick={() => downloadIcs(detailsEvent)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EC1E79] hover:underline"
              >
                <Download className="w-3.5 h-3.5" /> Save to Calendar
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
