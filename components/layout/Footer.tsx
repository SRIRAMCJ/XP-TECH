import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Instagram, Linkedin, Heart, ShieldCheck, ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative w-full border-t border-[#F4E7D7] dark:border-[#3E2468] bg-[#FAF3E8]/80 dark:bg-[#150A26] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden p-1 bg-white dark:bg-[#23153C] border border-[#EC1E79]/30 shadow-sm">
                <Image
                  src="/xp-tech-logo.png"
                  alt="XP-Tech Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-[#2B1A4A] dark:text-[#FAF3E8]">
                  XP<span className="xp-gradient-text">-TECH</span>
                </span>
                <span className="text-[10px] uppercase font-semibold text-[#EC1E79] dark:text-[#FFA07A]">
                  XperienceTechCommunity
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#4A5568] dark:text-[#D1C4E9] max-w-sm leading-relaxed">
              Where Tech Meets People. A global ecosystem for students, founders, professionals, and startups to connect, build, and grow together.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FF6B35]/10 via-[#EC1E79]/10 to-[#5B2A86]/10 border border-[#EC1E79]/20 text-xs font-semibold text-[#5B2A86] dark:text-[#FFA07A]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Chennai-Rooted · Globally Growing
            </div>

            {/* Social Channels */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/xperiencetech-community/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] text-[#5B2A86] dark:text-[#D1C4E9] hover:text-[#EC1E79] hover:border-[#EC1E79]/40 hover:shadow-md transition-all"
                aria-label="XP-Tech LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/xperiencetechcommunity/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] text-[#EC1E79] dark:text-[#FFA07A] hover:border-[#EC1E79]/40 hover:shadow-md transition-all"
                aria-label="XP-Tech Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:xperttech.us@gmail.com"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-[#23153C] border border-[#F4E7D7] dark:border-[#3E2468] text-[#FF6B35] hover:border-[#EC1E79]/40 hover:shadow-md transition-all"
                aria-label="Email XP-Tech"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8]">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-[#4A5568] dark:text-[#D1C4E9]">
              <li>
                <Link href="/" className="hover:text-[#EC1E79] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#EC1E79] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="hover:text-[#EC1E79] transition-colors">
                  What We Do (14 Pillars)
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-[#EC1E79] transition-colors">
                  Founders & Team
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#EC1E79] transition-colors">
                  Events & Meetups
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ecosystem */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8]">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-sm text-[#4A5568] dark:text-[#D1C4E9]">
              <li>
                <Link href="/opportunities" className="hover:text-[#EC1E79] transition-colors">
                  Opportunities Board
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-[#EC1E79] transition-colors">
                  Join Community
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#EC1E79] transition-colors">
                  Blog & Tech Updates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#EC1E79] transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#EC1E79] transition-colors flex items-center gap-1">
                  Admin Console <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Direct Inquiries */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2B1A4A] dark:text-[#FAF3E8]">
              Direct Inquiries
            </h4>
            <p className="text-xs text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
              Have questions, partnership proposals, or want to host a meetup? Reach out directly to our founders.
            </p>
            <a
              href="mailto:xperttech.us@gmail.com"
              className="inline-block text-xs font-semibold text-[#EC1E79] dark:text-[#FFA07A] hover:underline break-all"
            >
              xperttech.us@gmail.com
            </a>
            <div className="pt-2">
              <Link
                href="/api/health"
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                System Health: 99.98% Uptime
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-[#F4E7D7] dark:border-[#3E2468] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#718096] dark:text-[#A0AEC0]">
          <p>© {new Date().getFullYear()} XperienceTechCommunity (XP-Tech). All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-[#EC1E79] fill-current" /> in Chennai for builders worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
