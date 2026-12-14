import React from 'react';
import { cn } from '../../utils/cn';

type ProgressTone = 'accent' | 'clay' | 'gold' | 'slate' | 'ink';

const tones: Record<ProgressTone, string> = {
  accent: 'bg-accent',
  clay: 'bg-clay',
  gold: 'bg-gold',
  slate: 'bg-slate',
  ink: 'bg-ink-soft'
};

interface ProgressProps {
  value: number;
  label?: string;
  tone?: ProgressTone;
  className?: string;
  /** Optional target marker rendered as a hairline on the track. */
  target?: number;
}

export function Progress({ value, label, tone = 'accent', className, target }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn('relative h-1.5 w-full overflow-hidden rounded-full bg-subtle', className)}>
      
      <div
        className={cn('h-full rounded-full transition-[width] duration-300 ease-soft', tones[tone])}
        style={{ width: `${clamped}%` }} />
      
      {typeof target === 'number' ?
      <span
        aria-hidden="true"
        className="absolute top-0 h-full w-px bg-ink/35"
        style={{ left: `${Math.max(0, Math.min(100, target))}%` }} /> :

      null}
    </div>);

}