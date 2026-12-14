import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { ChevronRightIcon, NetworkIcon, SearchIcon, UsersIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { controlClasses } from '../components/ui/Field';
import { useHrStore } from '../contexts/HrStore';
import { departments, fullName } from '../data/employees';
import { branchLabel } from '../data/branches';
import { mentorships, projects } from '../data/roles';
import { cn } from '../utils/cn';
import type { Employee } from '../types/hr';

const tabs = ['Reporting lines', 'Relationships'] as const;

export function OrgChartPage() {
  const { employees, byId, setManager } = useHrStore();
  const [tab, setTab] = useState<(typeof tabs)[number]>('Reporting lines');
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All departments');
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const [dragId, setDragId] = useState<string | null>(null);
  const [pendingMove, setPendingMove] = useState<{childId: string;parentId: string;} | null>(null);
  const [selectedId, setSelectedId] = useState<string>(employees[0]?.id ?? '');

  const needle = query.trim().toLowerCase();
  const matches = (person: Employee) =>
  (needle.length === 0 ||
  `${fullName(person)} ${person.jobTitle} ${person.employeeCode} ${person.department}`.
  toLowerCase().
  includes(needle)) && (
  department === 'All departments' || person.department === department);

  const reportsOf = (id: string | null) => employees.filter((person) => person.managerId === id);
  const roots = reportsOf(null);

  const toggle = (id: string) =>
  setCollapsed((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);

  const selected = byId[selectedId] ?? employees[0];

  const relationships = useMemo(() => {
    if (!selected) return null;
    return {
      manager: selected.managerId ? byId[selected.managerId] : undefined,
      reports: reportsOf(selected.id),
      mentors: mentorships.filter((link) => link.menteeId === selected.id),
      mentees: mentorships.filter((link) => link.mentorId === selected.id),
      teammates: employees.filter(
        (person) => person.department === selected.department && person.id !== selected.id
      ),
      projects: projects.filter((project) => project.memberIds.includes(selected.id))
    };
  }, [selected, employees, byId]);

  const renderNode = (person: Employee, depth: number): React.ReactNode => {
    const children = reportsOf(person.id);
    const isCollapsed = collapsed.includes(person.id);
    const visible = matches(person) || children.some((child) => matches(child));

    return (
      <li key={person.id} className={cn(depth > 0 && 'border-l border-line pl-4')}>
        <div
          draggable
          onDragStart={() => setDragId(person.id)}
          onDragEnd={() => setDragId(null)}
          onDragOver={(event) => {
            if (dragId && dragId !== person.id) event.preventDefault();
          }}
          onDrop={() => {
            if (dragId && dragId !== person.id) setPendingMove({ childId: dragId, parentId: person.id });
            setDragId(null);
          }}
          className={cn(
            'group flex flex-wrap items-center gap-3 rounded-xl border bg-surface px-3 py-2.5 transition-colors duration-150 ease-soft',
            visible ? 'border-line' : 'border-transparent opacity-40',
            dragId === person.id ? 'border-accent/60' : 'hover:border-line-strong'
          )}>
          
          {children.length > 0 ?
          <button
            type="button"
            onClick={() => toggle(person.id)}
            aria-expanded={!isCollapsed}
            className="rounded-md p-0.5 text-ink-faint transition-colors duration-150 ease-soft hover:bg-subtle hover:text-ink">
            
              <ChevronRightIcon className={cn('h-4 w-4 transition-transform duration-150 ease-soft', !isCollapsed && 'rotate-90')} />
              <span className="sr-only">{isCollapsed ? 'Expand' : 'Collapse'} {fullName(person)}</span>
            </button> :

          <span className="w-5" aria-hidden="true" />
          }

          <Avatar name={fullName(person)} size="sm" />
          <span className="min-w-0 flex-1">
            <Link
              to={`/employees/${person.id}`}
              className="block truncate text-sm font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
              
              {fullName(person)}
            </Link>
            <span className="block truncate text-2xs text-ink-muted">
              {person.jobTitle} · {person.department} · {branchLabel(person.branchId)}
            </span>
          </span>

          {children.length > 0 ?
          <Badge tone="neutral">
              {children.length} report{children.length === 1 ? '' : 's'}
            </Badge> :
          null}
          <button
            type="button"
            onClick={() => {
              setSelectedId(person.id);
              setTab('Relationships');
            }}
            className="text-2xs text-ink-faint underline decoration-line-strong underline-offset-4 transition-colors duration-150 ease-soft hover:text-ink">
            
            Relationships
          </button>
        </div>

        {children.length > 0 && !isCollapsed ?
        <ul className="mt-1.5 space-y-1.5 pl-4">{children.map((child) => renderNode(child, depth + 1))}</ul> :
        null}
      </li>);

  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organisation & relationships"
        description="The live reporting structure across the three branches. Drag someone onto another person to change their manager — you'll be asked to confirm first."
        meta={
        <>
            <span className="text-xs text-ink-muted">{employees.length} people</span>
            <span className="text-xs text-ink-muted">{roots.length} top-level leaders</span>
          </>
        }
        actions={
        <Button onClick={() => setCollapsed(collapsed.length > 0 ? [] : employees.map((p) => p.id))}>
            {collapsed.length > 0 ? 'Expand all' : 'Collapse all'}
          </Button>
        } />
      

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Organisation views" />

      {tab === 'Reporting lines' ?
      <Card flush>
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search the organisation chart"
              placeholder="Search by name, role or employee ID"
              className={`${controlClasses} h-9 pl-9`} />
            
            </div>
            <label className="sr-only" htmlFor="org-department">
              Filter by department
            </label>
            <select
            id="org-department"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            className={`${controlClasses} h-9 w-auto`}>
            
              <option>All departments</option>
              {departments.map((item) =>
            <option key={item}>{item}</option>
            )}
            </select>
          </div>

          <div className="border-t border-line p-4">
            {roots.length === 0 ?
          <EmptyState
            icon={NetworkIcon}
            title="No reporting structure yet"
            message="Assign managers from an employee profile and the chart builds itself." /> :


          <ul className="space-y-2">{roots.map((person) => renderNode(person, 0))}</ul>
          }
          </div>
        </Card> :
      null}

      {tab === 'Relationships' && selected && relationships ?
      <div className="space-y-4">
          <Card as="section">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <Avatar name={fullName(selected)} size="lg" />
                <div>
                  <Link
                  to={`/employees/${selected.id}`}
                  className="text-lg font-semibold tracking-tight text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                  
                    {fullName(selected)}
                  </Link>
                  <p className="mt-0.5 text-sm text-ink-soft">
                    {selected.jobTitle} · {selected.department} · {branchLabel(selected.branchId)}
                  </p>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-soft" htmlFor="rel-person">
                  Show relationships for
                </label>
                <select
                id="rel-person"
                value={selectedId}
                onChange={(event) => setSelectedId(event.target.value)}
                className={`${controlClasses} h-9 w-auto`}>
                
                  {employees.map((person) =>
                <option key={person.id} value={person.id}>
                      {fullName(person)}
                    </option>
                )}
                </select>
              </div>
            </div>
          </Card>

          <div className="grid gap-4 lg:grid-cols-3">
            <RelationGroup
            title="Reports to"
            people={relationships.manager ? [relationships.manager] : []}
            emptyText="No manager assigned — this is a top-level role." />
          
            <RelationGroup
            title={`Direct reports (${relationships.reports.length})`}
            people={relationships.reports}
            emptyText="No direct reports." />
          
            <RelationGroup
            title="Mentoring"
            people={[
            ...relationships.mentors.map((link) => byId[link.mentorId]).filter(Boolean),
            ...relationships.mentees.map((link) => byId[link.menteeId]).filter(Boolean)]
            }
            emptyText="Not part of a mentoring pair."
            caption={
            relationships.mentors.length > 0 ?
            `Mentored by · ${relationships.mentors[0].focus}` :
            relationships.mentees.length > 0 ?
            `Mentors ${relationships.mentees.length} ${relationships.mentees.length === 1 ? 'person' : 'people'}` :
            undefined
            } />
          
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card as="section">
              <CardHeader
              title={`${selected.department} team`}
              description={`${relationships.teammates.length} colleagues in the same department.`} />
            
              <ul className="mt-4 flex flex-wrap gap-2">
                {relationships.teammates.map((person) =>
              <li key={person.id}>
                    <Link
                  to={`/employees/${person.id}`}
                  className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-xs text-ink-soft transition-colors duration-150 ease-soft hover:bg-subtle">
                  
                      <Avatar name={fullName(person)} size="xs" />
                      {fullName(person)}
                    </Link>
                  </li>
              )}
              </ul>
            </Card>

            <Card as="section">
              <CardHeader title="Projects" description="Cross-team work this person is part of." />
              {relationships.projects.length === 0 ?
            <p className="mt-4 text-sm text-ink-muted">Not assigned to any active project.</p> :

            <ul className="mt-4 space-y-2.5">
                  {relationships.projects.map((project) =>
              <li key={project.id} className="rounded-xl border border-line p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-ink">{project.name}</p>
                        <Badge tone={project.status === 'Active' ? 'accent' : project.status === 'Paused' ? 'gold' : 'neutral'}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="mt-1 text-2xs text-ink-muted">
                        {project.role} · {project.memberIds.length} members
                      </p>
                    </li>
              )}
                </ul>
            }
            </Card>
          </div>
        </div> :
      null}

      <ConfirmDialog
        open={pendingMove !== null}
        title="Change reporting line?"
        confirmLabel="Confirm move"
        message={
        pendingMove ?
        <>
              <strong className="font-medium text-ink">
                {byId[pendingMove.childId] ? fullName(byId[pendingMove.childId]) : pendingMove.childId}
              </strong>{' '}
              will start reporting to{' '}
              <strong className="font-medium text-ink">
                {byId[pendingMove.parentId] ? fullName(byId[pendingMove.parentId]) : pendingMove.parentId}
              </strong>
              . This updates leave approvals and review routing, and is recorded in the activity log.
            </> :
        null
        }
        onCancel={() => setPendingMove(null)}
        onConfirm={() => {
          if (pendingMove) {
            setManager(pendingMove.childId, pendingMove.parentId);
            toast.success('Reporting line updated', {
              description: `${byId[pendingMove.childId] ? fullName(byId[pendingMove.childId]) : ''} → ${
              byId[pendingMove.parentId] ? fullName(byId[pendingMove.parentId]) : ''}`

            });
          }
          setPendingMove(null);
        }} />
      
    </div>);

}

function RelationGroup({
  title,
  people,
  emptyText,
  caption





}: {title: string;people: Employee[];emptyText: string;caption?: string;}) {
  return (
    <Card as="section" className="h-full">
      <CardHeader title={title} description={caption} level={3} />
      {people.length === 0 ?
      <p className="mt-3 text-xs text-ink-muted">{emptyText}</p> :

      <ul className="mt-3 space-y-1">
          {people.map((person) =>
        <li key={person.id}>
              <Link
            to={`/employees/${person.id}`}
            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-150 ease-soft hover:bg-subtle">
            
                <Avatar name={fullName(person)} size="xs" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-ink">{fullName(person)}</span>
                  <span className="block truncate text-2xs text-ink-faint">{person.jobTitle}</span>
                </span>
                <UsersIcon className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
              </Link>
            </li>
        )}
        </ul>
      }
    </Card>);

}