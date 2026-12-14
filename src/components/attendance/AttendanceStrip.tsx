import React from 'react';
import { attendanceCodeToState, attendanceStateMeta, timelineDates } from '../../data/attendance';
import { cn } from '../../utils/cn';

interface AttendanceStripProps {
  days: string;
  personName: string;
  className?: string;
}

export function AttendanceStrip({ days, personName, className }: AttendanceStripProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {days.split('').map((code, index) => {
        const state = attendanceCodeToState[code] ?? 'Holiday';
        const meta = attendanceStateMeta[state];
        return (
          <span
            key={`${code}-${index}`}
            title={`${timelineDates[index] ?? ''} — ${state}`}
            className={cn(
              'h-5 w-2.5 rounded-sm',
              meta.swatch,
              state === 'Holiday' && 'opacity-60'
            )}>
            
            <span className="sr-only">{`${personName}, ${timelineDates[index] ?? ''}: ${state}`}</span>
          </span>);

      })}
    </div>);

}