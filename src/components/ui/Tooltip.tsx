import React, { useState } from 'react';
import { cn } from '../../utils/cn';

interface TooltipProps {
  label: string;
  children: React.ReactNode;
  side?: 'top' | 'bottom';
  className?: string;
}

/** Lightweight hover/focus tooltip. Content is also exposed to screen readers. */
export function Tooltip({ label, children, side = 'top', className }: TooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}>
      
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none absolute left-1/2 z-40 w-max max-w-[15rem] -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1.5',
          'text-2xs leading-snug text-canvas shadow-pop transition-opacity duration-150 ease-soft',
          side === 'top' ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          open ? 'opacity-100' : 'opacity-0'
        )}>
        
        {label}
      </span>
    </span>);

}