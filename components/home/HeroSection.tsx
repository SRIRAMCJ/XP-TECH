import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Calendar, Users, Rocket, ShieldCheck } from 'lucide-react';
import { GradientButton } from '../ui/GradientButton';
import { Badge } from '../ui/Badge';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Ambient background glow blobs */}
      <div className="blob-shape -top-20 -left-20 w-96 h-96 bg-[#FF6B35]/25"></div>
      <div className="blob-shape top-40 -right-20 w-[30rem] h-[30rem] bg-[#EC1E79]/20"></div>
      <div className="blob-shape -bottom-32 left-1/3 w-[26rem] h-[26rem] bg-[#5B2A86]/25"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-[#23153C]/80 border border-[#EC1E79]/30 shadow-sm backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EC1E79] animate-ping" />
              <span className="text-xs sm:text-sm font-bold tracking-wide uppercase text-[#5B2A86] dark:text-[#FFA07A]">
                Chennai-Rooted · Globally Growing
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#2B1A4A] dark:text-[#FAF3E8]">
              Where <span className="xp-gradient-text">Tech Meets People</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#4A5568] dark:text-[#D1C4E9] max-w-2xl leading-relaxed">
              A global community for students, founders, professionals & startups to connect, build, and grow together. We blend career acceleration with authentic human connection.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href="/join">
                <GradientButton size="lg" className="shadow-lg group">
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Join the Community
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </GradientButton>
              </Link>
              <Link href="/events">
                <GradientButton variant="secondary" size="lg">
                  <Calendar className="w-5 h-5 text-[#EC1E79]" />
                  Explore Upcoming Events
                </GradientButton>
              </Link>
            </div>

            {/* Value Indicators */}
            <div className="pt-6 border-t border-[#F4E7D7] dark:border-[#3E2468] w-full grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#2B1A4A] dark:text-[#FAF3E8]">
                  1,480+
                </p>
                <p className="text-xs font-semibold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider mt-0.5">
                  Builders & Founders
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold xp-gradient-text">
                  14
                </p>
                <p className="text-xs font-semibold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider mt-0.5">
                  Core Initiatives
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#5B2A86] dark:text-[#FFA07A]">
                  100%
                </p>
                <p className="text-xs font-semibold text-[#718096] dark:text-[#A0AEC0] uppercase tracking-wider mt-0.5">
                  Community Driven
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Column: Brand Card Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Decorative Glow Ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35] via-[#EC1E79] to-[#5B2A86] rounded-3xl blur-2xl opacity-40 animate-pulse-slow"></div>

              {/* Main Brand Card */}
              <div className="relative bg-white/90 dark:bg-[#23153C]/95 backdrop-blur-xl border border-[#F4E7D7] dark:border-[#3E2468] rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center space-y-6">
                {/* Logo with Soft Inner Container */}
                <div className="relative w-36 h-36 rounded-2xl bg-gradient-to-br from-[#FFF5ED] to-white dark:from-[#2E1C4E] dark:to-[#1A0F2E] p-4 border border-[#EC1E79]/30 shadow-inner flex items-center justify-center">
                  <Image
                    src="/xp-tech-logo.png"
                    alt="XP-Tech Interlocking Arrows Logo"
                    width={130}
                    height={130}
                    className="object-contain drop-shadow-md hover:scale-105 transition-transform"
                    priority
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-[#2B1A4A] dark:text-[#FAF3E8]">
                    Xperience<span className="xp-gradient-text">Tech</span>
                  </h3>
                  <p className="text-xs font-bold tracking-widest uppercase text-[#5B2A86] dark:text-[#D1C4E9]">
                    Community Profile — 2026
                  </p>
                </div>

                <div className="w-full bg-[#FAF3E8] dark:bg-[#1A0F2E] rounded-2xl p-4 border border-[#F4E7D7] dark:border-[#3E2468] text-left space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#4A5568] dark:text-[#D1C4E9]">Base Hub</span>
                    <span className="text-[#EC1E79] font-bold">Chennai, Tamil Nadu</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#4A5568] dark:text-[#D1C4E9]">Ecosystem</span>
                    <span className="text-[#5B2A86] dark:text-[#FFA07A] font-bold">Students, Founders & Pros</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#4A5568] dark:text-[#D1C4E9]">Official Email</span>
                    <span className="text-[#FF6B35] font-bold">xperttech.us@gmail.com</span>
                  </div>
                </div>

                {/* Floating Micro Badge */}
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#5B2A86] dark:text-[#D1C4E9]">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Verified Community Driven Platform
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
