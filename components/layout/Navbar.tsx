'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useTheme } from './ThemeContext';
import { Sun, Moon, Menu, X, Sparkles, Shield } from 'lucide-react';
import { GradientButton } from '../ui/GradientButton';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'What We Do', href: '/what-we-do' },
  { name: 'Team', href: '/team' },
  { name: 'Events', href: '/events' },
  { name: 'Opportunities', href: '/opportunities' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#FDF6EC]/85 dark:bg-[#1A0F2E]/85 border-b border-[#F4E7D7]/80 dark:border-[#3E2468]/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden p-1 bg-white/80 dark:bg-[#23153C] border border-[#EC1E79]/30 shadow-sm group-hover:shadow-[0_0_20px_rgba(236,30,121,0.35)] transition-all">
              <Image
                src="/xp-tech-logo.png"
                alt="XP-Tech Logo"
                width={44}
                height={44}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight leading-none text-[#2B1A4A] dark:text-[#FAF3E8]">
                XP<span className="xp-gradient-text">-TECH</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-[#EC1E79] dark:text-[#FFA07A]">
                Community
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
                    isActive
                      ? 'text-[#EC1E79] dark:text-[#FFA07A] bg-black/5 dark:bg-white/5'
                      : 'text-[#4A5568] dark:text-[#D1C4E9] hover:text-[#2B1A4A] dark:hover:text-[#FAF3E8] hover:bg-black/[0.03] dark:hover:bg-white/[0.03]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {/* Admin Portal Link */}
            <Link
              href="/admin"
              className="p-2.5 rounded-xl border border-transparent hover:border-[#5B2A86]/20 text-[#5B2A86] dark:text-[#D1C4E9] hover:bg-black/5 dark:hover:bg-white/5 transition-all"
              title="Admin Command Center"
            >
              <Shield className="w-4 h-4" />
            </Link>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-[#F4E7D7] dark:border-[#3E2468] text-[#2B1A4A] dark:text-[#FAF3E8] bg-white/70 dark:bg-[#23153C]/70 hover:border-[#EC1E79]/40 transition-all cursor-pointer"
              aria-label="Toggle light and dark mode"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Warm Cream Light Mode'}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-[#5B2A86]" />
              ) : (
                <Sun className="w-4 h-4 text-[#FFA07A]" />
              )}
            </button>

            {/* Join CTA */}
            <Link href="/join">
              <GradientButton size="sm" className="shadow-md">
                <Sparkles className="w-4 h-4" />
                Join XP-Tech
              </GradientButton>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[#F4E7D7] dark:border-[#3E2468] text-[#2B1A4A] dark:text-[#FAF3E8]"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#2B1A4A] dark:text-[#FAF3E8] hover:bg-black/5 dark:hover:bg-white/5"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#F4E7D7] dark:border-[#3E2468] bg-[#FDF6EC] dark:bg-[#1A0F2E] px-4 pt-4 pb-6 space-y-2 animate-in slide-in-from-top-2">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 text-base font-semibold rounded-xl ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#FF6B35] to-[#EC1E79]'
                    : 'text-[#4A5568] dark:text-[#D1C4E9] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 flex flex-col gap-2">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#5B2A86]/20 text-[#5B2A86] dark:text-[#D1C4E9] font-medium text-sm"
            >
              <Shield className="w-4 h-4" /> Admin Console
            </Link>
            <Link href="/join" onClick={() => setMobileMenuOpen(false)}>
              <GradientButton className="w-full py-3">
                <Sparkles className="w-4 h-4" />
                Join Community
              </GradientButton>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
