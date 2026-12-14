import React from 'react';
import { cn } from '../../utils/cn';

export function Skeleton({ className }: {className?: string;}) {
  return <div className={cn('animate-pulse rounded-md bg-subtle', className)} />;
}

/** Placeholder used while a derived view is being recalculated. */
export function SkeletonRows({ rows = 4, className }: {rows?: number;className?: string;}) {
  return (
    <div className={cn('space-y-2.5', className)} aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }).map((_, index) =>
      <div key={index} className="flex items-center gap-3">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-3 flex-1" />
          <Skeleton className="h-3 w-16" />
        </div>
      )}
    </div>);

}