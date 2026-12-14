import React from 'react';
import { TrendingDownIcon, TrendingUpIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface Figure {
  label: string;
  value: string;
  delta: string;
  direction: 'up' | 'down' | 'flat';
  /** Whether an upward move is a good thing for this metric. */
  upIsGood: boolean;
  note: string;
}

const figures: Figure[] = [
{ label: 'Headcount', value: '16', delta: '+2', direction: 'up', upIsGood: true, note: '2 joiners, 1 leaver in August' },
{ label: 'Rolling attrition', value: '6.2%', delta: '−0.8pt', direction: 'down', upIsGood: false, note: 'Twelve-month, company-wide' },
{ label: 'August payroll', value: '€111.8k', delta: '+5.1%', direction: 'up', upIsGood: false, note: 'Gross, pending Finance sign-off' },
{ label: 'Avg. attendance', value: '94%', delta: '+1.2pt', direction: 'up', upIsGood: true, note: 'Last 14 working days' }];


export function KeyFigures() {
  return (
    <section
      aria-label="Key people figures"
      className="grid grid-cols-1 divide-y divide-line rounded-2xl border border-line bg-surface shadow-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
      
      {figures.map((figure, index) => {
        const good = figure.direction === 'up' ? figure.upIsGood : !figure.upIsGood;
        const Icon = figure.direction === 'up' ? TrendingUpIcon : TrendingDownIcon;
        return (
          <div
            key={figure.label}
            className={cn(
              'px-5 py-4',
              index > 0 && 'sm:border-l sm:border-line',
              index === 2 && 'sm:border-t sm:border-line lg:border-t-0',
              index === 3 && 'sm:border-t sm:border-line lg:border-t-0',
              index === 2 && 'sm:border-l-0 lg:border-l'
            )}>
            
            <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">{figure.label}</p>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tracking-tight tabular-nums text-ink">{figure.value}</span>
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-xs font-medium tabular-nums',
                  good ? 'text-accent-ink' : 'text-clay-ink'
                )}>
                
                <Icon className="h-3 w-3" />
                {figure.delta}
              </span>
            </p>
            <p className="mt-1.5 text-2xs leading-relaxed text-ink-muted">{figure.note}</p>
          </div>);

      })}
    </section>);

}