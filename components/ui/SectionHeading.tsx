import React from 'react';
import { Badge } from './Badge';

interface SectionHeadingProps {
  pill?: string;
  title: string;
  gradientWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  pill,
  title,
  gradientWord,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl mb-12 ${alignClass} ${className}`}>
      {pill && (
        <Badge variant="gradient" size="md" className="mb-4 shadow-sm">
          {pill}
        </Badge>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-[#2B1A4A] dark:text-[#FAF3E8]">
        {title}{' '}
        {gradientWord && <span className="xp-gradient-text">{gradientWord}</span>}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#4A5568] dark:text-[#D1C4E9] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
