import React from 'react';
import { cn } from '../../utils/cn';

export interface Segment {
  label: string;
  value: number;
  /** Tailwind background utility, e.g. bg-accent. */
  tone: string;
}

interface StackedBarProps {
  segments: Segment[];
  className?: string;
  /** Renders a wrapping legend with counts underneath the bar. */
  showLegend?: boolean;
  label: string;
}

export function StackedBar({ segments, className, showLegend = true, label }: StackedBarProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;

  return (
    <div className={className}>
      <div
        className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-subtle"
        role="img"
        aria-label={`${label}: ${segments.map((s) => `${s.label} ${s.value}`).join(', ')}`}>
        
        {segments.
        filter((segment) => segment.value > 0).
        map((segment) =>
        <div
          key={segment.label}
          className={cn('h-full first:rounded-l-full last:rounded-r-full', segment.tone)}
          style={{ width: `${segment.value / total * 100}%` }} />

        )}
      </div>
      {showLegend ?
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
          {segments.map((segment) =>
        <li key={segment.label} className="flex items-center gap-1.5 text-xs text-ink-muted">
              <span className={cn('h-2 w-2 rounded-sm', segment.tone)} aria-hidden="true" />
              {segment.label}
              <span className="font-medium tabular-nums text-ink-soft">{segment.value}</span>
            </li>
        )}
        </ul> :
      null}
    </div>);

}