import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  BriefcaseIcon,
  CopyIcon,
  ExternalLinkIcon,
  LinkedinIcon,
  PencilIcon,
  PlusIcon,
  SendIcon,
  Trash2Icon,
  UsersIcon } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Modal } from '../components/ui/Modal';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { controlClasses } from '../components/ui/Field';
import { Funnel } from '../components/recruitment/Funnel';
import { LinkedInNotice } from '../components/recruitment/LinkedInNotice';
import { useRecruitment } from '../contexts/RecruitmentStore';
import { useHrStore } from '../contexts/HrStore';
import { matchCandidate, jobStatusTone } from '../utils/candidateMatch';
import { branchLabel } from '../data/branches';
import { fullName } from '../data/employees';
import { formatDate, daysUntil } from '../utils/format';
import { cn } from '../utils/cn';
import type { LinkedInPost } from '../types/recruitment';

const tabs = ['Overview', 'Job posts', 'LinkedIn feed'] as const;

export function RecruitmentPage() {
  const navigate = useNavigate();
  const { jobs, posts, candidates, publishJob, closeJob, duplicateJob, deleteJob, createPost, publishPost, deletePost, busyId } =
  useRecruitment();
  const { byId } = useHrStore();

  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [confirmDelete, setConfirmDelete] = useState<{id: string;label: string;kind: 'job' | 'post';} | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [postBody, setPostBody] = useState('');
  const [postAudience, setPostAudience] = useState<LinkedInPost['audience']>('Public');
  const [postJobId, setPostJobId] = useState('');
  const [postTags, setPostTags] = useState('hiring');

  const stats = useMemo(() => {
    const open = jobs.filter((job) => job.status === 'Published');
    const openings = open.reduce((sum, job) => sum + job.openings, 0);
    return {
      openPositions: open.length,
      openings,
      totalApplicants: candidates.length,
      newApplicants: candidates.filter((candidate) => candidate.status === 'New').length,
      shortlisted: candidates.filter((candidate) => candidate.status === 'Shortlisted').length,
      interviews: candidates.filter((candidate) => candidate.status === 'Interview').length,
      hired: candidates.filter((candidate) => candidate.status === 'Hired').length,
      rejected: candidates.filter((candidate) => candidate.status === 'Rejected').length
    };
  }, [jobs, candidates]);

  const funnelStages = [
  { label: 'Applicants', value: stats.totalApplicants },
  { label: 'Screening', value: candidates.filter((c) => c.status !== 'New').length },
  { label: 'Shortlisted', value: stats.shortlisted + stats.interviews + stats.hired },
  { label: 'Interview', value: stats.interviews + stats.hired },
  { label: 'Hired', value: stats.hired }];


  const visibleJobs =
  statusFilter === 'All statuses' ? jobs : jobs.filter((job) => job.status === statusFilter);

  const figures = [
  { label: 'Open positions', value: stats.openPositions, hint: `${stats.openings} seats to fill` },
  { label: 'Total applicants', value: stats.totalApplicants, hint: 'Across all live jobs' },
  { label: 'New applications', value: stats.newApplicants, hint: 'Not reviewed yet', warn: stats.newApplicants > 0 },
  { label: 'Shortlisted', value: stats.shortlisted, hint: 'Awaiting interview slots' },
  { label: 'In interview', value: stats.interviews, hint: 'Scheduled or in progress' },
  { label: 'Hired this year', value: stats.hired, hint: 'Offer accepted' }];


  return (
    <div className="space-y-8">
      <PageHeader
        title="LinkedIn recruitment"
        description="Author vacancies and company updates, push them to LinkedIn, and track every application that comes back — all from inside the workspace."
        meta={
        <>
            <span className="flex items-center gap-2 text-sm text-ink-muted">
              <LinkedinIcon className="h-4 w-4" />
              Simulated LinkedIn channel
            </span>
            <span className="text-sm text-ink-muted">
              {stats.openPositions} live jobs · {stats.totalApplicants} applicants
            </span>
          </>
        }
        actions={
        <>
            <Button icon={SendIcon} onClick={() => setComposerOpen(true)}>
              New LinkedIn post
            </Button>
            <Link to="/recruitment/jobs/new">
              <Button variant="primary" icon={PlusIcon}>
                Create job post
              </Button>
            </Link>
          </>
        } />
      

      <Tabs tabs={tabs} value={tab} onChange={setTab} label="Recruitment views" />

      {tab === 'Overview' ?
      <div className="space-y-8">
          <section aria-label="Recruitment key figures" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {figures.map((figure) =>
          <div key={figure.label} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                <p className="text-sm font-medium text-ink-muted">{figure.label}</p>
                <p className="mt-3 flex items-baseline gap-3">
                  <span
                className={cn(
                  'font-display text-4xl leading-none tracking-tightest',
                  figure.warn ? 'text-clay-ink' : 'text-ink'
                )}>
                
                    {figure.value}
                  </span>
                </p>
                <p className="mt-2.5 text-sm text-ink-muted">{figure.hint}</p>
              </div>
          )}
          </section>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-stretch">
            <Card as="section" className="flex flex-col">
              <CardHeader
              title="Hiring funnel"
              description="Conversion shown against the previous stage, so drop-off is obvious." />
            
              <Funnel className="mt-6 flex-1" stages={funnelStages} />
              <p className="mt-6 border-t border-line pt-4 text-sm text-ink-muted">
                {stats.rejected} applications closed as not progressing.
              </p>
            </Card>

            <Card as="section" flush className="flex flex-col">
              <div className="p-5 pb-4">
                <CardHeader
                title="Pipelines by job"
                description="Applicants per live vacancy with the strongest match to date." />
              
              </div>
              <Table caption="Applicant pipelines by job">
                <thead>
                  <tr>
                    <Th>Job</Th>
                    <Th align="right">Applicants</Th>
                    <Th align="right">Shortlisted</Th>
                    <Th>Top match</Th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.
                filter((job) => job.status === 'Published' || job.status === 'Expired').
                map((job) => {
                  const pool = candidates.filter((candidate) => candidate.jobId === job.id);
                  const best = pool.
                  map((candidate) => ({ candidate, match: matchCandidate(candidate, job) })).
                  sort((a, b) => b.match.score - a.match.score)[0];
                  return (
                    <Tr key={job.id}>
                          <Td>
                            <Link
                          to={`/recruitment/candidates?job=${job.id}`}
                          className="font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                          
                              {job.title}
                            </Link>
                            <span className="mt-1 block text-xs text-ink-faint">
                              {job.department} · {branchLabel(job.branchId)}
                            </span>
                          </Td>
                          <Td align="right" className="tabular-nums">
                            {pool.length}
                          </Td>
                          <Td align="right" className="tabular-nums">
                            {pool.filter((candidate) => candidate.status === 'Shortlisted').length}
                          </Td>
                          <Td>
                            {best ?
                        <span className="flex items-center gap-2.5">
                                <Avatar name={best.candidate.name} src={best.candidate.photo || undefined} size="xs" />
                                <span className="min-w-0">
                                  <span className="block truncate text-sm text-ink">{best.candidate.name}</span>
                                  <span className="block text-xs tabular-nums text-accent-ink">
                                    {best.match.score}% match
                                  </span>
                                </span>
                              </span> :

                        <span className="text-ink-faint">No applicants yet</span>
                        }
                          </Td>
                        </Tr>);

                })}
                </tbody>
              </Table>
            </Card>
          </div>

          <LinkedInNotice />
        </div> :
      null}

      {tab === 'Job posts' ?
      <div className="space-y-6">
          <Card flush>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <CardHeader
              title="Published jobs"
              description="Everything authored here, whichever stage it has reached." />
            
              <div className="flex items-center gap-3">
                <label className="sr-only" htmlFor="job-status">
                  Filter by status
                </label>
                <select
                id="job-status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className={`${controlClasses} h-10 w-auto`}>
                
                  <option>All statuses</option>
                  <option>Draft</option>
                  <option>Published</option>
                  <option>Expired</option>
                  <option>Closed</option>
                </select>
              </div>
            </div>

            {visibleJobs.length === 0 ?
          <EmptyState
            icon={BriefcaseIcon}
            title="No job posts in this view"
            message="Create a vacancy, or widen the status filter to see drafts and closed roles."
            action={
            <Link to="/recruitment/jobs/new">
                    <Button variant="primary">Create job post</Button>
                  </Link>
            } /> :


          <ul className="divide-y divide-line border-t border-line">
                {visibleJobs.map((job) => {
              const pool = candidates.filter((candidate) => candidate.jobId === job.id);
              const closing = daysUntil(job.deadline);
              const manager = byId[job.hiringManagerId];
              return (
                <li key={job.id} className="flex flex-wrap items-start gap-6 p-5">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-base font-semibold tracking-tight text-ink">{job.title}</h3>
                          <Badge tone={jobStatusTone[job.status] ?? 'neutral'} dot>
                            {job.status}
                          </Badge>
                          {job.linkedin.status === 'Synced' ?
                      <Badge tone="slate">On LinkedIn</Badge> :
                      null}
                        </div>
                        <p className="mt-2 text-sm text-ink-muted">
                          {job.department} · {branchLabel(job.branchId)} · {job.employmentType} ·{' '}
                          {job.openings} opening{job.openings === 1 ? '' : 's'}
                        </p>
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft line-clamp-2">
                          {job.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs text-ink-faint">
                          <span>Hiring manager · {manager ? fullName(manager) : '—'}</span>
                          <span className={closing < 0 ? 'font-medium text-gold-ink' : undefined}>
                            {closing < 0 ?
                        `Deadline passed ${Math.abs(closing)} days ago` :
                        `Closes in ${closing} days · ${formatDate(job.deadline)}`}
                          </span>
                          {job.linkedin.impressions > 0 ?
                      <span>
                              {job.linkedin.impressions.toLocaleString()} impressions · {job.linkedin.clicks} clicks
                            </span> :
                      null}
                        </div>
                      </div>

                      <div className="w-32 shrink-0 text-right">
                        <p className="font-display text-3xl leading-none tracking-tightest text-ink">{pool.length}</p>
                        <p className="mt-1.5 text-xs text-ink-muted">applicants</p>
                        {pool.length > 0 ?
                    <Link
                      to={`/recruitment/candidates?job=${job.id}`}
                      className="mt-2 inline-block text-xs text-accent-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                      
                            Review pipeline
                          </Link> :
                    null}
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {job.status !== 'Published' ?
                    <Button
                      size="sm"
                      variant="primary"
                      icon={SendIcon}
                      disabled={busyId === job.id}
                      onClick={async () => {
                        await publishJob(job.id);
                        toast.success('Published to LinkedIn (simulated)', { description: job.title });
                      }}>
                      
                            {busyId === job.id ? 'Publishing…' : 'Publish'}
                          </Button> :

                    <Button size="sm" onClick={() => {closeJob(job.id);toast.success('Job closed', { description: job.title });}}>
                            Close job
                          </Button>
                    }
                        <Link to={`/recruitment/jobs/${job.id}/edit`}>
                          <Button size="sm" icon={PencilIcon}>
                            Edit
                          </Button>
                        </Link>
                        <Button
                      size="sm"
                      icon={CopyIcon}
                      onClick={() => {
                        const id = duplicateJob(job.id);
                        toast.success('Duplicated as a draft', { description: `${job.title} (copy)` });
                        if (id) navigate(`/recruitment/jobs/${id}/edit`);
                      }}>
                      
                          Duplicate
                        </Button>
                        {job.linkedin.permalink ?
                    <a href={job.linkedin.permalink} target="_blank" rel="noreferrer">
                            <Button size="sm" icon={ExternalLinkIcon}>
                              View
                            </Button>
                          </a> :
                    null}
                        <Button
                      size="sm"
                      variant="danger"
                      icon={Trash2Icon}
                      onClick={() => setConfirmDelete({ id: job.id, label: job.title, kind: 'job' })}>
                      
                          Delete
                        </Button>
                      </div>
                    </li>);

            })}
              </ul>
          }
          </Card>

          <LinkedInNotice />
        </div> :
      null}

      {tab === 'LinkedIn feed' ?
      <div className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-2">
            {posts.map((post) =>
          <Card key={post.id} as="article" className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={byId[post.authorId] ? fullName(byId[post.authorId]) : 'Northwind'} size="sm" />
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {byId[post.authorId] ? fullName(byId[post.authorId]) : 'Northwind'}
                      </p>
                      <p className="text-xs text-ink-faint">
                        {post.audience} · {formatDate(post.createdAt.slice(0, 10))}
                      </p>
                    </div>
                  </div>
                  <Badge tone={post.status === 'Published' ? 'accent' : 'neutral'} dot>
                    {post.status}
                  </Badge>
                </div>

                <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-relaxed text-ink-soft">{post.body}</p>

                {post.hashtags.length > 0 ?
            <p className="mt-4 flex flex-wrap gap-2 text-sm text-accent-ink">
                    {post.hashtags.map((tag) =>
              <span key={tag}>#{tag}</span>
              )}
                  </p> :
            null}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="text-xs text-ink-faint">
                    {post.linkedin.status === 'Synced' ?
                `${post.linkedin.impressions.toLocaleString()} impressions · ${post.linkedin.clicks} clicks` :
                'Not pushed to LinkedIn yet'}
                  </span>
                  <span className="flex items-center gap-2">
                    {post.status === 'Draft' ?
                <Button
                  size="sm"
                  variant="primary"
                  icon={SendIcon}
                  disabled={busyId === post.id}
                  onClick={async () => {
                    await publishPost(post.id);
                    toast.success('Post published (simulated)');
                  }}>
                  
                        {busyId === post.id ? 'Publishing…' : 'Publish'}
                      </Button> :
                null}
                    <Button
                  size="sm"
                  variant="danger"
                  icon={Trash2Icon}
                  onClick={() => setConfirmDelete({ id: post.id, label: 'this post', kind: 'post' })}>
                  
                      Delete
                    </Button>
                  </span>
                </div>
              </Card>
          )}
          </div>

          <LinkedInNotice />
        </div> :
      null}

      <Modal
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        title="New LinkedIn post"
        description="Write a company update. Attach a vacancy to turn it into a hiring post."
        footer={
        <>
            <Button onClick={() => setComposerOpen(false)}>Cancel</Button>
            <Button
            onClick={async () => {
              if (!postBody.trim()) return;
              await createPost(postBody, postAudience, postJobId || null, tagList(postTags), false);
              setComposerOpen(false);
              setPostBody('');
              toast.success('Saved as a draft');
            }}>
            
              Save as draft
            </Button>
            <Button
            variant="primary"
            icon={SendIcon}
            disabled={!postBody.trim()}
            onClick={async () => {
              await createPost(postBody, postAudience, postJobId || null, tagList(postTags), true);
              setComposerOpen(false);
              setPostBody('');
              toast.success('Published to LinkedIn (simulated)');
            }}>
            
              Publish
            </Button>
          </>
        }>
        
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-ink-soft" htmlFor="post-body">
              Post text
            </label>
            <textarea
              id="post-body"
              rows={6}
              value={postBody}
              onChange={(event) => setPostBody(event.target.value)}
              placeholder="What do you want to share with the network?"
              className={`${controlClasses} h-auto py-2.5`} />
            
            <p className="mt-2 text-xs text-ink-faint">{postBody.length} / 3000 characters</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-ink-soft" htmlFor="post-audience">
                Audience
              </label>
              <select
                id="post-audience"
                value={postAudience}
                onChange={(event) => setPostAudience(event.target.value as LinkedInPost['audience'])}
                className={`${controlClasses} h-10`}>
                
                <option>Public</option>
                <option>Company followers</option>
                <option>Group</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-ink-soft" htmlFor="post-job">
                Attach a job (optional)
              </label>
              <select
                id="post-job"
                value={postJobId}
                onChange={(event) => setPostJobId(event.target.value)}
                className={`${controlClasses} h-10`}>
                
                <option value="">No job attached</option>
                {jobs.
                filter((job) => job.status === 'Published').
                map((job) =>
                <option key={job.id} value={job.id}>
                      {job.title}
                    </option>
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-ink-soft" htmlFor="post-tags">
              Hashtags
            </label>
            <input
              id="post-tags"
              value={postTags}
              onChange={(event) => setPostTags(event.target.value)}
              placeholder="hiring, frontend, irbid"
              className={`${controlClasses} h-10`} />
            
          </div>

          <LinkedInNotice />
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmDelete !== null}
        destructive
        title={confirmDelete?.kind === 'job' ? 'Delete this job post?' : 'Delete this post?'}
        confirmLabel="Delete"
        message={
        <>
            <strong className="font-medium text-ink">{confirmDelete?.label}</strong> will be removed from the
            workspace. Applications already received stay in the candidate list.
          </>
        }
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => {
          if (confirmDelete?.kind === 'job') deleteJob(confirmDelete.id);
          if (confirmDelete?.kind === 'post') deletePost(confirmDelete.id);
          setConfirmDelete(null);
          toast.success('Deleted');
        }} />
      
    </div>);

}

function tagList(value: string): string[] {
  return value.
  split(/[,\s#]+/).
  map((tag) => tag.trim()).
  filter(Boolean);
}