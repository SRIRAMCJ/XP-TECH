'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { EventItem } from '@/lib/types';
import { INITIAL_EVENTS } from '@/lib/data';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { GradientButton } from '../ui/GradientButton';
import { RsvpModal } from '../events/RsvpModal';
import { Calendar, MapPin, Users, ArrowRight, Video, Sparkles } from 'lucide-react';

export function UpcomingEventsTeaser() {
  const [events, setEvents] = useState<EventItem[]>(
    INITIAL_EVENTS.filter((e) => e.status === 'UPCOMING').slice(0, 3)
  );
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  const handleOpenRsvp = (event: EventItem) => {
    setSelectedEvent(event);
    setIsRsvpOpen(true);
  };

  const handleRsvpSuccess = (updatedEvent: EventItem) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
    );
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6B35]/15 via-[#EC1E79]/15 to-[#5B2A86]/15 text-[#5B2A86] dark:text-[#FFA07A] text-xs font-bold tracking-wide uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#EC1E79]" />
              Official Community Gatherings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
              XP-Tech <span className="xp-gradient-text">Official Events & Meetups</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9] mt-2 max-w-xl">
              Curated, hosted, and led exclusively by the XP-Tech core team. Only our official community gatherings are listed here.
            </p>
          </div>
          <Link href="/events">
            <GradientButton variant="secondary" size="sm">
              View All Official Events
              <ArrowRight className="w-4 h-4 ml-1" />
            </GradientButton>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => {
            const remaining = Math.max(0, event.capacity - event.rsvpsCount);
            return (
              <Card key={event.id} className="flex flex-col justify-between group overflow-hidden p-0">
                {/* Event Cover Image or Category Gradient Banner */}
                <div className="h-44 relative bg-gradient-to-tr from-[#2B1A4A] via-[#5B2A86] to-[#EC1E79] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url(${event.coverImage})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Official & Category Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white text-[10px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> XP-Tech Official
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                      {event.category}
                    </span>
                  </div>

                  {/* Date badge */}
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

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8] line-clamp-2 group-hover:text-[#EC1E79] transition-colors">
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
                          <span className="truncate">Virtual (Global Live Stream)</span>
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
                        {event.rsvpsCount} attending
                      </span>
                      <span className="text-[#FF6B35]">
                        {remaining} spots left
                      </span>
                    </div>

                    <GradientButton
                      onClick={() => handleOpenRsvp(event)}
                      className="w-full mt-2"
                      size="sm"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      RSVP Free Seat
                    </GradientButton>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <RsvpModal
        event={selectedEvent}
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        onRsvpSuccess={handleRsvpSuccess}
      />
    </section>
  );
}
