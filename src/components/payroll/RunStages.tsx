import React from 'react';
import { CheckIcon } from 'lucide-react';
import { payrollChecklist } from '../../data/payroll';
import { employeeName } from '../../data/employees';
import { cn } from '../../utils/cn';

export function RunStages() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {payrollChecklist.map((stage, index) => {
        const done = stage.state === 'done';
        const current = stage.state === 'current';
        return (
          <li
            key={stage.id}
            className={cn(
              'relative rounded-xl border p-4',
              current ? 'border-accent/50 bg-accent-soft/40' : 'border-line bg-surface'
            )}>
            
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-2xs font-semibold',
                  done && 'bg-accent text-white',
                  current && 'bg-ink text-canvas',
                  stage.state === 'todo' && 'bg-subtle text-ink-faint'
                )}>
                
                {done ? <CheckIcon className="h-3 w-3" /> : index + 1}
              </span>
              <p className={cn('text-sm', current ? 'font-semibold text-ink' : 'font-medium text-ink-soft')}>
                {stage.label}
              </p>
            </div>
            <p className="mt-2 text-2xs leading-relaxed text-ink-muted">{stage.detail}</p>
            <p className="mt-2 text-2xs text-ink-faint">Owner · {employeeName(stage.owner)}</p>
          </li>);

      })}
    </ol>);

}