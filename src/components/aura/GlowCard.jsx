import React from 'react';
import { cn } from '@/lib/utils';

export default function GlowCard({ 
  children, 
  className = '', 
  glow = false,
  glowColor = 'indigo'
}) {
  const glowColorMap = {
    indigo: 'drop-shadow-[0_0_20px_rgba(99,102,241,0.5)]',
    green: 'drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]',
    cyan: 'drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]',
    amber: 'drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]',
    red: 'drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]',
    violet: 'drop-shadow-[0_0_20px_rgba(139,92,246,0.5)]',
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-white/[0.1] bg-white/[0.05] backdrop-blur-sm',
        glow && glowColorMap[glowColor],
        className
      )}
    >
      {children}
    </div>
  );
}