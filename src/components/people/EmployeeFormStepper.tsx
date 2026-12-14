import React from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface StepDefinition {
  id: string;
  title: string;
  description: string;
}

interface EmployeeFormStepperProps {
  steps: StepDefinition[];
  current: number;
  onSelect: (index: number) => void;
}

export function EmployeeFormStepper({ steps, current, onSelect }: EmployeeFormStepperProps) {
  return (
    <ol className="space-y-1">
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => onSelect(index)}
              disabled={index > current}
              aria-current={active ? 'step' : undefined}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ease-soft',
                active && 'bg-surface shadow-card',
                !active && index <= current && 'hover:bg-subtle',
                index > current && 'cursor-not-allowed opacity-60'
              )}>
              
              <span
                className={cn(
                  'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-2xs font-semibold',
                  done && 'bg-accent text-white',
                  active && 'bg-ink text-canvas',
                  !done && !active && 'bg-subtle text-ink-faint'
                )}>
                
                {done ? <CheckIcon className="h-3 w-3" /> : index + 1}
              </span>
              <span className="min-w-0">
                <span className={cn('block text-sm', active ? 'font-medium text-ink' : 'text-ink-soft')}>
                  {step.title}
                </span>
                <span className="mt-0.5 block text-2xs leading-relaxed text-ink-muted">{step.description}</span>
              </span>
            </button>
          </li>);

      })}
    </ol>);

}