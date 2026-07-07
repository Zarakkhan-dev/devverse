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
      className={`glass-card rounded-2xl ${hover ? 'hover:shadow-lg hover:shadow-[var(--accent-glow)] hover:border-[var(--accent)] transition-all duration-300' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
