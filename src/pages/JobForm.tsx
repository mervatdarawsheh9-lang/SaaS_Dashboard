import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { EyeIcon, LinkedinIcon, SaveIcon, SendIcon, XIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { controlClasses } from '../components/ui/Field';
import { LinkedInNotice } from '../components/recruitment/LinkedInNotice';
import { useRecruitment, type JobDraft } from '../contexts/RecruitmentStore';
import { useHrStore } from '../contexts/HrStore';
import { branches, branchById } from '../data/branches';
import { departments, fullName } from '../data/employees';
import { renderJobPreview } from '../utils/linkedin';
import { cn } from '../utils/cn';
import type { EducationLevel } from '../types/recruitment';
import type { EmploymentType } from '../types/hr';

const employmentTypes: EmploymentType[] = ['Full-time', 'Part-time', 'Contract', 'Intern'];
const educationLevels: EducationLevel[] = ['High school', 'Diploma', 'Bachelor', 'Master', 'PhD'];

interface FormState {
  title: string;
  department: string;
  branchId: string;
  employmentType: EmploymentType;
  description: string;
  skills: string;
  minExperienceYears: string;
  education: EducationLevel;
  salaryMin: string;
  salaryMax: string;
  deadline: string;
  openings: string;
  hiringManagerId: string;
}

export function JobFormPage() {
  const { id } = useParams<{id: string;}>();
  const navigate = useNavigate();
  const { jobById, createJob, updateJob, publishJob, busyId } = useRecruitment();
  const { employees, byId } = useHrStore();

  const existing = id ? jobById[id] : undefined;
  const isEdit = Boolean(existing);

  const [form, setForm] = useState<FormState>(() => ({
    title: existing?.title ?? '',
    department: existing?.department ?? departments[0],
    branchId: existing?.branchId ?? branches[0].id,
    employmentType: existing?.employmentType ?? 'Full-time',
    description: existing?.description ?? '',
    skills: existing?.requiredSkills.join(', ') ?? '',
    minExperienceYears: String(existing?.minExperienceYears ?? 3),
    education: existing?.education ?? 'Bachelor',
    salaryMin: existing?.salaryMin ? String(existing.salaryMin) : '',
    salaryMax: existing?.salaryMax ? String(existing.salaryMax) : '',
    deadline: existing?.deadline ?? '',
    openings: String(existing?.openings ?? 1),
    hiringManagerId: existing?.hiringManagerId ?? 'e-1001'
  }));
  const [touched, setTouched] = useState(false);

  const set = <K extends keyof FormState,>(key: K, value: FormState[K]) =>
  setForm((prev) => ({ ...prev, [key]: value }));

  const skills = form.skills.
  split(',').
  map((skill) => skill.trim()).
  filter(Boolean);

  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.title.trim()) errors.title = 'A job title is required.';
  if (form.description.trim().length < 40) errors.description = 'Write at least a couple of sentences — LinkedIn truncates anything shorter badly.';
  if (skills.length === 0) errors.skills = 'List at least one required skill so candidates can be scored.';
  if (!form.deadline) errors.deadline = 'An application deadline is required.';
  if (Number(form.openings) < 1) errors.openings = 'There must be at least one opening.';
  if (form.salaryMin && form.salaryMax && Number(form.salaryMin) > Number(form.salaryMax)) {
    errors.salaryMax = 'The maximum must be higher than the minimum.';
  }
  const valid = Object.keys(errors).length === 0;

  const draft: JobDraft = useMemo(
    () => ({
      title: form.title.trim(),
      department: form.department,
      branchId: form.branchId,
      employmentType: form.employmentType,
      description: form.description.trim(),
      requiredSkills: skills,
      minExperienceYears: Number(form.minExperienceYears) || 0,
      education: form.education,
      salaryMin: form.salaryMin ? Number(form.salaryMin) : null,
      salaryMax: form.salaryMax ? Number(form.salaryMax) : null,
      currency: 'USD',
      deadline: form.deadline,
      openings: Number(form.openings) || 1,
      hiringManagerId: form.hiringManagerId
    }),
    [form, skills]
  );

  const previewText = renderJobPreview({
    ...draft,
    id: 'preview',
    status: 'Draft',
    createdAt: '',
    publishedAt: null,
    linkedin: { postUrn: null, permalink: null, syncedAt: null, status: 'Not synced', message: null, impressions: 0, clicks: 0 }
  });

  const save = async (publish: boolean) => {
    setTouched(true);
    if (!valid) {
      toast.error('Some required fields still need attention');
      return;
    }
    if (isEdit && existing) {
      updateJob(existing.id, draft);
      if (publish) await publishJob(existing.id);
      toast.success(publish ? 'Updated and published (simulated)' : 'Changes saved');
    } else {
      await createJob(draft, publish);
      toast.success(publish ? 'Published to LinkedIn (simulated)' : 'Saved as a draft');
    }
    navigate('/recruitment');
  };

  const branch = branchById(form.branchId);
  const managers = employees.filter((person) => employees.some((other) => other.managerId === person.id));

  return (
    <div className="space-y-8">
      <PageHeader
        title={isEdit ? `Edit — ${existing?.title}` : 'Create a job post'}
        description="One form for the vacancy and the LinkedIn listing. The preview on the right is exactly what would be pushed to LinkedIn."
        meta={
        <>
            {isEdit && existing ?
          <Badge tone={existing.status === 'Published' ? 'accent' : 'neutral'} dot>
                {existing.status}
              </Badge> :

          <Badge tone="neutral" dot>
                New draft
              </Badge>
          }
            <span className="text-sm text-ink-muted">Fields marked with an asterisk are required</span>
          </>
        }
        actions={
        <>
            <Button icon={XIcon} onClick={() => navigate('/recruitment')}>
              Cancel
            </Button>
            <Button icon={SaveIcon} onClick={() => save(false)}>
              Save as draft
            </Button>
            <Button variant="primary" icon={SendIcon} disabled={busyId !== null} onClick={() => save(true)}>
              {busyId !== null ? 'Publishing…' : 'Publish to LinkedIn'}
            </Button>
          </>
        } />
      

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:items-start">
        <div className="space-y-6">
          <Card as="section">
            <CardHeader title="Role" description="How the vacancy is titled and where it sits in the company." />
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FormRow label="Job title" required error={touched ? errors.title : undefined} className="sm:col-span-2">
                <input
                  value={form.title}
                  onChange={(event) => set('title', event.target.value)}
                  placeholder="e.g. Senior Frontend Engineer"
                  className={`${controlClasses} h-10`} />
                
              </FormRow>

              <FormRow label="Department" required>
                <select
                  value={form.department}
                  onChange={(event) => set('department', event.target.value)}
                  className={`${controlClasses} h-10`}>
                  
                  {departments.map((item) =>
                  <option key={item}>{item}</option>
                  )}
                </select>
              </FormRow>

              <FormRow label="Location" required>
                <select
                  value={form.branchId}
                  onChange={(event) => set('branchId', event.target.value)}
                  className={`${controlClasses} h-10`}>
                  
                  {branches.map((item) =>
                  <option key={item.id} value={item.id}>
                      {item.city}, {item.country}
                    </option>
                  )}
                </select>
              </FormRow>

              <FormRow label="Employment type" required>
                <select
                  value={form.employmentType}
                  onChange={(event) => set('employmentType', event.target.value as EmploymentType)}
                  className={`${controlClasses} h-10`}>
                  
                  {employmentTypes.map((item) =>
                  <option key={item}>{item}</option>
                  )}
                </select>
              </FormRow>

              <FormRow label="Number of openings" required error={touched ? errors.openings : undefined}>
                <input
                  type="number"
                  min={1}
                  value={form.openings}
                  onChange={(event) => set('openings', event.target.value)}
                  className={`${controlClasses} h-10`} />
                
              </FormRow>

              <FormRow label="Hiring manager" required className="sm:col-span-2">
                <select
                  value={form.hiringManagerId}
                  onChange={(event) => set('hiringManagerId', event.target.value)}
                  className={`${controlClasses} h-10`}>
                  
                  {managers.map((person) =>
                  <option key={person.id} value={person.id}>
                      {fullName(person)} — {person.jobTitle}
                    </option>
                  )}
                </select>
              </FormRow>
            </div>
          </Card>

          <Card as="section">
            <CardHeader title="Description" description="The body of the LinkedIn listing." />
            <div className="mt-5">
              <FormRow label="Job description" required error={touched ? errors.description : undefined}>
                <textarea
                  rows={8}
                  value={form.description}
                  onChange={(event) => set('description', event.target.value)}
                  placeholder="What the person will own, who they work with, and what the stack looks like."
                  className={`${controlClasses} h-auto py-2.5`} />
                
              </FormRow>
            </div>
          </Card>

          <Card as="section">
            <CardHeader
              title="Requirements"
              description="These drive the candidate matching score, so be specific and realistic." />
            
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FormRow
                label="Required skills"
                required
                hint="Comma separated. Each one is scored against the candidate's level."
                error={touched ? errors.skills : undefined}
                className="sm:col-span-2">
                
                <input
                  value={form.skills}
                  onChange={(event) => set('skills', event.target.value)}
                  placeholder="React, TypeScript, CSS, Testing, Git"
                  className={`${controlClasses} h-10`} />
                
              </FormRow>

              {skills.length > 0 ?
              <ul className="flex flex-wrap gap-2 sm:col-span-2">
                  {skills.map((skill) =>
                <li key={skill}>
                      <Badge tone="slate">{skill}</Badge>
                    </li>
                )}
                </ul> :
              null}

              <FormRow label="Required experience" required hint="Minimum years.">
                <input
                  type="number"
                  min={0}
                  value={form.minExperienceYears}
                  onChange={(event) => set('minExperienceYears', event.target.value)}
                  className={`${controlClasses} h-10`} />
                
              </FormRow>

              <FormRow label="Education" required>
                <select
                  value={form.education}
                  onChange={(event) => set('education', event.target.value as EducationLevel)}
                  className={`${controlClasses} h-10`}>
                  
                  {educationLevels.map((item) =>
                  <option key={item}>{item}</option>
                  )}
                </select>
              </FormRow>

              <FormRow label="Application deadline" required error={touched ? errors.deadline : undefined}>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(event) => set('deadline', event.target.value)}
                  className={`${controlClasses} h-10`} />
                
              </FormRow>
            </div>
          </Card>

          <Card as="section">
            <CardHeader
              title="Compensation"
              description="Optional. Leaving it blank shows “shared at first interview” on the listing." />
            
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FormRow label="Salary range from" hint="USD per year.">
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={form.salaryMin}
                  onChange={(event) => set('salaryMin', event.target.value)}
                  placeholder="Optional"
                  className={`${controlClasses} h-10`} />
                
              </FormRow>
              <FormRow label="Salary range to" error={touched ? errors.salaryMax : undefined}>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={form.salaryMax}
                  onChange={(event) => set('salaryMax', event.target.value)}
                  placeholder="Optional"
                  className={`${controlClasses} h-10`} />
                
              </FormRow>
            </div>
          </Card>
        </div>

        <div className="space-y-5 xl:sticky xl:top-24">
          <Card as="section" flush>
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <EyeIcon className="h-4 w-4 text-ink-muted" />
                LinkedIn preview
              </span>
              <LinkedinIcon className="h-5 w-5 text-slate" />
            </div>

            <div className="p-5">
              <div className="rounded-2xl border border-line bg-subtle/40 p-5">
                <div className="flex items-start gap-3">
                  <Avatar name="Northwind" size="md" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">Northwind</p>
                    <p className="text-xs text-ink-muted">
                      {branch ? `${branch.city}, ${branch.country}` : 'Location to confirm'} · Promoted
                    </p>
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  {form.title.trim() || 'Job title goes here'}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">
                  {form.department} · {form.employmentType}
                </p>

                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                  {form.description.trim() || 'The job description will appear here as candidates would read it on LinkedIn.'}
                </p>

                {skills.length > 0 ?
                <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Skills</p>
                    <p className="mt-1.5 text-sm text-ink-soft">{skills.join(' · ')}</p>
                  </div> :
                null}

                <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
                  <Line label="Experience" value={`${form.minExperienceYears || 0}+ years`} />
                  <Line label="Education" value={form.education} />
                  <Line
                    label="Compensation"
                    value={
                    form.salaryMin && form.salaryMax ?
                    `USD ${Number(form.salaryMin).toLocaleString()} – ${Number(form.salaryMax).toLocaleString()}` :
                    'Shared at first interview'
                    } />
                  
                  <Line label="Openings" value={form.openings || '1'} />
                  <Line label="Apply by" value={form.deadline || 'Not set'} />
                </dl>
              </div>

              <details className="mt-4">
                <summary className="cursor-pointer text-sm text-ink-muted hover:text-ink">
                  Show the raw payload that would be sent
                </summary>
                <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-subtle p-4 text-xs leading-relaxed text-ink-soft">
                  {previewText}
                </pre>
              </details>
            </div>
          </Card>

          <LinkedInNotice />
        </div>
      </div>
    </div>);

}

function FormRow({
  label,
  required,
  hint,
  error,
  className,
  children







}: {label: string;required?: boolean;hint?: string;error?: string;className?: string;children: React.ReactNode;}) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-2 block text-sm font-medium text-ink-soft">
        {label}
        {required ? <span className="ml-1 text-clay-ink">*</span> : <span className="ml-1.5 text-xs text-ink-faint">optional</span>}
      </span>
      {children}
      {error ?
      <span className="mt-1.5 block text-xs text-rose-ink">{error}</span> :
      hint ?
      <span className="mt-1.5 block text-xs text-ink-faint">{hint}</span> :
      null}
    </label>);

}

function Line({ label, value }: {label: string;value: string;}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="font-medium text-ink">{value}</dd>
    </div>);

}