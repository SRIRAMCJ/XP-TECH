'use client';

import React, { useState } from 'react';
import { XP_INITIATIVES, Initiative } from '@/lib/data';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { GradientButton } from '../ui/GradientButton';
import {
  Users,
  Calendar,
  TrendingUp,
  Wrench,
  BookOpen,
  Trophy,
  Compass,
  Briefcase,
  Presentation,
  Mic,
  Globe,
  HeartHandshake,
  FolderArchive,
  GitPullRequest,
  CheckCircle,
  Search,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const ICON_MAP: Record<string, React.ElementType> = {
  Users,
  Calendar,
  TrendingUp,
  Wrench,
  BookOpen,
  Trophy,
  Compass,
  Briefcase,
  Presentation,
  Mic,
  Globe,
  HeartHandshake,
  FolderArchive,
  GitPullRequest,
};

const CATEGORIES = ['All', 'Core Community', 'Technical Growth', 'Career & Ventures', 'Ecosystem'];

export function InitiativesGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeInitiative, setActiveInitiative] = useState<Initiative | null>(null);

  const filtered = XP_INITIATIVES.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.highlight.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Category Pills & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/70 dark:bg-[#23153C]/70 backdrop-blur-md border border-[#F4E7D7] dark:border-[#3E2468]">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                  : 'text-[#4A5568] dark:text-[#D1C4E9] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search all 14 initiatives..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#1A0F2E] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
          />
        </div>
      </div>

      {/* Grid of Initiatives */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const Icon = ICON_MAP[item.iconName] || Users;
          return (
            <Card
              key={item.id}
              className="flex flex-col justify-between p-6 sm:p-7 group border hover:border-[#EC1E79]/40 cursor-pointer"
              onClick={() => setActiveInitiative(item)}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-tr from-[#FF6B35]/15 via-[#EC1E79]/15 to-[#5B2A86]/15 text-[#EC1E79] group-hover:scale-110 group-hover:bg-[#EC1E79] group-hover:text-white transition-all shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B2A86] dark:text-[#FFA07A] bg-[#5B2A86]/10 px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8] group-hover:text-[#EC1E79] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs font-semibold text-[#FF6B35] mb-3">
                  {item.highlight}
                </p>

                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#F4E7D7] dark:border-[#3E2468] flex items-center justify-between text-xs font-bold text-[#EC1E79]">
                <span>Explore program details</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Interactive Detail Modal */}
      <Modal
        isOpen={Boolean(activeInitiative)}
        onClose={() => setActiveInitiative(null)}
        title={activeInitiative?.title || ''}
        subtitle={activeInitiative?.category}
        maxWidth="lg"
      >
        {activeInitiative && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FF6B35]/10 via-[#EC1E79]/10 to-[#5B2A86]/10 border border-[#EC1E79]/20">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EC1E79] mb-1">
                Core Value Proposition
              </p>
              <p className="text-base font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                {activeInitiative.highlight}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-2">
                Program Overview
              </h4>
              <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                {activeInitiative.description}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-3">
                Key Components & Formats
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeInitiative.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] text-xs font-semibold text-[#2B1A4A] dark:text-[#FAF3E8]"
                  >
                    <CheckCircle className="w-4 h-4 text-[#EC1E79] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468] flex items-center justify-between">
              <Link href="/join" onClick={() => setActiveInitiative(null)}>
                <GradientButton size="sm">
                  <Sparkles className="w-4 h-4" />
                  Participate in this Initiative
                </GradientButton>
              </Link>
              <button
                onClick={() => setActiveInitiative(null)}
                className="text-xs font-bold text-[#718096] hover:text-[#2B1A4A] dark:hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
