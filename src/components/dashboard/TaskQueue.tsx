import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { peopleOpsTasks } from '../../data/insights';
import { cn } from '../../utils/cn';

const urgencyStyles: Record<'today' | 'soon' | 'later', string> = {
  today: 'bg-clay-soft text-clay-ink',
  soon: 'bg-gold-soft text-gold-ink',
  later: 'bg-subtle text-ink-muted'
};

export function TaskQueue() {
  const dueToday = peopleOpsTasks.filter((task) => task.urgency === 'today').length;

  return (
    <section
      aria-labelledby="queue-heading"
      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card">
      
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="queue-heading" className="text-sm font-semibold tracking-tight text-ink">
            Your queue
          </h2>
          <p className="mt-1 text-xs text-ink-muted">Everything waiting on People Ops, most urgent first.</p>
        </div>
        <span className="rounded-lg bg-subtle px-2.5 py-1 text-2xs font-medium text-ink-soft">
          {peopleOpsTasks.length} open
        </span>
      </div>

      <p className="mt-5 flex items-baseline gap-2.5">
        <span className="font-display text-6xl leading-none tracking-tightest text-ink">{dueToday}</span>
        <span className="max-w-[14rem] text-sm leading-snug text-ink-muted">
          items need a decision <span className="text-ink-soft">today</span>
        </span>
      </p>

      <ul className="mt-6 divide-y divide-line border-t border-line">
        {peopleOpsTasks.map((task) =>
        <li key={task.id}>
            <Link
            to={task.to}
            className="group flex items-center gap-3 py-3 transition-colors duration-150 ease-soft hover:text-ink">
            
              <span
              className={cn(
                'w-[5.5rem] shrink-0 rounded-md px-2 py-0.5 text-center text-2xs font-medium',
                urgencyStyles[task.urgency]
              )}>
              
                {task.due}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-ink-soft group-hover:text-ink">{task.label}</span>
                <span className="block text-2xs text-ink-faint">Owner · {task.owner}</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-faint transition-transform duration-150 ease-soft group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          </li>
        )}
      </ul>
    </section>);

}