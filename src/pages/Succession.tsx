import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { SproutIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { EmptyState } from '../components/ui/EmptyState';
import { controlClasses } from '../components/ui/Field';
import { keyPositions } from '../data/succession';
import { findPosition } from '../data/roles';
import { useHrStore } from '../contexts/HrStore';
import { readinessTone, successionCandidates } from '../utils/matching';
import { fullName } from '../data/employees';
import { branchLabel } from '../data/branches';
import { cn } from '../utils/cn';
import type { Readiness } from '../types/hr';

const readinessOptions: Readiness[] = ['Ready now', 'Ready in 6 months', 'Ready in 1 year', 'Development required'];

export function SuccessionPage() {
  const { employees, byId, successionMarks, setSuccessionMark } = useHrStore();
  const [selectedId, setSelectedId] = useState(keyPositions[0]?.positionId ?? '');

  const selected = keyPositions.find((entry) => entry.positionId === selectedId) ?? keyPositions[0];
  const position = findPosition(selected?.positionId);

  const candidates = useMemo(() => {
    if (!position || !selected) return [];
    return successionCandidates(position, selected.incumbentId, employees).slice(0, 5);
  }, [position, selected, employees]);

  const coverage = keyPositions.filter((entry) => {
    const pos = findPosition(entry.positionId);
    if (!pos) return false;
    const top = successionCandidates(pos, entry.incumbentId, employees)[0];
    return top && top.readinessScore >= 68;
  }).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Succession planning"
        description="For every position the company cannot leave vacant, the internal bench ranked by replacement readiness — and the gaps standing in the way."
        meta={
        <>
            <span className="text-xs text-ink-muted">{keyPositions.length} key positions</span>
            <span className={cn('text-xs', coverage < keyPositions.length ? 'text-clay-ink' : 'text-accent-ink')}>
              {coverage} of {keyPositions.length} have a near-ready successor
            </span>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start">
        <nav aria-label="Key positions" className="rounded-2xl border border-line bg-surface p-3 shadow-card">
          <p className="px-2 pb-2 text-2xs font-semibold uppercase tracking-wide text-ink-faint">Key positions</p>
          <ul className="space-y-0.5">
            {keyPositions.map((entry) => {
              const pos = findPosition(entry.positionId);
              const incumbent = byId[entry.incumbentId];
              const top = pos ? successionCandidates(pos, entry.incumbentId, employees)[0] : undefined;
              const active = entry.positionId === selected?.positionId;
              return (
                <li key={entry.positionId}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(entry.positionId)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'w-full rounded-lg px-2.5 py-2.5 text-left transition-colors duration-150 ease-soft',
                      active ? 'bg-subtle' : 'hover:bg-subtle/70'
                    )}>
                    
                    <p className={cn('truncate text-sm', active ? 'font-medium text-ink' : 'text-ink-soft')}>
                      {pos?.title ?? entry.positionId}
                    </p>
                    <p className="mt-0.5 truncate text-2xs text-ink-muted">
                      {incumbent ? fullName(incumbent) : 'Vacant'} · {entry.criticality}
                    </p>
                    {top ?
                    <Progress
                      className="mt-2"
                      value={top.readinessScore}
                      label="Bench strength"
                      tone={top.readinessScore >= 80 ? 'accent' : top.readinessScore >= 68 ? 'gold' : 'clay'} /> :

                    null}
                  </button>
                </li>);

            })}
          </ul>
        </nav>

        <div className="space-y-4">
          {position && selected ?
          <>
              <Card as="section">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold tracking-tight text-ink">{position.title}</h2>
                      <Badge tone={selected.criticality === 'Critical' ? 'rose' : selected.criticality === 'Important' ? 'clay' : 'neutral'}>
                        {selected.criticality}
                      </Badge>
                    </div>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">{selected.reason}</p>
                  </div>
                  {byId[selected.incumbentId] ?
                <Link
                  to={`/employees/${selected.incumbentId}`}
                  className="flex items-center gap-2.5 rounded-xl border border-line px-3 py-2 transition-colors duration-150 ease-soft hover:bg-subtle">
                  
                      <Avatar name={fullName(byId[selected.incumbentId])} size="sm" />
                      <span className="min-w-0">
                        <span className="block text-2xs text-ink-faint">Incumbent</span>
                        <span className="block truncate text-xs font-medium text-ink">
                          {fullName(byId[selected.incumbentId])}
                        </span>
                      </span>
                    </Link> :
                null}
                </div>
              </Card>

              {candidates.length === 0 ?
            <Card>
                  <EmptyState
                icon={SproutIcon}
                title="No internal bench for this role"
                message="Nobody in the directory scores against this profile. This is an external hiring risk." />
              
                </Card> :

            <div className="space-y-3">
                  {candidates.map((candidate, index) => {
                const person = byId[candidate.employeeId];
                if (!person) return null;
                const key = `${selected.positionId}::${candidate.employeeId}`;
                const marked = successionMarks[key];
                const readiness = marked ?? candidate.readiness;
                return (
                  <Card key={candidate.employeeId} as="article">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <span className="mt-1 w-5 text-right text-xs font-semibold tabular-nums text-ink-faint">
                              {index + 1}
                            </span>
                            <Avatar name={fullName(person)} size="md" />
                            <div className="min-w-0">
                              <Link
                            to={`/employees/${person.id}`}
                            className="text-sm font-semibold text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                            
                                {fullName(person)}
                              </Link>
                              <p className="mt-0.5 text-xs text-ink-muted">
                                {person.jobTitle} · {person.department} · {branchLabel(person.branchId)}
                              </p>
                              <div className="mt-2 flex flex-wrap items-center gap-2">
                                <Badge tone={readinessTone[readiness]} dot>
                                  {readiness}
                                </Badge>
                                {marked ? <span className="text-2xs text-ink-faint">set by HR</span> : null}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-semibold tabular-nums text-ink">
                              {candidate.readinessScore}%
                            </p>
                            <p className="text-2xs text-ink-muted">ready</p>
                          </div>
                        </div>

                        <ul className="mt-5 grid gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
                          {candidate.breakdown.map((item) =>
                      <li key={item.label}>
                              <div className="flex items-baseline justify-between gap-3 text-2xs">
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

                        {candidate.gaps.length > 0 ?
                    <div className="mt-4">
                            <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">
                              Development gaps
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {candidate.gaps.map((gap) =>
                        <li key={gap}>
                                  <Badge tone="clay">{gap}</Badge>
                                </li>
                        )}
                            </ul>
                          </div> :
                    null}

                        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                          <label className="text-2xs text-ink-muted" htmlFor={`readiness-${candidate.employeeId}`}>
                            HR override
                          </label>
                          <select
                        id={`readiness-${candidate.employeeId}`}
                        value={readiness}
                        onChange={(event) => {
                          setSuccessionMark(key, event.target.value as Readiness);
                          toast.success('Readiness updated', {
                            description: `${fullName(person)} · ${event.target.value}`
                          });
                        }}
                        className={`${controlClasses} h-8 w-auto text-xs`}>
                        
                            {readinessOptions.map((option) =>
                        <option key={option}>{option}</option>
                        )}
                          </select>
                        </div>
                      </Card>);

              })}
                </div>
            }

              <Card as="section">
                <CardHeader
                title="How readiness is calculated"
                description="Skills match 30% · Leadership 17% · Performance 16% · Experience 13% · Domain fit 10% · Training 7% · Tenure 7%" />
              
              </Card>
            </> :
          null}
        </div>
      </div>
    </div>);

}