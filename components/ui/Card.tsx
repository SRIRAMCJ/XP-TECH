import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export function Card({
  children,
  className = '',
  hoverEffect = true,
  onClick,
}: CardProps) {
  const hoverStyles = hoverEffect
    ? 'hover:-translate-y-1 hover:shadow-xl hover:border-[#EC1E79]/40 transition-all duration-300'
    : '';

  return (
    <div
      onClick={onClick}
      className={`bg-white/85 dark:bg-[#23153C]/85 backdrop-blur-md border border-[#F4E7D7] dark:border-[#3E2468] rounded-2xl p-6 sm:p-7 shadow-sm ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
