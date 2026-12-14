import React from 'react';
import { cn } from '../../utils/cn';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  className?: string;
}

export function Toggle({ checked, onChange, label, description, className }: ToggleProps) {
  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <span className="min-w-0">
        <span className="block text-sm text-ink">{label}</span>
        {description ? <span className="mt-0.5 block text-2xs leading-relaxed text-ink-muted">{description}</span> : null}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors duration-150 ease-soft',
          checked ? 'bg-accent' : 'bg-line-strong'
        )}>
        
        <span
          className={cn(
            'absolute top-0.5 h-4 w-4 rounded-full bg-surface shadow-card transition-transform duration-150 ease-soft',
            checked ? 'translate-x-[1.125rem]' : 'translate-x-0.5'
          )} />
        
      </button>
    </div>);

}