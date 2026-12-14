import React from 'react';
import { cn } from '../../utils/cn';

export type BadgeTone = 'neutral' | 'accent' | 'clay' | 'gold' | 'rose' | 'slate';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-subtle text-ink-soft',
  accent: 'bg-accent-soft text-accent-ink',
  clay: 'bg-clay-soft text-clay-ink',
  gold: 'bg-gold-soft text-gold-ink',
  rose: 'bg-rose-soft text-rose-ink',
  slate: 'bg-slate-soft text-slate-ink'
};

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  /** Shows a small dot instead of relying on colour alone. */
  dot?: boolean;
  className?: string;
}

export function Badge({ children, tone = 'neutral', dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-2xs font-medium',
        tones[tone],
        className
      )}>
      
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" aria-hidden="true" /> : null}
      {children}
    </span>);

}