import React from 'react';
import { cn } from '../../utils/cn';

interface FunnelProps {
  stages: {label: string;value: number;}[];
  className?: string;
}

/**
 * Recruitment funnel. Bar width is proportional to the widest stage so the
 * drop-off between stages is the thing you read first.
 */
export function Funnel({ stages, className }: FunnelProps) {
  const peak = Math.max(1, ...stages.map((stage) => stage.value));

  return (
    <ol className={cn('space-y-3', className)}>
      {stages.map((stage, index) => {
        const width = stage.value / peak * 100;
        const previous = index === 0 ? null : stages[index - 1].value;
        const conversion = previous && previous > 0 ? Math.round(stage.value / previous * 100) : null;

        return (
          <li key={stage.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-ink-soft">{stage.label}</span>
              <span className="flex items-baseline gap-2.5">
                <span className="text-base font-semibold tabular-nums text-ink">{stage.value}</span>
                {conversion !== null ?
                <span className="w-12 text-right text-xs tabular-nums text-ink-faint">{conversion}%</span> :

                <span className="w-12 text-right text-xs text-ink-faint">—</span>
                }
              </span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-subtle">
              <div
                className={cn(
                  'h-full rounded-full transition-[width] duration-200 ease-soft',
                  index === stages.length - 1 ? 'bg-accent' : 'bg-slate'
                )}
                style={{ width: `${Math.max(2, width)}%` }} />
              
            </div>
          </li>);

      })}
    </ol>);

}