import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { BellDotIcon, CheckCircle2Icon, CircleDotIcon, FilterXIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { controlClasses } from '../components/ui/Field';
import { useAlerts } from '../hooks/useHrIntelligence';
import { useHrStore } from '../contexts/HrStore';
import { alertTypeTone } from '../utils/alerts';
import { fullName, departments } from '../data/employees';
import { formatDate, daysUntil } from '../utils/format';
import { cn } from '../utils/cn';
import type { AlertStatus } from '../types/hr';

const priorities = ['All', 'High', 'Medium', 'Low'] as const;
const statuses = ['Open', 'In progress', 'Resolved', 'All'] as const;

export function AttentionCenterPage() {
  const [params, setParams] = useSearchParams();
  const alerts = useAlerts();
  const { byId, setAlertStatus } = useHrStore();

  const [priority, setPriority] = useState<(typeof priorities)[number]>(
    params.get('priority') as (typeof priorities)[number] ?? 'All'
  );
  const [status, setStatus] = useState<(typeof statuses)[number]>('Open');
  const [department, setDepartment] = useState('All departments');
  const [type, setType] = useState(params.get('type') ?? 'All types');

  const alertTypes = useMemo(
    () => Array.from(new Set(alerts.map((alert) => alert.type))).sort(),
    [alerts]
  );

  const visible = alerts.filter((alert) => {
    const matchesPriority = priority === 'All' || alert.priority === priority;
    const matchesStatus = status === 'All' || alert.status === status;
    const matchesDepartment = department === 'All departments' || alert.department === department;
    const matchesType = type === 'All types' || alert.type === type;
    return matchesPriority && matchesStatus && matchesDepartment && matchesType;
  });

  const openAlerts = alerts.filter((alert) => alert.status !== 'Resolved');
  const counts = {
    High: openAlerts.filter((alert) => alert.priority === 'High').length,
    Medium: openAlerts.filter((alert) => alert.priority === 'Medium').length,
    Low: openAlerts.filter((alert) => alert.priority === 'Low').length
  };

  const update = (id: string, next: AlertStatus, title: string) => {
    setAlertStatus(id, next);
    toast.success(next === 'Resolved' ? 'Alert resolved' : `Marked as ${next.toLowerCase()}`, {
      description: title
    });
  };

  const resetFilters = () => {
    setPriority('All');
    setStatus('Open');
    setDepartment('All departments');
    setType('All types');
    setParams({});
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="HR attention centre"
        description="Everything the system has detected that needs a human decision, derived live from contracts, documents, reviews, absence and risk."
        meta={
        <>
            <span className="text-xs text-ink-muted">{openAlerts.length} open items</span>
            <span className="text-xs text-ink-muted">Recalculated on every change</span>
          </>
        }
        actions={
        <Button icon={FilterXIcon} onClick={resetFilters}>
            Reset filters
          </Button>
        } />
      

      <section aria-label="Alerts by priority" className="grid gap-3 sm:grid-cols-3">
        {(['High', 'Medium', 'Low'] as const).map((level) => {
          const active = priority === level;
          return (
            <button
              key={level}
              type="button"
              onClick={() => setPriority(active ? 'All' : level)}
              aria-pressed={active}
              className={cn(
                'rounded-2xl border p-4 text-left transition-colors duration-150 ease-soft',
                active ? 'border-ink/25 bg-surface shadow-card' : 'border-line bg-surface/70 hover:bg-surface'
              )}>
              
              <p className="flex items-baseline gap-2">
                <span
                  className={cn(
                    'text-3xl font-semibold tabular-nums',
                    level === 'High' ? 'text-rose-ink' : level === 'Medium' ? 'text-clay-ink' : 'text-ink-soft'
                  )}>
                  
                  {counts[level]}
                </span>
                <span className="text-xs font-medium text-ink-soft">{level} priority</span>
              </p>
              <p className="mt-1.5 text-2xs leading-relaxed text-ink-muted">
                {level === 'High' ?
                'Compliance, retention and blocked processes. Handle today.' :
                level === 'Medium' ?
                'Time-bound but not urgent. Plan into this week.' :
                'Recognition and nice-to-know moments.'}
              </p>
            </button>);

        })}
      </section>

      <Card flush>
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="alert-type">
              Filter by alert type
            </label>
            <select
              id="alert-type"
              value={type}
              onChange={(event) => setType(event.target.value)}
              className={`${controlClasses} h-9 w-auto`}>
              
              <option>All types</option>
              {alertTypes.map((item) =>
              <option key={item}>{item}</option>
              )}
            </select>
            <label className="sr-only" htmlFor="alert-department">
              Filter by department
            </label>
            <select
              id="alert-department"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className={`${controlClasses} h-9 w-auto`}>
              
              <option>All departments</option>
              {departments.map((item) =>
              <option key={item}>{item}</option>
              )}
            </select>
          </div>
          <SegmentedControl label="Filter by status" options={statuses} value={status} onChange={setStatus} />
        </div>

        <div className="flex items-center justify-between border-y border-line bg-subtle/50 px-4 py-2">
          <p className="text-2xs text-ink-muted">
            Showing <span className="font-medium text-ink-soft">{visible.length}</span> of {alerts.length} alerts
          </p>
          <p className="text-2xs text-ink-faint">Sorted by priority, then due date</p>
        </div>

        {visible.length === 0 ?
        <EmptyState
          icon={status === 'Open' ? CheckCircle2Icon : BellDotIcon}
          tone={status === 'Open' ? 'positive' : 'neutral'}
          title={status === 'Open' ? 'Nothing open in this view' : 'No alerts match these filters'}
          message={
          status === 'Open' ?
          'Every alert matching these filters has been picked up or resolved.' :
          'Try widening the priority, type or department filter.'
          }
          action={<Button onClick={resetFilters}>Reset filters</Button>} /> :


        <ul className="divide-y divide-line">
            {visible.map((alert) => {
            const person = byId[alert.employeeId];
            const due = alert.dueDate ? daysUntil(alert.dueDate) : null;
            return (
              <li key={alert.id} className="flex flex-wrap items-start gap-4 px-4 py-4">
                  <span
                  aria-hidden="true"
                  className={cn(
                    'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                    alert.priority === 'High' ?
                    'bg-rose' :
                    alert.priority === 'Medium' ?
                    'bg-clay' :
                    'bg-line-strong'
                  )} />
                
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={alertTypeTone[alert.type] ?? 'neutral'}>{alert.type}</Badge>
                      <Badge tone={alert.priority === 'High' ? 'rose' : alert.priority === 'Medium' ? 'clay' : 'neutral'}>
                        {alert.priority}
                      </Badge>
                      {alert.status !== 'Open' ?
                    <Badge tone={alert.status === 'Resolved' ? 'accent' : 'slate'} dot>
                          {alert.status}
                        </Badge> :
                    null}
                    </div>
                    <p className="mt-2 text-sm font-medium leading-snug text-ink">{alert.title}</p>
                    <p className="mt-1 max-w-3xl text-xs leading-relaxed text-ink-muted">{alert.detail}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-2xs text-ink-faint">
                      {person ?
                    <Link
                      to={`/employees/${person.id}`}
                      className="flex items-center gap-1.5 hover:text-ink">
                      
                          <Avatar name={fullName(person)} size="xs" />
                          {fullName(person)}
                        </Link> :
                    null}
                      <span>{alert.department}</span>
                      {alert.dueDate ?
                    <span className={due !== null && due < 0 ? 'font-medium text-rose-ink' : undefined}>
                          Due {formatDate(alert.dueDate)}
                          {due !== null ? ` · ${due < 0 ? `${Math.abs(due)} days overdue` : `${due} days left`}` : ''}
                        </span> :

                    <span>No fixed deadline</span>
                    }
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <Link to={alert.actionTo}>
                      <Button size="sm">{alert.actionLabel}</Button>
                    </Link>
                    {alert.status === 'Open' ?
                  <Button
                    size="sm"
                    icon={CircleDotIcon}
                    onClick={() => update(alert.id, 'In progress', alert.title)}>
                    
                        Pick up
                      </Button> :
                  null}
                    {alert.status !== 'Resolved' ?
                  <Button
                    size="sm"
                    variant="primary"
                    icon={CheckCircle2Icon}
                    onClick={() => update(alert.id, 'Resolved', alert.title)}>
                    
                        Resolve
                      </Button> :

                  <Button size="sm" onClick={() => update(alert.id, 'Open', alert.title)}>
                        Reopen
                      </Button>
                  }
                  </div>
                </li>);

          })}
          </ul>
        }
      </Card>
    </div>);

}