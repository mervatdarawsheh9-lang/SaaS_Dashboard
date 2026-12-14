import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { FlaskConicalIcon, PlayIcon, RotateCcwIcon, TriangleAlertIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { controlClasses } from '../components/ui/Field';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { useHrStore, type SimulationChange } from '../contexts/HrStore';
import { departments, fullName } from '../data/employees';
import { branches } from '../data/branches';
import { openRoles } from '../data/roles';
import { cn } from '../utils/cn';
import type { Employee } from '../types/hr';

const scenarios = ['Transfer', 'Manager leaves', 'Hiring', 'Resignations'] as const;

export function SimulatorPage() {
  const { employees, byId, applySimulation } = useHrStore();
  const [scenario, setScenario] = useState<(typeof scenarios)[number]>('Transfer');
  const [fromDept, setFromDept] = useState<string>('Marketing');
  const [toDept, setToDept] = useState<string>('Sales');
  const [count, setCount] = useState(2);
  const [managerId, setManagerId] = useState('e-1001');
  const [hireDept, setHireDept] = useState<string>('Engineering');
  const [hireBranch, setHireBranch] = useState(branches[0].id);
  const [hireCount, setHireCount] = useState(10);
  const [resignIds, setResignIds] = useState<string[]>(['e-1013', 'e-1008']);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const managers = employees.filter((person) => employees.some((other) => other.managerId === person.id));

  /** The temporary changes this scenario would make. Nothing is written until applied. */
  const changes: SimulationChange[] = useMemo(() => {
    if (scenario === 'Transfer') {
      return employees.
      filter((person) => person.department === fromDept && person.status !== 'Offboarding').
      slice(0, count).
      map((person) => ({ employeeId: person.id, department: toDept }));
    }
    if (scenario === 'Manager leaves') {
      const reports = employees.filter((person) => person.managerId === managerId);
      return [
      { employeeId: managerId, status: 'Offboarding' as Employee['status'] },
      ...reports.map((person) => ({ employeeId: person.id, managerId: null }))];

    }
    if (scenario === 'Resignations') {
      return resignIds.map((id) => ({ employeeId: id, status: 'Offboarding' as Employee['status'] }));
    }
    return [];
  }, [scenario, employees, fromDept, toDept, count, managerId, resignIds]);

  /** Projected directory after the scenario, including virtual new hires. */
  const projected: Employee[] = useMemo(() => {
    const base = employees.map((person) => {
      const change = changes.find((item) => item.employeeId === person.id);
      if (!change) return person;
      return {
        ...person,
        department: change.department ?? person.department,
        managerId: change.managerId !== undefined ? change.managerId : person.managerId,
        status: change.status ?? person.status
      };
    });
    if (scenario !== 'Hiring') return base;
    const template = employees.find((person) => person.department === hireDept) ?? employees[0];
    const hires: Employee[] = Array.from({ length: hireCount }).map((_, index) => ({
      ...template,
      id: `sim-hire-${index}`,
      employeeCode: `SIM-${index + 1}`,
      firstName: 'New',
      lastName: `Hire ${index + 1}`,
      department: hireDept,
      branchId: hireBranch,
      status: 'Probation',
      tenureYears: 0,
      absenceDays: 0,
      managerId: template?.managerId ?? null
    }));
    return [...base, ...hires];
  }, [employees, changes, scenario, hireDept, hireBranch, hireCount]);

  const rows = departments.map((department) => {
    const before = employees.filter((p) => p.department === department && p.status !== 'Offboarding').length;
    const after = projected.filter((p) => p.department === department && p.status !== 'Offboarding').length;
    const vacancies = openRoles.filter((role) => role.positionId.includes('') && false).length;
    return { department, before, after, delta: after - before, vacancies };
  });

  const activeBefore = employees.filter((p) => p.status !== 'Offboarding').length;
  const activeAfter = projected.filter((p) => p.status !== 'Offboarding').length;

  const orphaned = projected.filter((p) => !p.managerId && !/head|vp|director|lead|chief/i.test(p.jobTitle)).length;
  const managerLoadAfter = (() => {
    const mgrs = projected.filter((person) => projected.some((other) => other.managerId === person.id));
    return mgrs.length === 0 ? activeAfter : Math.round(activeAfter / mgrs.length * 10) / 10;
  })();

  const criticalSkills = ['React', 'Go', 'People management', 'Enterprise sales', 'Escalation handling'];
  const skillAvailability = criticalSkills.map((skill) => {
    const holders = (list: Employee[]) =>
    list.filter((p) => p.status !== 'Offboarding' && (p.skillLevels[skill] ?? 0) >= 70).length;
    return { skill, before: holders(employees), after: holders(projected) };
  });

  const label =
  scenario === 'Transfer' ?
  `${count} people from ${fromDept} to ${toDept}` :
  scenario === 'Manager leaves' ?
  `${byId[managerId] ? fullName(byId[managerId]) : managerId} leaves` :
  scenario === 'Hiring' ?
  `${hireCount} hires into ${hireDept}` :
  `${resignIds.length} resignations`;

  const reset = () => {
    setScenario('Transfer');
    setFromDept('Marketing');
    setToDept('Sales');
    setCount(2);
    setResignIds(['e-1013', 'e-1008']);
    toast.message('Simulation cleared');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="What-if HR simulator"
        description="Model workforce changes against the live directory. Everything stays temporary until you choose to apply it."
        meta={
        <>
            <Badge tone="gold" dot>
              Sandbox — nothing saved yet
            </Badge>
            <span className="text-xs text-ink-muted">{label}</span>
          </>
        }
        actions={
        <>
            <Button icon={RotateCcwIcon} onClick={reset}>
              Cancel simulation
            </Button>
            <Button
            variant="primary"
            icon={PlayIcon}
            disabled={scenario === 'Hiring' || changes.length === 0}
            onClick={() => setConfirmOpen(true)}>
            
              Apply to workspace
            </Button>
          </>
        } />
      

      <Card as="section">
        <CardHeader title="Scenario" description="Pick a change and adjust the inputs. Impact recalculates instantly." />
        <div className="mt-4">
          <SegmentedControl label="Scenario type" options={scenarios} value={scenario} onChange={setScenario} />
        </div>

        <div className="mt-5 flex flex-wrap items-end gap-3 border-t border-line pt-5">
          {scenario === 'Transfer' ?
          <>
              <Labelled id="sim-from" label="Move from">
                <select id="sim-from" value={fromDept} onChange={(e) => setFromDept(e.target.value)} className={`${controlClasses} h-9 w-auto`}>
                  {departments.map((d) =>
                <option key={d}>{d}</option>
                )}
                </select>
              </Labelled>
              <Labelled id="sim-to" label="Move to">
                <select id="sim-to" value={toDept} onChange={(e) => setToDept(e.target.value)} className={`${controlClasses} h-9 w-auto`}>
                  {departments.map((d) =>
                <option key={d}>{d}</option>
                )}
                </select>
              </Labelled>
              <Labelled id="sim-count" label="How many people">
                <input
                id="sim-count"
                type="number"
                min={1}
                max={10}
                value={count}
                onChange={(e) => setCount(Math.max(1, Number(e.target.value)))}
                className={`${controlClasses} h-9 w-24`} />
              
              </Labelled>
            </> :
          null}

          {scenario === 'Manager leaves' ?
          <Labelled id="sim-manager" label="Which manager">
              <select id="sim-manager" value={managerId} onChange={(e) => setManagerId(e.target.value)} className={`${controlClasses} h-9 w-auto`}>
                {managers.map((m) =>
              <option key={m.id} value={m.id}>
                    {fullName(m)} — {m.jobTitle}
                  </option>
              )}
              </select>
            </Labelled> :
          null}

          {scenario === 'Hiring' ?
          <>
              <Labelled id="sim-hire-dept" label="Into department">
                <select id="sim-hire-dept" value={hireDept} onChange={(e) => setHireDept(e.target.value)} className={`${controlClasses} h-9 w-auto`}>
                  {departments.map((d) =>
                <option key={d}>{d}</option>
                )}
                </select>
              </Labelled>
              <Labelled id="sim-hire-branch" label="At branch">
                <select id="sim-hire-branch" value={hireBranch} onChange={(e) => setHireBranch(e.target.value)} className={`${controlClasses} h-9 w-auto`}>
                  {branches.map((b) =>
                <option key={b.id} value={b.id}>
                      {b.city}
                    </option>
                )}
                </select>
              </Labelled>
              <Labelled id="sim-hire-count" label="How many hires">
                <input
                id="sim-hire-count"
                type="number"
                min={1}
                max={30}
                value={hireCount}
                onChange={(e) => setHireCount(Math.max(1, Number(e.target.value)))}
                className={`${controlClasses} h-9 w-24`} />
              
              </Labelled>
            </> :
          null}

          {scenario === 'Resignations' ?
          <Labelled id="sim-resign" label="Who resigns (multi-select)">
              <select
              id="sim-resign"
              multiple
              value={resignIds}
              onChange={(e) => setResignIds(Array.from(e.target.selectedOptions).map((o) => o.value))}
              className={`${controlClasses} h-28 w-72 py-1.5`}>
              
                {employees.
              filter((p) => p.status !== 'Offboarding').
              map((p) =>
              <option key={p.id} value={p.id}>
                      {fullName(p)} — {p.department}
                    </option>
              )}
              </select>
            </Labelled> :
          null}
        </div>
      </Card>

      <section aria-label="Simulated impact" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Active headcount" before={activeBefore} after={activeAfter} />
        <Metric label="Reports per manager" before={0} after={managerLoadAfter} raw />
        <Metric label="People without a manager" before={0} after={orphaned} raw invert />
        <Metric label="Open positions to fill" before={openRoles.length} after={scenario === 'Hiring' ? Math.max(0, openRoles.length - hireCount) : openRoles.length} invert />
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
        <Card as="section" flush>
          <div className="p-5 pb-4">
            <CardHeader title="Department headcount" description="Before and after the simulated change." />
          </div>
          <Table caption="Simulated department headcount">
            <thead>
              <tr>
                <Th>Department</Th>
                <Th align="right">Before</Th>
                <Th align="right">After</Th>
                <Th align="right">Change</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) =>
              <Tr key={row.department}>
                  <Td className="font-medium text-ink">{row.department}</Td>
                  <Td align="right" className="tabular-nums">
                    {row.before}
                  </Td>
                  <Td align="right" className="tabular-nums font-medium text-ink">
                    {row.after}
                  </Td>
                  <Td align="right" className="tabular-nums">
                    <span
                    className={cn(
                      'font-medium',
                      row.delta > 0 ? 'text-accent-ink' : row.delta < 0 ? 'text-rose-ink' : 'text-ink-faint'
                    )}>
                    
                      {row.delta > 0 ? `+${row.delta}` : row.delta === 0 ? '—' : row.delta}
                    </span>
                  </Td>
                </Tr>
              )}
            </tbody>
          </Table>
        </Card>

        <Card as="section">
          <CardHeader title="Skill availability" description="People at 70% or above on each critical skill." />
          <ul className="mt-5 space-y-3.5">
            {skillAvailability.map((item) => {
              const delta = item.after - item.before;
              return (
                <li key={item.skill}>
                  <div className="flex items-baseline justify-between gap-3 text-xs">
                    <span className="text-ink-soft">{item.skill}</span>
                    <span className="tabular-nums text-ink-muted">
                      {item.before} → <span className="font-medium text-ink">{item.after}</span>
                      {delta !== 0 ?
                      <span className={delta > 0 ? ' text-accent-ink' : ' text-rose-ink'}>
                          {' '}
                          ({delta > 0 ? '+' : ''}
                          {delta})
                        </span> :
                      null}
                    </span>
                  </div>
                  <Progress
                    className="mt-1.5"
                    value={item.after / Math.max(1, employees.length) * 100}
                    label={`${item.skill} availability`}
                    tone={delta < 0 ? 'clay' : 'accent'} />
                  
                </li>);

            })}
          </ul>
          {orphaned > 0 ?
          <p className="mt-5 flex items-start gap-2 rounded-lg bg-clay-soft px-3 py-2.5 text-2xs leading-relaxed text-clay-ink">
              <TriangleAlertIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {orphaned} people would be left without a manager. Leave approvals and reviews would stall until
              reporting lines are rebuilt.
            </p> :
          null}
          {scenario === 'Hiring' ?
          <p className="mt-5 flex items-start gap-2 rounded-lg bg-subtle px-3 py-2.5 text-2xs leading-relaxed text-ink-soft">
              <FlaskConicalIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Hiring scenarios are projection only — they cannot be applied to the directory, because real people have
              to be added through the hiring wizard.
            </p> :
          null}
        </Card>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Apply this simulation?"
        confirmLabel={`Apply to ${changes.length} people`}
        message={
        <>
            <strong className="font-medium text-ink">{label}</strong> will be written to the live directory for{' '}
            {changes.length} employees, and recorded in the activity log. You can always reset the workspace from the
            activity log.
          </>
        }
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          applySimulation(changes, label);
          setConfirmOpen(false);
          toast.success('Simulation applied to the workspace', { description: label });
        }} />
      
    </div>);

}

function Labelled({ id, label, children }: {id: string;label: string;children: React.ReactNode;}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-ink-soft">
        {label}
      </label>
      {children}
    </div>);

}

function Metric({
  label,
  before,
  after,
  raw = false,
  invert = false






}: {label: string;before: number;after: number;raw?: boolean;invert?: boolean;}) {
  const delta = after - before;
  const good = invert ? delta <= 0 : delta >= 0;
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-card">
      <p className="text-2xs font-medium uppercase tracking-wide text-ink-faint">{label}</p>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tabular-nums text-ink">{after}</span>
        {!raw ?
        <span className={cn('text-xs font-medium tabular-nums', good ? 'text-accent-ink' : 'text-clay-ink')}>
            {delta > 0 ? `+${delta}` : delta === 0 ? 'no change' : delta}
          </span> :
        null}
      </p>
      {!raw ? <p className="mt-1 text-2xs text-ink-muted">was {before}</p> : <p className="mt-1 text-2xs text-ink-muted">after the change</p>}
    </div>);

}