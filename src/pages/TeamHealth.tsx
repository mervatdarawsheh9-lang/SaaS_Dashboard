import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulseIcon, InfoIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Drawer } from '../components/ui/Drawer';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { Tooltip } from '../components/ui/Tooltip';
import { useRisks, useTeamHealth } from '../hooks/useHrIntelligence';
import { useHrStore } from '../contexts/HrStore';
import { healthTone } from '../utils/health';
import { fullName } from '../data/employees';
import { openRoles, positions } from '../data/roles';
import { branchLabel } from '../data/branches';
import { cn } from '../utils/cn';
import type { TeamHealth } from '../types/hr';

export function TeamHealthPage() {
  const teams = useTeamHealth();
  const { employees } = useHrStore();
  const { byEmployee } = useRisks();
  const [open, setOpen] = useState<TeamHealth | null>(null);

  const sorted = [...teams].sort((a, b) => a.score - b.score);
  const worst = sorted[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team health map"
        description="A single health band per department, derived from performance, absence, vacancies, retention risk and manager span."
        meta={
        <>
            <span className="text-xs text-ink-muted">{teams.length} departments scored</span>
            {worst ?
          <span className="text-xs text-clay-ink">
                Needs attention first · {worst.department} ({worst.score})
              </span> :
          null}
          </>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((team) =>
        <button
          key={team.department}
          type="button"
          onClick={() => setOpen(team)}
          className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 text-left shadow-card transition-colors duration-150 ease-soft hover:border-line-strong">
          
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-ink">{team.department}</p>
                <p className="mt-1 text-2xs text-ink-muted">
                  {team.headcount} people · {team.openPositions} open
                </p>
              </div>
              <Badge tone={healthTone[team.band]} dot>
                {team.band}
              </Badge>
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-2xs uppercase tracking-wide text-ink-faint">Health score</span>
                <span className="text-xl font-semibold tabular-nums text-ink">{team.score}</span>
              </div>
              <Progress
              className="mt-2"
              value={team.score}
              target={78}
              label={`${team.department} health score`}
              tone={team.score >= 78 ? 'accent' : team.score >= 60 ? 'gold' : 'clay'} />
            
            </div>

            <p className="mt-4 flex-1 text-2xs leading-relaxed text-ink-muted">{team.summary}</p>

            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
              <div>
                <dt className="text-2xs text-ink-faint">Rating</dt>
                <dd className="mt-0.5 text-xs font-semibold tabular-nums text-ink">{team.avgPerformance}</dd>
              </div>
              <div>
                <dt className="text-2xs text-ink-faint">Absence</dt>
                <dd className="mt-0.5 text-xs font-semibold tabular-nums text-ink">{team.avgAbsence}d</dd>
              </div>
              <div>
                <dt className="text-2xs text-ink-faint">At risk</dt>
                <dd
                className={cn(
                  'mt-0.5 text-xs font-semibold tabular-nums',
                  team.highRiskCount > 0 ? 'text-rose-ink' : 'text-ink'
                )}>
                
                  {team.highRiskCount}
                </dd>
              </div>
            </dl>
          </button>
        )}
      </div>

      <Card as="section">
        <CardHeader
          title="How the score is built"
          description="Every input is visible so the band can be challenged rather than trusted blindly."
          action={
          <Tooltip label="Weights are fixed in utils/health.ts and can be tuned per company.">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line text-ink-muted">
                <InfoIcon className="h-3.5 w-3.5" />
              </span>
            </Tooltip>
          } />
        
        <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
          { label: 'Retention risk', weight: '22%', detail: 'Share of the team scoring high risk.' },
          { label: 'Open vacancies', weight: '18%', detail: 'Open roles relative to team size.' },
          { label: 'Performance', weight: '20%', detail: 'Average rating against a 4.5 benchmark.' },
          { label: 'Absence', weight: '16%', detail: 'Average unplanned absence days.' },
          { label: 'Manager span', weight: '12%', detail: 'Reports per manager above an ideal of six.' },
          { label: 'Skill shortages', weight: '12%', detail: 'Skills below their coverage target.' }].
          map((item) =>
          <li key={item.label} className="flex items-baseline gap-3">
              <span className="w-10 shrink-0 text-xs font-semibold tabular-nums text-accent-ink">{item.weight}</span>
              <span className="min-w-0">
                <span className="block text-sm text-ink-soft">{item.label}</span>
                <span className="block text-2xs text-ink-muted">{item.detail}</span>
              </span>
            </li>
          )}
        </ul>
      </Card>

      <Drawer
        open={open !== null}
        onClose={() => setOpen(null)}
        title={open ? `${open.department} — ${open.band}` : ''}
        description={open?.summary}
        footer={
        <Link to="/simulator">
            <Button variant="primary">Model a change</Button>
          </Link>
        }>
        
        {open ?
        <div className="space-y-6">
            <div>
              <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">Indicators</p>
              <dl className="mt-3 space-y-3 text-sm">
                {[
              ['Headcount', String(open.headcount)],
              ['Open positions', String(open.openPositions)],
              ['Average rating', `${open.avgPerformance} / 5`],
              ['Average absence', `${open.avgAbsence} days`],
              ['Reports per manager', String(open.managerLoad)],
              ['High retention risk', String(open.highRiskCount)]].
              map(([label, value]) =>
              <div key={label} className="flex items-baseline justify-between gap-3">
                    <dt className="text-xs text-ink-muted">{label}</dt>
                    <dd className="font-medium text-ink">{value}</dd>
                  </div>
              )}
              </dl>
            </div>

            {open.skillShortages.length > 0 ?
          <div>
                <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">Skill shortages</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {open.skillShortages.map((skill) =>
              <li key={skill}>
                      <Badge tone="clay">{skill}</Badge>
                    </li>
              )}
                </ul>
              </div> :
          null}

            <div>
              <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">Team</p>
              <ul className="mt-3 space-y-1">
                {employees.
              filter((person) => person.department === open.department).
              map((person) => {
                const risk = byEmployee[person.id];
                return (
                  <li key={person.id}>
                        <Link
                      to={`/employees/${person.id}`}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-150 ease-soft hover:bg-subtle">
                      
                          <Avatar name={fullName(person)} size="xs" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-medium text-ink">{fullName(person)}</span>
                            <span className="block truncate text-2xs text-ink-faint">
                              {person.jobTitle} · {branchLabel(person.branchId)}
                            </span>
                          </span>
                          {risk ?
                      <Badge tone={risk.band === 'High' ? 'rose' : risk.band === 'Medium' ? 'gold' : 'accent'}>
                              {risk.band}
                            </Badge> :
                      null}
                        </Link>
                      </li>);

              })}
              </ul>
            </div>

            {openRoles.filter((role) => positions.find((item) => item.id === role.positionId)?.department === open.department).
          length > 0 ?
          <div>
                <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">Open roles</p>
                <ul className="mt-3 space-y-2">
                  {openRoles.
              filter(
                (role) => positions.find((item) => item.id === role.positionId)?.department === open.department
              ).
              map((role) =>
              <li key={role.id} className="rounded-xl border border-line p-3">
                        <p className="text-sm font-medium text-ink">
                          {positions.find((item) => item.id === role.positionId)?.title}
                        </p>
                        <p className="mt-1 text-2xs text-ink-muted">
                          {branchLabel(role.branchId)} · {role.stage} · {role.daysOpen} days open
                        </p>
                      </li>
              )}
                </ul>
              </div> :
          null}
          </div> :

        <p className="text-sm text-ink-muted">Select a team to see the detail.</p>
        }
      </Drawer>
    </div>);

}