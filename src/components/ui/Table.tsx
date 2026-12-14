import React from 'react';
import { cn } from '../../utils/cn';

interface TableProps {
  children: React.ReactNode;
  className?: string;
  /** Accessible description of the table contents. */
  caption: string;
}

export function Table({ children, className, caption }: TableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={cn('w-full min-w-[720px] border-collapse text-left', className)}>
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>);

}

export function Th({
  children,
  className,
  align = 'left'




}: {children?: React.ReactNode;className?: string;align?: 'left' | 'right' | 'center';}) {
  return (
    <th
      scope="col"
      className={cn(
        'border-b border-line bg-subtle/60 px-4 py-2.5 text-2xs font-semibold uppercase tracking-wide text-ink-muted',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center',
        className
      )}>
      
      {children}
    </th>);

}

export function Td({
  children,
  className,
  align = 'left'




}: {children?: React.ReactNode;className?: string;align?: 'left' | 'right' | 'center';}) {
  return (
    <td
      className={cn(
        'border-b border-line px-4 py-3 align-middle text-sm text-ink-soft',
        align === 'right' && 'text-right',
        align === 'center' && 'text-center',
        className
      )}>
      
      {children}
    </td>);

}

export function Tr({
  children,
  className,
  interactive = false,
  onClick





}: {children: React.ReactNode;className?: string;interactive?: boolean;onClick?: () => void;}) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        'last:[&>td]:border-b-0',
        interactive && 'cursor-pointer transition-colors duration-150 ease-soft hover:bg-subtle/70',
        className
      )}>
      
      {children}
    </tr>);

}