'use client';

import React, { useState } from 'react';
import { OpportunityItem, OpportunityType } from '@/lib/types';
import { INITIAL_OPPORTUNITIES } from '@/lib/data';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { GradientButton } from '../ui/GradientButton';
import { PostOpportunityModal } from './PostOpportunityModal';
import {
  Briefcase,
  MapPin,
  DollarSign,
  Search,
  ExternalLink,
  PlusCircle,
  Building,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

const TYPE_TABS = [
  { label: 'All Openings', value: 'ALL' },
  { label: 'Jobs', value: 'JOB' },
  { label: 'Internships', value: 'INTERNSHIP' },
  { label: 'Co-Founder', value: 'CO_FOUNDER' },
  { label: 'Freelance', value: 'FREELANCE' },
];

export function OpportunitiesList() {
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(INITIAL_OPPORTUNITIES);
  const [selectedType, setSelectedType] = useState('ALL');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedOpp, setSelectedOpp] = useState<OpportunityItem | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const filtered = opportunities.filter((item) => {
    const matchesType = selectedType === 'ALL' || item.type === selectedType;
    const matchesRemote = !remoteOnly || item.isRemote;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesRemote && matchesSearch;
  });

  const handleCreated = (newOpp: OpportunityItem) => {
    setOpportunities((prev) => [newOpp, ...prev]);
  };

  const getTypeBadgeVariant = (type: OpportunityType) => {
    switch (type) {
      case 'CO_FOUNDER':
        return 'gradient';
      case 'INTERNSHIP':
        return 'orange';
      case 'FREELANCE':
        return 'pink';
      default:
        return 'purple';
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Filter Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/70 dark:bg-[#23153C]/70 backdrop-blur-md border border-[#F4E7D7] dark:border-[#3E2468]">
        {/* Type tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
          {TYPE_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setSelectedType(tab.value)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedType === tab.value
                  ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                  : 'text-[#4A5568] dark:text-[#D1C4E9] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Actions */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by role, skill, or startup..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#1A0F2E] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>

          <label className="flex items-center gap-1.5 text-xs font-semibold text-[#4A5568] dark:text-[#D1C4E9] cursor-pointer">
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => setRemoteOnly(e.target.checked)}
              className="rounded text-[#EC1E79] focus:ring-[#EC1E79]"
            />
            Remote Only
          </label>

          <GradientButton
            size="sm"
            onClick={() => setIsPostModalOpen(true)}
            className="shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Post an Opportunity
          </GradientButton>
        </div>
      </div>

      {/* Grid of Opportunities */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-3xl bg-white/50 dark:bg-[#23153C]/50 border border-[#F4E7D7] dark:border-[#3E2468]">
          <Briefcase className="w-12 h-12 text-[#EC1E79] mx-auto mb-3 opacity-60" />
          <h4 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
            No opportunities match your current filters
          </h4>
          <p className="text-xs text-[#718096] dark:text-[#A0AEC0] mt-1 max-w-sm mx-auto">
            Try adjusting your search query or reset the filters to see all available roles.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((opp) => (
            <Card
              key={opp.id}
              className="flex flex-col justify-between p-6 sm:p-7 border hover:border-[#EC1E79]/40 group cursor-pointer"
              onClick={() => setSelectedOpp(opp)}
            >
              <div>
                {/* Header: Company & Type Badge */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6B35]/20 via-[#EC1E79]/20 to-[#5B2A86]/20 flex items-center justify-center text-[#EC1E79] font-bold text-sm">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#718096] dark:text-[#A0AEC0]">
                        {opp.company}
                      </p>
                      <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8] group-hover:text-[#EC1E79] transition-colors">
                        {opp.title}
                      </h3>
                    </div>
                  </div>
                  <Badge variant={getTypeBadgeVariant(opp.type)} size="sm">
                    {opp.type.replace('_', ' ')}
                  </Badge>
                </div>

                {/* Meta: Location, Remote, Comp */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#718096] dark:text-[#A0AEC0] my-3">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#EC1E79]" />
                    {opp.location}
                  </span>
                  {opp.isRemote && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-[10px]">
                      100% Remote
                    </span>
                  )}
                  <span className="font-bold text-[#FF6B35]">
                    {opp.compensation}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9] line-clamp-3 leading-relaxed mb-4">
                  {opp.description}
                </p>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {opp.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 text-[#5B2A86] dark:text-[#D1C4E9]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom apply trigger */}
              <div className="pt-4 mt-2 border-t border-[#F4E7D7] dark:border-[#3E2468] flex items-center justify-between text-xs font-bold">
                <span className="text-[#718096] text-[11px]">
                  Posted by {opp.postedByName}
                </span>
                <span className="text-[#EC1E79] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  View & Apply <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Opportunity Detail Modal */}
      <Modal
        isOpen={Boolean(selectedOpp)}
        onClose={() => setSelectedOpp(null)}
        title={selectedOpp?.title || ''}
        subtitle={`${selectedOpp?.company} · ${selectedOpp?.location}`}
        maxWidth="lg"
      >
        {selectedOpp && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#F4E7D7] dark:border-[#3E2468]">
              <Badge variant={getTypeBadgeVariant(selectedOpp.type)} size="md">
                {selectedOpp.type.replace('_', ' ')}
              </Badge>
              <span className="text-sm font-bold text-[#FF6B35]">
                {selectedOpp.compensation}
              </span>
              {selectedOpp.isRemote && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  Remote Eligible
                </span>
              )}
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-2">
                About the Role
              </h4>
              <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
                {selectedOpp.description}
              </p>
            </div>

            {selectedOpp.requirements && selectedOpp.requirements.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8] mb-3">
                  Candidate Requirements
                </h4>
                <ul className="space-y-2">
                  {selectedOpp.requirements.map((req, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A5568] dark:text-[#D1C4E9]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#EC1E79] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-4 rounded-2xl bg-[#FAF3E8] dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  Ready to apply or reach out?
                </p>
                <p className="text-[11px] text-[#718096] dark:text-[#A0AEC0]">
                  Contact: {selectedOpp.applyUrlOrEmail}
                </p>
              </div>
              <a
                href={
                  selectedOpp.applyUrlOrEmail.includes('@')
                    ? `mailto:${selectedOpp.applyUrlOrEmail}?subject=Application for ${selectedOpp.title} via XP-Tech`
                    : selectedOpp.applyUrlOrEmail
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <GradientButton size="sm">
                  <Sparkles className="w-4 h-4" />
                  Apply Directly
                </GradientButton>
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* Post Opportunity Form Modal */}
      <PostOpportunityModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onOpportunityCreated={handleCreated}
      />
    </div>
  );
}
