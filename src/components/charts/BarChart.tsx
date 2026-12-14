import React from 'react';
import { cn } from '../../utils/cn';

export interface BarDatum {
  label: string;
  value: number;
  /** Optional second, lighter value stacked behind the main bar. */
  ghost?: number;
}

interface BarChartProps {
  data: BarDatum[];
  tone?: string;
  ghostTone?: string;
  height?: number;
  formatValue?: (value: number) => string;
  className?: string;
  caption: string;
}

export function BarChart({
  data,
  tone = 'bg-accent',
  ghostTone = 'bg-line-strong',
  height = 132,
  formatValue = (value) => String(value),
  className,
  caption
}: BarChartProps) {
  const max = Math.max(...data.map((item) => Math.max(item.value, item.ghost ?? 0)), 1);

  return (
    <figure className={cn('w-full', className)}>
      <figcaption className="sr-only">{caption}</figcaption>
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((item) =>
        <div key={item.label} className="group flex h-full min-w-0 flex-1 flex-col justify-end gap-1.5">
            <span className="text-center text-2xs font-medium tabular-nums text-ink-muted">
              {formatValue(item.value)}
            </span>
            <div className="relative flex h-full items-end">
              {typeof item.ghost === 'number' ?
            <div
              className={cn('absolute bottom-0 w-full rounded-t-md opacity-50', ghostTone)}
              style={{ height: `${item.ghost / max * 100}%` }} /> :

            null}
              <div
              className={cn('relative w-full rounded-t-md transition-[height] duration-300 ease-soft', tone)}
              style={{ height: `${item.value / max * 100}%` }} />
            
            </div>
          </div>
        )}
      </div>
      <div className="mt-2 flex gap-2 border-t border-line pt-2">
        {data.map((item) =>
        <span key={item.label} className="min-w-0 flex-1 truncate text-center text-2xs text-ink-faint">
            {item.label}
          </span>
        )}
      </div>
    </figure>);

}