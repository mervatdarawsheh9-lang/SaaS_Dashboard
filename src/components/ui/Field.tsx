import React from 'react';
import { cn } from '../../utils/cn';

export const controlClasses =
'w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-ink placeholder:text-ink-faint ' +
'transition-colors duration-150 ease-soft hover:border-ink-faint focus:border-accent focus:outline-none ' +
'focus:ring-2 focus:ring-accent/25 disabled:bg-subtle disabled:text-ink-muted';

interface FieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Field({ label, htmlFor, hint, error, required, className, children }: FieldProps) {
  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-1 text-sm font-medium text-ink-soft">
        {label}
        {required ?
        <span className="text-clay" aria-hidden="true">
            *
          </span> :
        null}
      </label>
      {children}
      {error ?
      <p className="mt-1.5 text-xs text-rose-ink">{error}</p> :
      hint ?
      <p className="mt-1.5 text-xs text-ink-muted">{hint}</p> :
      null}
    </div>);

}

export function TextInput({ className, ...rest }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(controlClasses, 'h-10', className)} {...rest} />;
}

export function TextArea({ className, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(controlClasses, 'py-2.5', className)} {...rest} />;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly string[];
}

export function Select({ options, className, ...rest }: SelectProps) {
  return (
    <select className={cn(controlClasses, 'h-10 appearance-none pr-8', className)} {...rest}>
      {options.map((option) =>
      <option key={option} value={option}>
          {option}
        </option>
      )}
    </select>);

}