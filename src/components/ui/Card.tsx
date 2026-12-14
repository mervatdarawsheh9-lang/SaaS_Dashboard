import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'aside';
  /** Removes the padding so tables and lists can reach the card edges. */
  flush?: boolean;
}

export function Card({ children, className, as = 'div', flush = false }: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        'rounded-2xl border border-line bg-surface shadow-card',
        flush ? '' : 'p-5',
        className
      )}>
      
      {children}
    </Tag>);

}

interface CardHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  /** Renders the title as an h2 by default; pass 3 inside nested sections. */
  level?: 2 | 3;
}

export function CardHeader({ title, description, action, className, level = 2 }: CardHeaderProps) {
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <div className={cn('flex items-start justify-between gap-4', className)}>
      <div className="min-w-0">
        <Heading className={cn('font-semibold tracking-tight text-ink', level === 2 ? 'text-base' : 'text-sm')}>
          {title}
        </Heading>
        {description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>);

}