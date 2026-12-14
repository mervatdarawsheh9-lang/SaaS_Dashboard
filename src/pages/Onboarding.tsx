import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDays, format, parseISO } from 'date-fns';
import { toast } from 'sonner';
import { CheckIcon, SparklesIcon, UserPlusIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { EmptyState } from '../components/ui/EmptyState';
import { onboardingBuddy, onboardingCohort, onboardingTemplate } from '../data/onboarding';
import { useHrStore } from '../contexts/HrStore';
import { useOnboardingProgress } from '../hooks/useHrIntelligence';
import { fullName } from '../data/employees';
import { branchLabel } from '../data/branches';
import { formatDate } from '../utils/format';
import { cn } from '../utils/cn';

const ownerTone = {
  'People Ops': 'accent',
  IT: 'slate',
  Manager: 'gold',
  Employee: 'clay',
  Facilities: 'neutral'
} as const;

export function OnboardingPage() {
  const { employees, byId, toggleOnboardingTask } = useHrStore();
  const progress = useOnboardingProgress();

  const cohort = employees.filter(
    (person) => onboardingCohort.includes(person.id) || person.tenureYears < 0.25
  );
  const [selectedId, setSelectedId] = useState<string>(cohort[0]?.id ?? '');
  const selected = byId[selectedId] ?? cohort[0];

  if (!selected) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Onboarding journeys"
          description="Every new hire gets a twelve-task checklist generated automatically from their start date." />
        
        <Card>
          <EmptyState
            icon={UserPlusIcon}
            title="No one is currently onboarding"
            message="Add an employee and a checklist is created for them straight away."
            action={
            <Link to="/employees/new">
                <Button variant="primary">Add employee</Button>
              </Link>
            } />
          
        </Card>
      </div>);

  }

  const done = progress[selected.id] ?? [];
  const completed = onboardingTemplate.filter((task) => done.includes(task.id)).length;
  const percent = Math.round(completed / onboardingTemplate.length * 100);
  const buddy = byId[onboardingBuddy[selected.id] ?? 'e-1005'];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Onboarding journeys"
        description="A checklist is generated for every new hire from their start date. Ticking a task writes to the audit log and clears the matching HR alert."
        meta={
        <>
            <span className="text-xs text-ink-muted">{cohort.length} people onboarding</span>
            <span className="text-xs text-ink-muted">Template: {onboardingTemplate.length} tasks</span>
          </>
        }
        actions={
        <Link to="/employees/new">
            <Button variant="primary" icon={UserPlusIcon}>
              Add employee
            </Button>
          </Link>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-3">
          {cohort.map((person) => {
            const personDone = progress[person.id] ?? [];
            const personCompleted = onboardingTemplate.filter((task) => personDone.includes(task.id)).length;
            const personPercent = Math.round(personCompleted / onboardingTemplate.length * 100);
            const active = person.id === selected.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() => setSelectedId(person.id)}
                aria-pressed={active}
                className={cn(
                  'w-full rounded-2xl border p-4 text-left transition-colors duration-150 ease-soft',
                  active ? 'border-ink/25 bg-surface shadow-raised' : 'border-line bg-surface shadow-card hover:border-line-strong'
                )}>
                
                <div className="flex items-center gap-3">
                  <Avatar name={fullName(person)} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{fullName(person)}</span>
                    <span className="block truncate text-2xs text-ink-muted">
                      {person.jobTitle} · {branchLabel(person.branchId)}
                    </span>
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between text-2xs">
                  <span className="text-ink-muted">
                    {personCompleted} / {onboardingTemplate.length} tasks
                  </span>
                  <span className="font-medium tabular-nums text-ink">{personPercent}%</span>
                </div>
                <Progress
                  className="mt-1.5"
                  value={personPercent}
                  label={`${fullName(person)} onboarding progress`}
                  tone={personPercent === 100 ? 'accent' : personPercent < 50 ? 'clay' : 'gold'} />
                
              </button>);

          })}
        </div>

        <div className="space-y-4">
          <Card as="section">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <Avatar name={fullName(selected)} size="lg" />
                <div className="min-w-0">
                  <Link
                    to={`/employees/${selected.id}`}
                    className="text-lg font-semibold tracking-tight text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                    
                    {fullName(selected)}
                  </Link>
                  <p className="mt-0.5 text-sm text-ink-soft">
                    {selected.jobTitle} · {selected.department}
                  </p>
                  <p className="mt-2 text-xs text-ink-muted">
                    Started {formatDate(selected.startDate)} · {branchLabel(selected.branchId)} ·{' '}
                    {selected.employmentType}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Buddy · {buddy ? fullName(buddy) : '—'} · Manager ·{' '}
                    {selected.managerId && byId[selected.managerId] ? fullName(byId[selected.managerId]) : 'Unassigned'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-4xl leading-none tracking-tightest text-ink">
                  {completed}
                  <span className="text-xl text-ink-faint">/{onboardingTemplate.length}</span>
                </p>
                <p className="mt-1 text-xs text-ink-muted">tasks completed · {percent}%</p>
              </div>
            </div>
            <Progress
              className="mt-5"
              value={percent}
              label="Onboarding completion"
              tone={percent === 100 ? 'accent' : percent < 50 ? 'clay' : 'gold'} />
            
            {percent === 100 ?
            <p className="mt-4 flex items-center gap-2 rounded-lg bg-accent-soft px-3 py-2.5 text-xs text-accent-ink">
                <SparklesIcon className="h-4 w-4" />
                Onboarding complete. The probation checkpoints take over from here.
              </p> :
            null}
          </Card>

          <Card as="section" flush>
            <div className="p-5 pb-4">
              <CardHeader
                title="Checklist"
                description="Due dates are relative to the start date. Owners are notified automatically."
                action={
                <Button
                  size="sm"
                  icon={CheckIcon}
                  onClick={() => {
                    onboardingTemplate.
                    filter((task) => !done.includes(task.id)).
                    forEach((task) => toggleOnboardingTask(selected.id, task.id));
                    toast.success('All remaining tasks marked complete', {
                      description: fullName(selected)
                    });
                  }}>
                  
                    Complete all
                  </Button>
                } />
              
            </div>
            <ul className="divide-y divide-line border-t border-line">
              {onboardingTemplate.map((task) => {
                const isDone = done.includes(task.id);
                const dueDate = format(addDays(parseISO(selected.startDate), task.offsetDays), 'yyyy-MM-dd');
                return (
                  <li key={task.id} className="flex flex-wrap items-start gap-3 px-5 py-3.5">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      onClick={() => {
                        toggleOnboardingTask(selected.id, task.id);
                        toast.success(isDone ? 'Task reopened' : 'Task completed', { description: task.label });
                      }}
                      className={cn(
                        'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-soft',
                        isDone ?
                        'border-accent bg-accent text-white' :
                        'border-line-strong bg-surface hover:border-ink-faint'
                      )}>
                      
                      {isDone ? <CheckIcon className="h-3 w-3" /> : null}
                      <span className="sr-only">{task.label}</span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          'text-sm',
                          isDone ? 'text-ink-faint line-through' : 'font-medium text-ink'
                        )}>
                        
                        {task.label}
                      </p>
                      <p className="mt-1 text-2xs leading-relaxed text-ink-muted">{task.note}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge tone={ownerTone[task.owner]}>{task.owner}</Badge>
                      <Badge tone={task.priority === 'High' ? 'rose' : task.priority === 'Medium' ? 'clay' : 'neutral'}>
                        {task.priority}
                      </Badge>
                      <span className="w-24 text-right text-2xs text-ink-faint">{formatDate(dueDate)}</span>
                    </div>
                  </li>);

              })}
            </ul>
          </Card>
        </div>
      </div>
    </div>);

}