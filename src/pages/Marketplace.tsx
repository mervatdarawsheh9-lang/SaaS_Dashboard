import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { NetworkIcon, SendIcon, UsersIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { EmptyState } from '../components/ui/EmptyState';
import { Tabs } from '../components/ui/Tabs';
import { controlClasses } from '../components/ui/Field';
import { openRoles, findPosition } from '../data/roles';
import { useHrStore } from '../contexts/HrStore';
import { matchForPosition, skillGap, teamCompatibility } from '../utils/matching';
import { departments, fullName } from '../data/employees';
import { branchLabel } from '../data/branches';
import { trainingCourses } from '../data/training';
import { cn } from '../utils/cn';

const tabs = ['Open roles', 'Team compatibility', 'Skill gaps'] as const;

export function MarketplacePage() {
  const { employees, byId } = useHrStore();
  const [tab, setTab] = useState<(typeof tabs)[number]>('Open roles');
  const [roleId, setRoleId] = useState(openRoles[0]?.id ?? '');
  const [personId, setPersonId] = useState(employees[0]?.id ?? '');
  const [targetDepartment, setTargetDepartment] = useState<string>('Engineering');

  const role = openRoles.find((item) => item.id === roleId) ?? openRoles[0];
  const position = findPosition(role?.positionId);

  const candidates = useMemo(() => {
    if (!position || !role) return [];
    return employees.
    filter((person) => person.status !== 'Offboarding').
    map((person) => matchForPosition(person, position, { branchId: role.branchId })).
    sort((a, b) => b.score - a.score).
    slice(0, 6);
  }, [employees, position, role]);

  const person = byId[personId] ?? employees[0];
  const compatibility = useMemo(
    () => person ? teamCompatibility(person, targetDepartment, employees) : null,
    [person, targetDepartment, employees]
  );
  const gap = useMemo(
    () => person && position ? skillGap(person, position) : null,
    [person, position]
  );

  const courseTitle = (id: string) => trainingCourses.find((course) => course.id === id)?.title ?? id;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Internal talent marketplace"
        description="Before going to market, see who is already inside the company. Matching weighs skills, experience, department, performance, availability, interests, training and branch."
        meta={
        <>
            <span className="text-xs text-ink-muted">{openRoles.length} open roles and projects</span>
            <span className="text-xs text-ink-muted">{employees.length} people in the pool</span>
          </>
        } />
      

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Talent marketplace views" />

      {tab === 'Open roles' ?
      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start">
          <nav aria-label="Open roles" className="rounded-2xl border border-line bg-surface p-3 shadow-card">
            <p className="px-2 pb-2 text-2xs font-semibold uppercase tracking-wide text-ink-faint">
              Open roles & projects
            </p>
            <ul className="space-y-0.5">
              {openRoles.map((item) => {
              const pos = findPosition(item.positionId);
              const active = item.id === role?.id;
              return (
                <li key={item.id}>
                    <button
                    type="button"
                    onClick={() => setRoleId(item.id)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'w-full rounded-lg px-2.5 py-2.5 text-left transition-colors duration-150 ease-soft',
                      active ? 'bg-subtle' : 'hover:bg-subtle/70'
                    )}>
                    
                      <p className={cn('truncate text-sm', active ? 'font-medium text-ink' : 'text-ink-soft')}>
                        {pos?.title ?? item.positionId}
                      </p>
                      <p className="mt-0.5 truncate text-2xs text-ink-muted">
                        {branchLabel(item.branchId)} · {item.type} · {item.stage}
                      </p>
                    </button>
                  </li>);

            })}
            </ul>
          </nav>

          <div className="space-y-4">
            {position && role ?
          <Card as="section">
                <CardHeader
              title={position.title}
              description={role.summary}
              action={<Badge tone={role.type === 'Project' ? 'slate' : 'accent'}>{role.type}</Badge>} />
            
                <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-2xs text-ink-muted">
                  <div>
                    <dt className="inline text-ink-faint">Branch · </dt>
                    <dd className="inline">{branchLabel(role.branchId)}</dd>
                  </div>
                  <div>
                    <dt className="inline text-ink-faint">Hiring manager · </dt>
                    <dd className="inline">
                      {byId[role.hiringManagerId] ? fullName(byId[role.hiringManagerId]) : '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-ink-faint">External pipeline · </dt>
                    <dd className="inline">
                      {role.candidates} candidates · {role.daysOpen} days open
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 border-t border-line pt-4">
                  <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">Required skills</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {Object.entries(position.requiredSkills).map(([skill, lvl]) =>
                <li key={skill}>
                        <Badge tone="neutral">
                          {skill} · {lvl}%
                        </Badge>
                      </li>
                )}
                  </ul>
                </div>
              </Card> :
          null}

            {candidates.map((match, index) => {
            const candidate = byId[match.employeeId];
            if (!candidate) return null;
            return (
              <Card key={match.employeeId} as="article">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 w-5 text-right text-xs font-semibold tabular-nums text-ink-faint">
                        {index + 1}
                      </span>
                      <Avatar name={fullName(candidate)} size="md" />
                      <div className="min-w-0">
                        <Link
                        to={`/employees/${candidate.id}`}
                        className="text-sm font-semibold text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                        
                          {fullName(candidate)}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {candidate.jobTitle} · {candidate.department} · {branchLabel(candidate.branchId)}
                        </p>
                        <Badge className="mt-2" tone={candidate.availability === 'Open to move' ? 'accent' : 'neutral'}>
                          {candidate.availability}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-semibold tabular-nums text-ink">{match.score}%</p>
                        <p className="text-2xs text-ink-muted">match</p>
                      </div>
                      <Button
                      size="sm"
                      icon={SendIcon}
                      onClick={() =>
                      toast.success('Internal approach logged', {
                        description: `${fullName(candidate)} will be contacted about ${position?.title}.`
                      })
                      }>
                      
                        Approach
                      </Button>
                    </div>
                  </div>

                  <ul className="mt-5 grid gap-x-6 gap-y-2.5 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
                    {match.breakdown.map((item) =>
                  <li key={item.label}>
                        <div className="flex items-baseline justify-between gap-2 text-2xs">
                          <span className="text-ink-muted">{item.label}</span>
                          <span className="tabular-nums text-ink-soft">{Math.round(item.value)}%</span>
                        </div>
                        <Progress
                      className="mt-1"
                      value={item.value}
                      label={item.label}
                      tone={item.value >= 75 ? 'accent' : item.value >= 55 ? 'slate' : 'clay'} />
                    
                      </li>
                  )}
                  </ul>

                  <div className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-wide text-accent-ink">Strengths</p>
                      <ul className="mt-2 space-y-1.5">
                        {match.strengths.map((item) =>
                      <li key={item} className="text-2xs leading-relaxed text-ink-muted">
                            {item}
                          </li>
                      )}
                      </ul>
                    </div>
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-wide text-clay-ink">Concerns</p>
                      <ul className="mt-2 space-y-1.5">
                        {match.concerns.length > 0 ?
                      match.concerns.map((item) =>
                      <li key={item} className="text-2xs leading-relaxed text-ink-muted">
                              {item}
                            </li>
                      ) :

                      <li className="text-2xs text-ink-muted">No material concerns.</li>
                      }
                      </ul>
                    </div>
                  </div>

                  {match.recommendedCourseIds.length > 0 ?
                <p className="mt-4 rounded-lg bg-subtle px-3 py-2.5 text-2xs leading-relaxed text-ink-soft">
                      <span className="font-medium text-ink">Recommended training · </span>
                      {match.recommendedCourseIds.map(courseTitle).join(' · ')}
                    </p> :
                null}
                </Card>);

          })}
          </div>
        </div> :
      null}

      {tab === 'Team compatibility' ?
      <div className="space-y-4">
          <Card as="section">
            <CardHeader
            title="Model a team move"
            description="Pick someone and a destination team to see how well they would fit before you propose the transfer." />
          
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-soft" htmlFor="compat-person">
                  Employee
                </label>
                <select
                id="compat-person"
                value={personId}
                onChange={(event) => setPersonId(event.target.value)}
                className={`${controlClasses} h-9 w-auto`}>
                
                  {employees.map((item) =>
                <option key={item.id} value={item.id}>
                      {fullName(item)} — {item.department}
                    </option>
                )}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-soft" htmlFor="compat-team">
                  Destination team
                </label>
                <select
                id="compat-team"
                value={targetDepartment}
                onChange={(event) => setTargetDepartment(event.target.value)}
                className={`${controlClasses} h-9 w-auto`}>
                
                  {departments.map((item) =>
                <option key={item}>{item}</option>
                )}
                </select>
              </div>
            </div>
          </Card>

          {person && compatibility ?
        <Card as="section">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Avatar name={fullName(person)} size="lg" />
                  <div>
                    <p className="text-base font-semibold tracking-tight text-ink">{fullName(person)}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {person.jobTitle} · {person.department} → {targetDepartment} ({compatibility.teamSize} people)
                    </p>
                    <p className="mt-2 text-2xs text-ink-faint">
                      Work style · {person.workStyle} · availability {person.availability.toLowerCase()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-5xl leading-none tracking-tightest text-ink">
                    {compatibility.score}%
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">employee–team compatibility</p>
                </div>
              </div>

              <ul className="mt-6 grid gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
                {compatibility.breakdown.map((item) =>
            <li key={item.label}>
                    <div className="flex items-baseline justify-between gap-2 text-2xs">
                      <span className="text-ink-muted">{item.label}</span>
                      <span className="tabular-nums text-ink-soft">{Math.round(item.value)}%</span>
                    </div>
                    <Progress
                className="mt-1"
                value={item.value}
                label={item.label}
                tone={item.value >= 75 ? 'accent' : item.value >= 55 ? 'slate' : 'clay'} />
              
                  </li>
            )}
              </ul>

              <div className="mt-6 grid gap-5 border-t border-line pt-5 lg:grid-cols-3">
                <div>
                  <p className="text-2xs font-semibold uppercase tracking-wide text-accent-ink">Strengths</p>
                  <ul className="mt-2 space-y-1.5">
                    {compatibility.strengths.map((item) =>
                <li key={item} className="text-xs leading-relaxed text-ink-muted">
                        {item}
                      </li>
                )}
                  </ul>
                </div>
                <div>
                  <p className="text-2xs font-semibold uppercase tracking-wide text-clay-ink">Potential concerns</p>
                  <ul className="mt-2 space-y-1.5">
                    {compatibility.concerns.map((item) =>
                <li key={item} className="text-xs leading-relaxed text-ink-muted">
                        {item}
                      </li>
                )}
                  </ul>
                </div>
                <div>
                  <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">
                    Missing skills & training
                  </p>
                  {compatibility.missingSkills.length === 0 ?
              <p className="mt-2 text-xs text-ink-muted">
                      No critical skill gaps against this team's profile.
                    </p> :

              <>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {compatibility.missingSkills.map((skill) =>
                  <li key={skill}>
                            <Badge tone="clay">{skill}</Badge>
                          </li>
                  )}
                      </ul>
                      {compatibility.recommendedCourseIds.length > 0 ?
                <p className="mt-3 text-2xs leading-relaxed text-ink-muted">
                          Recommended · {compatibility.recommendedCourseIds.map(courseTitle).join(' · ')}
                        </p> :
                null}
                    </>
              }
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <p className="text-2xs text-ink-muted">
                  Nothing is changed here. Use the what-if simulator to model the move across the whole workforce.
                </p>
                <Link to="/simulator">
                  <Button variant="primary" icon={NetworkIcon}>
                    Open simulator
                  </Button>
                </Link>
              </div>
            </Card> :

        <Card>
              <EmptyState icon={UsersIcon} title="Pick an employee" message="Choose someone to model a team move." />
            </Card>
        }
        </div> :
      null}

      {tab === 'Skill gaps' ?
      <div className="space-y-4">
          <Card as="section">
            <CardHeader
            title="Skill gap analysis"
            description="Compare anyone's measured skill levels against the requirements of a role profile." />
          
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-soft" htmlFor="gap-person">
                  Employee
                </label>
                <select
                id="gap-person"
                value={personId}
                onChange={(event) => setPersonId(event.target.value)}
                className={`${controlClasses} h-9 w-auto`}>
                
                  {employees.map((item) =>
                <option key={item.id} value={item.id}>
                      {fullName(item)} — {item.jobTitle}
                    </option>
                )}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-soft" htmlFor="gap-role">
                  Role profile
                </label>
                <select
                id="gap-role"
                value={roleId}
                onChange={(event) => setRoleId(event.target.value)}
                className={`${controlClasses} h-9 w-auto`}>
                
                  {openRoles.map((item) =>
                <option key={item.id} value={item.id}>
                      {findPosition(item.positionId)?.title ?? item.positionId}
                    </option>
                )}
                </select>
              </div>
            </div>
          </Card>

          {person && gap ?
        <Card as="section">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold tracking-tight text-ink">
                    {fullName(person)} vs {gap.positionTitle}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Required level compared with the employee's current measured level.
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-semibold tabular-nums text-ink">{gap.matchPercent}%</p>
                  <p className="text-2xs text-ink-muted">profile match</p>
                </div>
              </div>

              <ul className="mt-6 space-y-4 border-t border-line pt-5">
                {gap.rows.map((row) =>
            <li key={row.skill}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm text-ink-soft">
                        {row.skill}
                        {row.gap >= 15 ? <Badge className="ml-2" tone="clay">Gap {row.gap}</Badge> : null}
                      </span>
                      <span className="text-xs tabular-nums text-ink-muted">
                        <span className={row.gap > 0 ? 'font-medium text-clay-ink' : 'font-medium text-accent-ink'}>
                          {row.actual}%
                        </span>
                        <span className="text-ink-faint"> / {row.required}% required</span>
                      </span>
                    </div>
                    <Progress
                className="mt-2"
                value={row.actual}
                target={row.required}
                label={`${row.skill} level`}
                tone={row.gap > 0 ? 'clay' : 'accent'} />
              
                  </li>
            )}
              </ul>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">
                  Suggested training programmes
                </p>
                {gap.recommendedCourseIds.length === 0 ?
            <p className="mt-2 text-xs text-ink-muted">
                    No gaps of 15 points or more — no training needed for this profile.
                  </p> :

            <ul className="mt-3 space-y-2">
                    {gap.recommendedCourseIds.map((courseId) => {
                const course = trainingCourses.find((item) => item.id === courseId);
                return (
                  <li
                    key={courseId}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3">
                    
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-ink">
                              {course?.title ?? courseId}
                            </span>
                            <span className="block truncate text-2xs text-ink-muted">
                              {course?.provider} · {course?.hours}h
                            </span>
                          </span>
                          <Button
                      size="sm"
                      onClick={() =>
                      toast.success('Training assigned', {
                        description: `${course?.title} → ${fullName(person)}`
                      })
                      }>
                      
                            Assign
                          </Button>
                        </li>);

              })}
                  </ul>
            }
              </div>
            </Card> :
        null}
        </div> :
      null}
    </div>);

}