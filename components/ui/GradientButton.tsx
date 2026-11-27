import React from 'react';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  className?: string;
}

export function GradientButton({
  children,
  variant = 'primary',
  size = 'md',
  glow = true,
  className = '',
  ...props
}: GradientButtonProps) {
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs font-semibold rounded-lg',
    md: 'px-5 py-2.5 text-sm font-semibold rounded-xl',
    lg: 'px-7 py-3.5 text-base font-bold rounded-2xl',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#FF6B35] via-[#EC1E79] to-[#5B2A86] text-white hover:opacity-95 shadow-md active:scale-[0.98]',
    secondary:
      'bg-white dark:bg-[#23153C] text-[#2B1A4A] dark:text-[#FAF3E8] border border-[#F4E7D7] dark:border-[#3E2468] hover:border-[#EC1E79]/50 shadow-sm active:scale-[0.98]',
    outline:
      'bg-transparent text-[#2B1A4A] dark:text-[#FAF3E8] border-2 border-[#EC1E79] hover:bg-[#EC1E79]/10 active:scale-[0.98]',
    ghost:
      'bg-transparent text-[#2B1A4A] dark:text-[#FAF3E8] hover:bg-black/5 dark:hover:bg-white/5',
  };

  const glowClass = glow && variant === 'primary' ? 'hover:shadow-[0_0_30px_rgba(236,30,121,0.45)]' : '';

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${sizeClasses[size]} ${variantClasses[variant]} ${glowClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
