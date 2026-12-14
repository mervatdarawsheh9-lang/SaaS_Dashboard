import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ColumnsIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  MailIcon,
  PhoneIcon,
  SearchIcon,
  UsersIcon,
  XIcon } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { Drawer } from '../components/ui/Drawer';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { controlClasses } from '../components/ui/Field';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { useRecruitment } from '../contexts/RecruitmentStore';
import { matchCandidate, bandTone, statusTone } from '../utils/candidateMatch';
import { formatDate } from '../utils/format';
import { branchLabel } from '../data/branches';
import { cn } from '../utils/cn';
import type { ApplicationStatus, Candidate, CandidateMatch } from '../types/recruitment';

const statuses: ApplicationStatus[] = ['New', 'Under review', 'Shortlisted', 'Interview', 'Rejected', 'Hired'];
const sortOptions = ['Match', 'Newest', 'Experience'] as const;
const matchFloors = [0, 60, 75, 80, 90];

export function CandidatesPage() {
  const [params, setParams] = useSearchParams();
  const { jobs, candidates, setCandidateStatus } = useRecruitment();

  const [jobId, setJobId] = useState(params.get('job') ?? 'all');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [minMatch, setMinMatch] = useState(0);
  const [minExperience, setMinExperience] = useState(0);
  const [skill, setSkill] = useState('All skills');
  const [sort, setSort] = useState<(typeof sortOptions)[number]>('Match');
  const [openId, setOpenId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  /** Matching needs a job, so unscoped rows are scored against their own job. */
  const scored = useMemo(() => {
    return candidates.
    map((candidate) => {
      const job = jobs.find((item) => item.id === candidate.jobId);
      if (!job) return null;
      return { candidate, job, match: matchCandidate(candidate, job) };
    }).
    filter((row): row is {candidate: Candidate;job: (typeof jobs)[number];match: CandidateMatch;} => row !== null);
  }, [candidates, jobs]);

  const allSkills = useMemo(
    () => Array.from(new Set(candidates.flatMap((candidate) => candidate.skills))).sort(),
    [candidates]
  );

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = scored.filter(({ candidate, match }) => {
      const matchesJob = jobId === 'all' || candidate.jobId === jobId;
      const matchesQuery =
      needle.length === 0 ||
      `${candidate.name} ${candidate.email} ${candidate.currentTitle} ${candidate.location}`.
      toLowerCase().
      includes(needle);
      const matchesStatus = status === 'All statuses' || candidate.status === status;
      const matchesScore = match.score >= minMatch;
      const matchesExperience = candidate.experienceYears >= minExperience;
      const matchesSkill = skill === 'All skills' || candidate.skills.includes(skill);
      return matchesJob && matchesQuery && matchesStatus && matchesScore && matchesExperience && matchesSkill;
    });

    return filtered.sort((a, b) => {
      if (sort === 'Newest') return b.candidate.appliedAt.localeCompare(a.candidate.appliedAt);
      if (sort === 'Experience') return b.candidate.experienceYears - a.candidate.experienceYears;
      return b.match.score - a.match.score;
    });
  }, [scored, jobId, query, status, minMatch, minExperience, skill, sort]);

  const open = openId ? scored.find((row) => row.candidate.id === openId) : undefined;
  const comparing = compareIds.
  map((id) => scored.find((row) => row.candidate.id === id)).
  filter((row): row is NonNullable<typeof row> => Boolean(row));

  const toggleCompare = (id: string) =>
  setCompareIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].slice(-4));

  const resetFilters = () => {
    setJobId('all');
    setQuery('');
    setStatus('All statuses');
    setMinMatch(0);
    setMinExperience(0);
    setSkill('All skills');
    setParams({});
  };

  const counts = statuses.map((item) => ({
    status: item,
    value: scored.filter((row) => (jobId === 'all' || row.candidate.jobId === jobId) && row.candidate.status === item).
    length
  }));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Candidates"
        description="Every application received against a job post, scored by a transparent rule-based match on skills, experience, education, role relevance, location and contract type."
        meta={
        <>
            <span className="text-sm text-ink-muted">{rows.length} of {scored.length} applications shown</span>
            {compareIds.length > 0 ?
          <span className="text-sm text-accent-ink">{compareIds.length} selected to compare</span> :
          null}
          </>
        }
        actions={
        <>
            {compareIds.length >= 2 ?
          <Button variant="primary" icon={ColumnsIcon} onClick={() => setCompareOpen(true)}>
                Compare {compareIds.length}
              </Button> :
          null}
            <Button icon={DownloadIcon} onClick={() => toast.success('Applicant list exported as CSV')}>
              Export
            </Button>
          </>
        } />
      

      <section aria-label="Applications by stage" className="grid gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {counts.map((item) => {
          const active = status === item.status;
          return (
            <button
              key={item.status}
              type="button"
              aria-pressed={active}
              onClick={() => setStatus(active ? 'All statuses' : item.status)}
              className={cn(
                'rounded-2xl border p-4 text-left transition-colors duration-150 ease-soft',
                active ? 'border-ink/25 bg-surface shadow-raised' : 'border-line bg-surface shadow-card hover:border-line-strong'
              )}>
              
              <p className="text-sm font-medium text-ink-muted">{item.status}</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{item.value}</p>
            </button>);

        })}
      </section>

      <Card flush>
        <div className="grid gap-4 p-5 lg:grid-cols-2 xl:grid-cols-4">
          <Filter label="Search" htmlFor="cand-search">
            <span className="relative block">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                id="cand-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Name, email, current role"
                className={`${controlClasses} h-10 pl-9`} />
              
            </span>
          </Filter>

          <Filter label="Job" htmlFor="cand-job">
            <select
              id="cand-job"
              value={jobId}
              onChange={(event) => setJobId(event.target.value)}
              className={`${controlClasses} h-10`}>
              
              <option value="all">All jobs</option>
              {jobs.map((job) =>
              <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              )}
            </select>
          </Filter>

          <Filter label="Minimum match" htmlFor="cand-match">
            <select
              id="cand-match"
              value={minMatch}
              onChange={(event) => setMinMatch(Number(event.target.value))}
              className={`${controlClasses} h-10`}>
              
              {matchFloors.map((floor) =>
              <option key={floor} value={floor}>
                  {floor === 0 ? 'Any match' : `${floor}% and above`}
                </option>
              )}
            </select>
          </Filter>

          <Filter label="Skill" htmlFor="cand-skill">
            <select
              id="cand-skill"
              value={skill}
              onChange={(event) => setSkill(event.target.value)}
              className={`${controlClasses} h-10`}>
              
              <option>All skills</option>
              {allSkills.map((item) =>
              <option key={item}>{item}</option>
              )}
            </select>
          </Filter>

          <Filter label="Minimum experience" htmlFor="cand-exp">
            <select
              id="cand-exp"
              value={minExperience}
              onChange={(event) => setMinExperience(Number(event.target.value))}
              className={`${controlClasses} h-10`}>
              
              {[0, 2, 3, 5, 8].map((years) =>
              <option key={years} value={years}>
                  {years === 0 ? 'Any experience' : `${years}+ years`}
                </option>
              )}
            </select>
          </Filter>

          <div className="flex items-end gap-3 lg:col-span-2">
            <div>
              <span className="mb-2 block text-sm font-medium text-ink-soft">Sort by</span>
              <SegmentedControl label="Sort candidates" options={sortOptions} value={sort} onChange={setSort} />
            </div>
            <Button className="mb-0.5" icon={XIcon} onClick={resetFilters}>
              Reset
            </Button>
          </div>
        </div>

        {rows.length === 0 ?
        <EmptyState
          icon={UsersIcon}
          title="No candidates match these filters"
          message="Try lowering the minimum match, clearing the skill filter, or widening the stage."
          action={<Button onClick={resetFilters}>Reset filters</Button>} /> :


        <ul className="divide-y divide-line border-t border-line">
            {rows.map(({ candidate, job, match }) => {
            const selected = compareIds.includes(candidate.id);
            return (
              <li key={candidate.id} className="flex flex-wrap items-center gap-5 p-5">
                  <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleCompare(candidate.id)}
                  aria-label={`Select ${candidate.name} to compare`}
                  className="h-4 w-4 shrink-0 rounded border-line-strong text-accent focus:ring-accent/30" />
                

                  <Avatar name={candidate.name} src={candidate.photo || undefined} size="lg" />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                      type="button"
                      onClick={() => setOpenId(candidate.id)}
                      className="text-base font-semibold tracking-tight text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                      
                        {candidate.name}
                      </button>
                      <Badge tone={statusTone[candidate.status] ?? 'neutral'} dot>
                        {candidate.status}
                      </Badge>
                      <Badge tone="neutral">{candidate.source}</Badge>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-soft">{candidate.currentTitle}</p>
                    <p className="mt-1 text-sm text-ink-muted">
                      Applied for <span className="text-ink-soft">{job.title}</span> · {formatDate(candidate.appliedAt)}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs text-ink-faint">
                      <span>{candidate.location}</span>
                      <span>{candidate.experienceYears} years experience</span>
                      <span>{candidate.education}</span>
                      <span>{candidate.noticePeriodWeeks} weeks notice</span>
                    </div>
                  </div>

                  <div className="w-44 shrink-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-2xl font-semibold tabular-nums text-ink">{match.score}%</span>
                      <Badge tone={bandTone[match.band]}>{match.band}</Badge>
                    </div>
                    <Progress
                    className="mt-2"
                    value={match.score}
                    label={`${candidate.name} match score`}
                    tone={match.score >= 90 ? 'accent' : match.score >= 75 ? 'slate' : match.score >= 60 ? 'gold' : 'clay'} />
                  
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <label className="sr-only" htmlFor={`status-${candidate.id}`}>
                      Change status for {candidate.name}
                    </label>
                    <select
                    id={`status-${candidate.id}`}
                    value={candidate.status}
                    onChange={(event) => {
                      setCandidateStatus(candidate.id, event.target.value as ApplicationStatus);
                      toast.success('Application updated', {
                        description: `${candidate.name} → ${event.target.value}`
                      });
                    }}
                    className={`${controlClasses} h-10 w-auto`}>
                    
                      {statuses.map((item) =>
                    <option key={item}>{item}</option>
                    )}
                    </select>
                    <Button size="sm" onClick={() => setOpenId(candidate.id)}>
                      Open
                    </Button>
                  </div>
                </li>);

          })}
          </ul>
        }
      </Card>

      <Drawer
        open={open !== undefined}
        onClose={() => setOpenId(null)}
        title={open?.candidate.name ?? ''}
        description={open ? `${open.candidate.currentTitle} · applied for ${open.job.title}` : undefined}
        footer={
        open ?
        <>
              <a href={open.candidate.linkedinUrl} target="_blank" rel="noreferrer">
                <Button icon={ExternalLinkIcon}>LinkedIn profile</Button>
              </a>
              <Button
            variant="primary"
            onClick={() => {
              setCandidateStatus(open.candidate.id, 'Shortlisted');
              toast.success('Candidate shortlisted', { description: open.candidate.name });
            }}>
            
                Shortlist
              </Button>
            </> :
        null
        }>
        
        {open ?
        <div className="space-y-7">
            <div className="flex items-start gap-4">
              <Avatar name={open.candidate.name} src={open.candidate.photo || undefined} size="xl" />
              <div className="min-w-0">
                <p className="text-3xl font-semibold tabular-nums text-ink">{open.match.score}%</p>
                <Badge className="mt-1.5" tone={bandTone[open.match.band]} dot>
                  {open.match.band}
                </Badge>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{open.candidate.summary}</p>
              </div>
            </div>

            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Contact</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2.5 text-ink-soft">
                  <MailIcon className="h-4 w-4 text-ink-faint" />
                  <a href={`mailto:${open.candidate.email}`} className="hover:text-ink">
                    {open.candidate.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-ink-soft">
                  <PhoneIcon className="h-4 w-4 text-ink-faint" />
                  {open.candidate.phone}
                </li>
                <li className="flex items-center gap-2.5 text-ink-soft">
                  <FileTextIcon className="h-4 w-4 text-ink-faint" />
                  <button
                  type="button"
                  onClick={() => toast.success('Opening CV', { description: open.candidate.resumeName })}
                  className="underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                  
                    {open.candidate.resumeName}
                  </button>
                </li>
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Why this score</h3>
              <ul className="mt-3 space-y-4">
                {open.match.factors.map((factor) =>
              <li key={factor.label}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm text-ink-soft">
                        {factor.label}
                        <span className="ml-2 text-xs text-ink-faint">weight {Math.round(factor.weight * 100)}%</span>
                      </span>
                      <span className="text-sm font-medium tabular-nums text-ink">{Math.round(factor.value)}%</span>
                    </div>
                    <Progress
                  className="mt-1.5"
                  value={factor.value}
                  label={factor.label}
                  tone={factor.value >= 75 ? 'accent' : factor.value >= 55 ? 'slate' : 'clay'} />
                
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{factor.note}</p>
                  </li>
              )}
              </ul>
            </section>

            <section className="grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-ink">Strengths</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                  {open.match.strengths.length > 0 ?
                open.match.strengths.map((item) => <li key={item}>{item}</li>) :

                <li>Nothing above 80% on the required skills.</li>
                }
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-clay-ink">Gaps</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                  {open.match.gaps.length > 0 ?
                open.match.gaps.map((item) => <li key={item}>{item}</li>) :

                <li>Meets every requirement on the post.</li>
                }
                </ul>
              </div>
            </section>

            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">Skills</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {open.candidate.skills.map((item) =>
              <li key={item}>
                    <Badge tone="slate">{item}</Badge>
                  </li>
              )}
              </ul>
            </section>
          </div> :
        null}
      </Drawer>

      <Modal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Compare candidates"
        description="Side by side on everything that decides a shortlist."
        size="lg"
        footer={
        <>
            <Button onClick={() => setCompareIds([])}>Clear selection</Button>
            <Button variant="primary" onClick={() => setCompareOpen(false)}>
              Done
            </Button>
          </>
        }>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <caption className="sr-only">Candidate comparison</caption>
            <thead>
              <tr>
                <th scope="col" className="w-40 border-b border-line px-3 py-3 text-left text-sm font-semibold text-ink-muted">
                  &nbsp;
                </th>
                {comparing.map(({ candidate }) =>
                <th key={candidate.id} scope="col" className="border-b border-line px-3 py-3 text-left">
                    <span className="flex items-center gap-2.5">
                      <Avatar name={candidate.name} src={candidate.photo || undefined} size="sm" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-ink">{candidate.name}</span>
                        <span className="block truncate text-xs text-ink-faint">{candidate.currentTitle}</span>
                      </span>
                    </span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <CompareRow label="Match">
                {comparing.map(({ candidate, match }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top">
                    <span className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold tabular-nums text-ink">{match.score}%</span>
                      <Badge tone={bandTone[match.band]}>{match.band}</Badge>
                    </span>
                  </td>
                )}
              </CompareRow>
              <CompareRow label="Experience">
                {comparing.map(({ candidate }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top text-ink-soft">
                    {candidate.experienceYears} years
                  </td>
                )}
              </CompareRow>
              <CompareRow label="Education">
                {comparing.map(({ candidate }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top text-ink-soft">
                    {candidate.education}
                  </td>
                )}
              </CompareRow>
              <CompareRow label="Location">
                {comparing.map(({ candidate }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top text-ink-soft">
                    {candidate.location}
                    <span className="mt-0.5 block text-xs text-ink-faint">
                      {candidate.branchId ? branchLabel(candidate.branchId) : 'Remote'}
                    </span>
                  </td>
                )}
              </CompareRow>
              <CompareRow label="Skills">
                {comparing.map(({ candidate }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top">
                    <ul className="flex flex-wrap gap-1.5">
                      {candidate.skills.map((item) =>
                    <li key={item}>
                          <Badge tone="neutral">{item}</Badge>
                        </li>
                    )}
                    </ul>
                  </td>
                )}
              </CompareRow>
              <CompareRow label="Status">
                {comparing.map(({ candidate }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top">
                    <Badge tone={statusTone[candidate.status] ?? 'neutral'} dot>
                      {candidate.status}
                    </Badge>
                  </td>
                )}
              </CompareRow>
              <CompareRow label="CV & profile">
                {comparing.map(({ candidate }) =>
                <td key={candidate.id} className="border-b border-line px-3 py-3 align-top">
                    <span className="flex flex-col gap-1.5">
                      <button
                      type="button"
                      onClick={() => toast.success('Opening CV', { description: candidate.resumeName })}
                      className="text-left text-sm text-ink-soft underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                      
                        {candidate.resumeName}
                      </button>
                      <a
                      href={candidate.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-accent-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                      
                        LinkedIn profile
                      </a>
                    </span>
                  </td>
                )}
              </CompareRow>
            </tbody>
          </table>
        </div>
      </Modal>
    </div>);

}

function Filter({ label, htmlFor, children }: {label: string;htmlFor: string;children: React.ReactNode;}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink-soft">
        {label}
      </label>
      {children}
    </div>);

}

function CompareRow({ label, children }: {label: string;children: React.ReactNode;}) {
  return (
    <tr>
      <th scope="row" className="border-b border-line px-3 py-3 text-left align-top text-sm font-medium text-ink-muted">
        {label}
      </th>
      {children}
    </tr>);

}