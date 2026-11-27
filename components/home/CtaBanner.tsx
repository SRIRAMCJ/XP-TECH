import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { GradientButton } from '../ui/GradientButton';

export function CtaBanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 bg-gradient-to-r from-[#FF6B35] via-[#EC1E79] to-[#5B2A86] text-white shadow-2xl">
          {/* Subtle overlay texture */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-black/30 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome To The Future Of Tech Community
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight !text-white text-white drop-shadow-sm">
              Ready to Connect, Build & Grow With Us?
            </h2>

            <p className="text-base sm:text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
              Join students, founders, and professionals in Chennai and across the globe. Membership is 100% free and community-driven.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link href="/join">
                <button className="px-8 py-4 rounded-2xl bg-white text-[#2B1A4A] font-extrabold text-base shadow-xl hover:bg-[#FDF6EC] hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#EC1E79]" />
                  Join XP-Tech Community
                  <ArrowRight className="w-4 h-4 text-[#5B2A86]" />
                </button>
              </Link>
              <a
                href="mailto:xperttech.us@gmail.com"
                className="px-6 py-4 rounded-2xl bg-black/20 hover:bg-black/30 text-white font-bold text-sm border border-white/20 transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Contact Organizers
              </a>
            </div>

            <div className="pt-6 flex items-center justify-center gap-6 text-xs text-white/80">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-white" /> Zero Spam Policy
              </span>
              <span>·</span>
              <span>No Membership Fees</span>
              <span>·</span>
              <span>Chennai Hub & Global Discord</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
