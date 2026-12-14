import React from 'react';
import { cn } from '../../utils/cn';

export interface DonutSlice {
  label: string;
  value: number;
  /** A concrete CSS colour so the SVG stroke and the legend stay in sync. */
  color: string;
}

interface DonutProps {
  slices: DonutSlice[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  className?: string;
  caption: string;
}

export function Donut({
  slices,
  size = 148,
  thickness = 16,
  centerLabel,
  centerValue,
  className,
  caption
}: DonutProps) {
  const total = slices.reduce((sum, slice) => sum + slice.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={cn('flex flex-wrap items-center gap-5', className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={`${caption}: ${slices.map((slice) => `${slice.label} ${slice.value}`).join(', ')}`}>
          
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#EFECE5"
            strokeWidth={thickness} />
          
          {slices.
          filter((slice) => slice.value > 0).
          map((slice) => {
            const length = slice.value / total * circumference;
            const dash = `${Math.max(0, length - 2)} ${circumference - Math.max(0, length - 2)}`;
            const rotation = offset / circumference * 360 - 90;
            offset += length;
            return (
              <circle
                key={slice.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth={thickness}
                strokeDasharray={dash}
                strokeLinecap="butt"
                transform={`rotate(${rotation} ${size / 2} ${size / 2})`} />);


          })}
        </svg>
        {centerValue ?
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-semibold tabular-nums text-ink">{centerValue}</span>
            {centerLabel ? <span className="text-2xs text-ink-muted">{centerLabel}</span> : null}
          </div> :
        null}
      </div>

      <ul className="min-w-0 flex-1 space-y-1.5">
        {slices.map((slice) =>
        <li key={slice.label} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: slice.color }} aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-ink-soft">{slice.label}</span>
            <span className="shrink-0 tabular-nums text-ink-muted">{slice.value}</span>
            <span className="w-10 shrink-0 text-right tabular-nums text-ink-faint">
              {Math.round(slice.value / total * 100)}%
            </span>
          </li>
        )}
      </ul>
    </div>);

}

/** Palette used consistently across the analytics charts. */
export const chartPalette = ['#5F7A63', '#AE7350', '#5D6B76', '#A98A3C', '#A65A5A', '#8A8577', '#3C5340'];