import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BuildingIcon, GlobeIcon, MapPinnedIcon, PlusIcon, UsersIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { EmptyState } from '../components/ui/EmptyState';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { Donut, chartPalette } from '../components/charts/Donut';
import { useHrStore } from '../contexts/HrStore';
import { branches, branchLabel } from '../data/branches';
import { fullName } from '../data/employees';
import { openRoles, positions } from '../data/roles';
import { StatusBadge } from '../components/people/StatusBadge';
import { cn } from '../utils/cn';

export function LocationsPage() {
  const { employees, byId } = useHrStore();
  const [selected, setSelected] = useState<string>('all');

  const stats = useMemo(
    () =>
    branches.map((branch) => {
      const people = employees.filter((person) => person.branchId === branch.id);
      const departmentsHere = Array.from(new Set(people.map((person) => person.department))).sort();
      const managers = people.filter((person) => employees.some((other) => other.managerId === person.id));
      const roles = openRoles.filter((role) => role.branchId === branch.id);
      return { branch, people, departmentsHere, managers, roles };
    }),
    [employees]
  );

  const total = employees.length;
  const filtered = selected === 'all' ? employees : employees.filter((person) => person.branchId === selected);

  const donut = stats.map((entry, index) => ({
    label: entry.branch.city,
    value: entry.people.length,
    color: chartPalette[index % chartPalette.length]
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workforce locations"
        description="How the company is distributed across the Irbid head office and the Dubai and Riyadh branches, including open positions per site."
        meta={
        <>
            <span className="flex items-center gap-1.5 text-xs text-ink-muted">
              <GlobeIcon className="h-3.5 w-3.5" />
              3 branches · 3 countries
            </span>
            <span className="text-xs text-ink-muted">{total} people on payroll</span>
          </>
        }
        actions={
        <Button icon={PlusIcon} onClick={() => undefined}>
            Add branch
          </Button>
        } />
      

      <div className="grid gap-4 lg:grid-cols-3">
        {stats.map((entry) => {
          const active = selected === entry.branch.id;
          const share = total === 0 ? 0 : entry.people.length / total * 100;
          return (
            <button
              key={entry.branch.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(active ? 'all' : entry.branch.id)}
              className={cn(
                'flex h-full flex-col rounded-2xl border p-5 text-left transition-colors duration-150 ease-soft',
                active ? 'border-ink/25 bg-surface shadow-raised' : 'border-line bg-surface shadow-card hover:border-line-strong'
              )}>
              
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink">
                    <MapPinnedIcon className="h-4 w-4 text-accent" />
                    {entry.branch.city}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {entry.branch.country} · {entry.branch.timezone}
                  </p>
                </div>
                {entry.branch.isHeadquarters ? <Badge tone="accent">Head office</Badge> : null}
              </div>

              <p className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-4xl leading-none tracking-tightest text-ink">
                  {entry.people.length}
                </span>
                <span className="text-xs text-ink-muted">people · {Math.round(share)}% of the company</span>
              </p>
              <Progress
                className="mt-3"
                value={share}
                label={`${entry.branch.city} share of headcount`}
                tone="ink" />
              

              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
                <div>
                  <dt className="text-2xs text-ink-faint">Departments</dt>
                  <dd className="mt-0.5 text-sm font-semibold tabular-nums text-ink">
                    {entry.departmentsHere.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-2xs text-ink-faint">Managers</dt>
                  <dd className="mt-0.5 text-sm font-semibold tabular-nums text-ink">{entry.managers.length}</dd>
                </div>
                <div>
                  <dt className="text-2xs text-ink-faint">Open roles</dt>
                  <dd
                    className={cn(
                      'mt-0.5 text-sm font-semibold tabular-nums',
                      entry.roles.length > 0 ? 'text-clay-ink' : 'text-ink'
                    )}>
                    
                    {entry.roles.length}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-2xs leading-relaxed text-ink-muted">{entry.branch.addressLine}</p>
              <p className="mt-2 text-2xs text-ink-faint">
                Site lead · {byId[entry.branch.leadId] ? fullName(byId[entry.branch.leadId]) : '—'}
              </p>
            </button>);

        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-start">
        <Card as="section">
          <CardHeader title="Distribution" description="Headcount split across the three branches." />
          <Donut
            className="mt-5"
            caption="Headcount by branch"
            slices={donut}
            centerValue={String(total)}
            centerLabel="people" />
          
        </Card>

        <Card as="section" flush>
          <div className="p-5 pb-4">
            <CardHeader title="Open positions by site" description="Live requisitions with the hiring manager." />
          </div>
          <Table caption="Open positions by branch">
            <thead>
              <tr>
                <Th>Role</Th>
                <Th>Branch</Th>
                <Th>Stage</Th>
                <Th>Hiring manager</Th>
                <Th align="right">Days open</Th>
              </tr>
            </thead>
            <tbody>
              {openRoles.map((role) => {
                const position = positions.find((item) => item.id === role.positionId);
                const manager = byId[role.hiringManagerId];
                return (
                  <Tr key={role.id}>
                    <Td>
                      <span className="block font-medium text-ink">{position?.title ?? role.positionId}</span>
                      <span className="block text-2xs text-ink-faint">
                        {position?.department} · {role.type}
                      </span>
                    </Td>
                    <Td className="text-ink-muted">{branchLabel(role.branchId)}</Td>
                    <Td>
                      <Badge tone={role.stage === 'Offer out' ? 'accent' : 'slate'}>{role.stage}</Badge>
                    </Td>
                    <Td className="text-ink-muted">{manager ? fullName(manager) : '—'}</Td>
                    <Td align="right" className="tabular-nums">
                      <span className={role.daysOpen > 45 ? 'font-medium text-clay-ink' : undefined}>
                        {role.daysOpen}
                      </span>
                    </Td>
                  </Tr>);

              })}
            </tbody>
          </Table>
        </Card>
      </div>

      <Card flush>
        <div className="flex flex-col gap-3 p-5 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <CardHeader
            title={selected === 'all' ? 'Everyone, all branches' : `People in ${branchLabel(selected)}`}
            description={`${filtered.length} employees in this view`} />
          
          {selected !== 'all' ?
          <Button size="sm" icon={BuildingIcon} onClick={() => setSelected('all')}>
              Show all branches
            </Button> :
          null}
        </div>

        {filtered.length === 0 ?
        <EmptyState
          icon={UsersIcon}
          title="Nobody assigned to this branch yet"
          message="Transfer someone here from the org chart or the what-if simulator." /> :


        <Table caption="Employees by location">
            <thead>
              <tr>
                <Th>Employee</Th>
                <Th>Role</Th>
                <Th>Department</Th>
                <Th>Branch</Th>
                <Th>Working from</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((person) =>
            <Tr key={person.id}>
                  <Td>
                    <Link
                  to={`/employees/${person.id}`}
                  className="flex items-center gap-3 font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                  
                      <Avatar name={fullName(person)} size="sm" />
                      {fullName(person)}
                    </Link>
                  </Td>
                  <Td>{person.jobTitle}</Td>
                  <Td className="text-ink-muted">{person.department}</Td>
                  <Td className="text-ink-muted">{branchLabel(person.branchId)}</Td>
                  <Td className="text-ink-muted">{person.location}</Td>
                  <Td>
                    <StatusBadge status={person.status} />
                  </Td>
                </Tr>
            )}
            </tbody>
          </Table>
        }
      </Card>
    </div>);

}