import React from 'react';
import { cn } from '../../utils/cn';

interface EmptyStateProps {
  icon: React.ComponentType<{className?: string;}>;
  title: string;
  message: string;
  action?: React.ReactNode;
  className?: string;
  tone?: 'neutral' | 'positive';
}

export function EmptyState({ icon: Icon, title, message, action, className, tone = 'neutral' }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-2 px-6 py-14 text-center', className)}>
      <span
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-full',
          tone === 'positive' ? 'bg-accent-soft' : 'bg-subtle'
        )}>
        
        <Icon className={cn('h-5 w-5', tone === 'positive' ? 'text-accent-ink' : 'text-ink-faint')} />
      </span>
      <p className="text-sm font-medium text-ink">{title}</p>
      <p className="max-w-sm text-xs leading-relaxed text-ink-muted">{message}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>);

}