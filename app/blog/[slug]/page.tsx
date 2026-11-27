import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { xpDataStore } from '@/lib/data';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { GradientButton } from '@/components/ui/GradientButton';
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Linkedin,
  Instagram,
  Sparkles,
} from 'lucide-react';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = xpDataStore.getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found | XP-Tech' };

  return {
    title: `${post.title} | XP-Tech Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = xpDataStore.getBlogPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <article className="py-16 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#EC1E79] hover:text-[#FF6B35] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to all articles
        </Link>

        {/* Post Header */}
        <div className="space-y-4">
          <Badge variant="gradient" size="md">
            {post.category}
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8] leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#718096] dark:text-[#A0AEC0] pt-2">
            <span className="flex items-center gap-1.5 font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              {post.author.name}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#FFA07A]" />
              {post.publishedDate}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#EC1E79]" />
              {post.readTime}
            </span>
          </div>
        </div>

        {/* Feature Cover Image */}
        <div className="h-72 sm:h-96 w-full rounded-3xl overflow-hidden relative shadow-lg">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${post.coverImage})` }}
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-[#2B1A4A] dark:text-[#D1C4E9] leading-relaxed">
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('### ')) {
              return (
                <h3
                  key={idx}
                  className="text-2xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8] pt-4"
                >
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
              return (
                <p key={idx} className="font-bold text-base text-[#EC1E79]">
                  {paragraph.replace(/\*\*/g, '')}
                </p>
              );
            }
            return (
              <p key={idx} className="text-base sm:text-lg">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-[#F4E7D7] dark:border-[#3E2468] flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-semibold text-[#5B2A86] dark:text-[#D1C4E9]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Author Bio Box */}
        <Card className="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-[#EC1E79] text-white flex items-center justify-center text-xl font-bold shrink-0">
            {post.author.name[0]}
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
              Written by {post.author.name}
            </h4>
            <p className="text-xs font-semibold text-[#EC1E79]">
              {post.author.role}
            </p>
            <p className="text-xs text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed pt-1">
              Part of the XP-Tech editorial board sharing field experience on modern fullstack development, autonomous AI systems, and grassroots community growth.
            </p>
          </div>
        </Card>

        {/* Next Articles CTA */}
        <div className="text-center pt-8">
          <Link href="/blog">
            <GradientButton variant="secondary">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Explore More Articles
            </GradientButton>
          </Link>
        </div>
      </div>
    </article>
  );
}
