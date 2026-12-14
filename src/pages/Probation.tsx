import React from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { CheckIcon, ClockIcon, TimerIcon, XIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { EmptyState } from '../components/ui/EmptyState';
import { probationPlans } from '../data/probation';
import { useHrStore } from '../contexts/HrStore';
import { fullName } from '../data/employees';
import { branchLabel } from '../data/branches';
import { daysUntil, formatDate } from '../utils/format';
import { cn } from '../utils/cn';

export function ProbationPage() {
  const { byId, probationDecisions, setProbationDecision } = useHrStore();
  const plans = probationPlans.filter((plan) => byId[plan.employeeId]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Probation tracker"
        description="Where every probation stands, which checkpoint is due next, and the decision that has to be recorded before the end date."
        meta={
        <>
            <span className="text-xs text-ink-muted">{plans.length} people on probation</span>
            <span className="text-xs text-clay-ink">
              {plans.filter((plan) => daysUntil(plan.endDate) <= 30).length} ending within 30 days
            </span>
          </>
        } />
      

      {plans.length === 0 ?
      <Card>
          <EmptyState
          icon={TimerIcon}
          tone="positive"
          title="Nobody is on probation"
          message="New hires appear here automatically with 30, 60 and final checkpoints." />
        
        </Card> :

      <div className="space-y-4">
          {plans.map((plan) => {
          const person = byId[plan.employeeId];
          const manager = byId[plan.managerId];
          const remaining = Math.max(0, daysUntil(plan.endDate));
          const elapsed = Math.max(0, plan.totalDays - remaining);
          const percent = Math.round(elapsed / plan.totalDays * 100);
          const decision = probationDecisions[plan.employeeId] ?? plan.decision;
          const ending = remaining <= 30;

          return (
            <Card key={plan.employeeId} as="section">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <Avatar name={fullName(person)} size="lg" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                        to={`/employees/${person.id}`}
                        className="text-base font-semibold tracking-tight text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                        
                          {fullName(person)}
                        </Link>
                        <Badge tone={decision === 'Pending' ? 'gold' : decision === 'Confirm' ? 'accent' : 'rose'} dot>
                          {decision === 'Pending' ? 'Decision pending' : `Decision: ${decision}`}
                        </Badge>
                        {ending ? <Badge tone="clay">Ends in {remaining} days</Badge> : null}
                      </div>
                      <p className="mt-1 text-sm text-ink-soft">
                        {person.jobTitle} · {person.department} · {branchLabel(person.branchId)}
                      </p>
                      <p className="mt-2 text-xs text-ink-muted">
                        {formatDate(plan.startDate)} → {formatDate(plan.endDate)} · manager{' '}
                        {manager ? fullName(manager) : '—'} · evaluation {plan.evaluation.toLowerCase()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-4xl leading-none tracking-tightest text-ink">
                      {elapsed}
                      <span className="text-xl text-ink-faint">/{plan.totalDays}</span>
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">days completed · {remaining} remaining</p>
                  </div>
                </div>

                <Progress
                className="mt-5"
                value={percent}
                label={`${fullName(person)} probation progress`}
                tone={ending ? 'clay' : 'accent'} />
              

                <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                  {plan.checkpoints.map((checkpoint) =>
                <li
                  key={checkpoint.id}
                  className={cn(
                    'rounded-xl border p-4',
                    checkpoint.status === 'Due' ? 'border-accent/50 bg-accent-soft/40' : 'border-line bg-surface'
                  )}>
                  
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-ink">{checkpoint.label}</p>
                        {checkpoint.status === 'Completed' ?
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                            <CheckIcon className="h-3 w-3" />
                          </span> :

                    <ClockIcon className="h-4 w-4 text-ink-faint" />
                    }
                      </div>
                      <p className="mt-1.5 text-2xs text-ink-faint">Due {formatDate(checkpoint.dueDate)}</p>
                      <p className="mt-2 text-2xs leading-relaxed text-ink-muted">
                        {checkpoint.note || 'No notes recorded yet.'}
                      </p>
                    </li>
                )}
                </ol>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <p className="text-2xs text-ink-muted">
                    Recording a decision updates the employee record and the audit log.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                    size="sm"
                    variant="danger"
                    icon={XIcon}
                    onClick={() => {
                      setProbationDecision(person.id, 'Terminate');
                      toast.success('Termination recorded', { description: fullName(person) });
                    }}>
                    
                      Terminate
                    </Button>
                    <Button
                    size="sm"
                    icon={ClockIcon}
                    onClick={() => {
                      setProbationDecision(person.id, 'Extend');
                      toast.success('Probation extended', { description: fullName(person) });
                    }}>
                    
                      Extend probation
                    </Button>
                    <Button
                    size="sm"
                    variant="primary"
                    icon={CheckIcon}
                    onClick={() => {
                      setProbationDecision(person.id, 'Confirm');
                      toast.success('Employee confirmed', {
                        description: `${fullName(person)} is now active.`
                      });
                    }}>
                    
                      Confirm employee
                    </Button>
                  </div>
                </div>
              </Card>);

        })}
        </div>
      }
    </div>);

}