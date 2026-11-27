'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BlogPostItem } from '@/lib/types';
import { INITIAL_BLOG_POSTS } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { GradientButton } from '@/components/ui/GradientButton';
import { BookOpen, Calendar, Clock, User, Search, ArrowRight, Sparkles } from 'lucide-react';

const CATEGORIES = ['ALL', 'AI & ML', 'Engineering', 'Founder Stories', 'Community'];

export default function BlogPage() {
  const [posts] = useState<BlogPostItem[]>(INITIAL_BLOG_POSTS);
  const [selectedCat, setSelectedCat] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = posts.filter((p) => {
    const matchesCat = selectedCat === 'ALL' || p.category.toUpperCase() === selectedCat.toUpperCase();
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="gradient" size="md">
            Blog & Updates
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
            Curated Insights on <span className="xp-gradient-text">Tech & Growth</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
            Unfiltered breakdowns of AI architectures, startup learnings, and community stories straight from founders and practicing engineers.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/70 dark:bg-[#23153C]/70 backdrop-blur-md border border-[#F4E7D7] dark:border-[#3E2468]">
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCat === cat
                    ? 'bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white shadow-sm'
                    : 'text-[#4A5568] dark:text-[#D1C4E9] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search articles by topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] bg-white dark:bg-[#1A0F2E] text-xs text-[#2B1A4A] dark:text-[#FAF3E8] focus:outline-none focus:border-[#EC1E79]"
            />
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post) => (
            <Card
              key={post.id}
              className="flex flex-col justify-between p-0 overflow-hidden group border hover:border-[#EC1E79]/40"
            >
              {/* Cover Image banner */}
              <div className="h-48 relative bg-gradient-to-tr from-[#2B1A4A] via-[#5B2A86] to-[#EC1E79] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(${post.coverImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute top-3 left-3">
                  <Badge variant="gradient" size="sm">
                    {post.category}
                  </Badge>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#FFA07A]" />
                    {post.publishedDate}
                  </span>
                  <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-[11px]">
                    <Clock className="w-3 h-3 text-[#EC1E79]" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8] group-hover:text-[#EC1E79] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#4A5568] dark:text-[#D1C4E9] line-clamp-3 mt-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F4E7D7] dark:border-[#3E2468] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#EC1E79] text-white flex items-center justify-center text-[10px] font-bold">
                      {post.author.name[0]}
                    </div>
                    <span className="text-xs font-semibold text-[#718096] dark:text-[#A0AEC0]">
                      {post.author.name}
                    </span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#EC1E79] hover:text-[#FF6B35] transition-colors"
                  >
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
