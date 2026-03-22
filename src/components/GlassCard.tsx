'use client';

import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <div
      className={`
        backdrop-blur-md bg-white/10 border border-white/20 rounded-xl
        ${hover ? 'hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
