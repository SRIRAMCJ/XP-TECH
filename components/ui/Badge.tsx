import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gradient' | 'orange' | 'pink' | 'purple' | 'neutral' | 'success';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'gradient',
  size = 'sm',
  className = '',
}: BadgeProps) {
  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 font-semibold tracking-wide',
    md: 'text-xs px-3.5 py-1 font-semibold tracking-wide',
  };

  const variantStyles = {
    gradient:
      'bg-gradient-to-r from-[#FF6B35]/15 via-[#EC1E79]/15 to-[#5B2A86]/15 text-[#5B2A86] dark:text-[#FAF3E8] border border-[#EC1E79]/30',
    orange:
      'bg-[#FF6B35]/10 text-[#FF6B35] dark:text-[#FFA07A] border border-[#FF6B35]/25',
    pink:
      'bg-[#EC1E79]/10 text-[#EC1E79] dark:text-[#FF80BF] border border-[#EC1E79]/25',
    purple:
      'bg-[#5B2A86]/10 text-[#5B2A86] dark:text-[#D1C4E9] border border-[#5B2A86]/25',
    neutral:
      'bg-black/5 dark:bg-white/10 text-[#2B1A4A] dark:text-[#E2E8F0] border border-black/10 dark:border-white/10',
    success:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
