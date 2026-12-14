import React from 'react';
import { cn } from '../../utils/cn';

interface SegmentedControlProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  className
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex items-center gap-0.5 rounded-lg border border-line bg-subtle p-0.5', className)}>
      
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              'h-7 whitespace-nowrap rounded-md px-2.5 text-xs font-medium transition-colors duration-150 ease-soft',
              active ? 'bg-surface text-ink shadow-card' : 'text-ink-muted hover:text-ink-soft'
            )}>
            
            {option}
          </button>);

      })}
    </div>);

}