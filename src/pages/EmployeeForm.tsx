import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, CheckCircle2Icon, SaveIcon, TriangleAlertIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Field, Select, TextArea, TextInput } from '../components/ui/Field';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { EmployeeFormStepper, type StepDefinition } from '../components/people/EmployeeFormStepper';
import { PhotoField } from '../components/people/PhotoField';
import { departments, fullName, locations } from '../data/employees';
import { useHrStore } from '../contexts/HrStore';
import { branches } from '../data/branches';
import { formatCurrency } from '../utils/format';
import type { Employee, EmployeeStatus, EmploymentType } from '../types/hr';

const steps: StepDefinition[] = [
{ id: 'personal', title: 'Personal details', description: 'Legal name and how to reach them.' },
{ id: 'role', title: 'Role & reporting', description: 'Job title, team and who they report to.' },
{ id: 'contract', title: 'Contract & pay', description: 'Start date, contract type and salary.' },
{ id: 'access', title: 'Access & onboarding', description: 'Systems, equipment and first-week owner.' },
{ id: 'review', title: 'Review & save', description: 'Confirm everything before it hits the record.' }];


interface FormState {
  photo: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  jobTitle: string;
  department: string;
  managerId: string;
  employmentType: string;
  status: string;
  startDate: string;
  salary: string;
  currency: string;
  probationMonths: string;
  accessProfile: string;
  equipment: string;
  buddyId: string;
  notes: string;
}

const emptyForm: FormState = {
  photo: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  location: 'Irbid',
  jobTitle: '',
  department: 'Engineering',
  managerId: 'e-1001',
  employmentType: 'Full-time',
  status: 'Probation',
  startDate: '',
  salary: '',
  currency: 'USD',
  probationMonths: '6',
  accessProfile: 'Standard employee',
  equipment: 'Laptop + monitor',
  buddyId: 'e-1005',
  notes: ''
};

export function EmployeeFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, byId, addEmployee, updateEmployee } = useHrStore();
  const existing = id ? byId[id] : undefined;
  const isEdit = Boolean(existing);

  const [form, setForm] = useState<FormState>(() =>
  existing ?
  {
    photo: existing.avatar,
    firstName: existing.firstName,
    lastName: existing.lastName,
    email: existing.email,
    phone: existing.phone,
    location: existing.location,
    jobTitle: existing.jobTitle,
    department: existing.department,
    managerId: existing.managerId ?? '',
    employmentType: existing.employmentType,
    status: existing.status,
    startDate: existing.startDate,
    salary: String(existing.salary),
    currency: existing.currency,
    probationMonths: '6',
    accessProfile: 'Standard employee',
    equipment: 'Laptop + monitor',
    buddyId: 'e-1005',
    notes: existing.bio
  } :
  emptyForm
  );
  const [step, setStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof FormState,>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (step === 0) {
      if (!form.firstName.trim()) next.firstName = 'First name is required.';
      if (!form.lastName.trim()) next.lastName = 'Last name is required.';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = 'Enter a valid work email address.';
    }
    if (step === 1) {
      if (!form.jobTitle.trim()) next.jobTitle = 'Job title is required.';
    }
    if (step === 2) {
      if (!form.startDate) next.startDate = 'Pick a start date.';
      const salary = Number(form.salary);
      if (!form.salary || Number.isNaN(salary) || salary <= 0) next.salary = 'Enter the annual gross salary.';
    }
    return next;
  }, [form, step]);

  const managerOptions = employees.filter((person) => person.id !== existing?.id);
  const name = `${form.firstName} ${form.lastName}`.trim() || 'New employee';

  /** Writes the form to the live directory. Photo stays optional throughout. */
  const commit = () => {
    if (existing) {
      updateEmployee(existing.id, {
        avatar: form.photo,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        location: form.location,
        jobTitle: form.jobTitle.trim(),
        department: form.department,
        managerId: form.managerId || null,
        employmentType: form.employmentType as EmploymentType,
        status: form.status as EmployeeStatus,
        startDate: form.startDate,
        salary: Number(form.salary) || 0,
        currency: form.currency,
        bio: form.notes
      });
      setSaved(true);
      return;
    }

    const branchId =
    branches.find((branch) => branch.city === form.location)?.id ?? branches[0].id;
    const record: Employee = {
      id: `e-${Math.floor(2000 + Math.random() * 7000)}`,
      employeeCode: `MP-${Math.floor(2000 + Math.random() * 7000)}`,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      avatar: form.photo,
      jobTitle: form.jobTitle.trim(),
      department: form.department,
      managerId: form.managerId || null,
      location: form.location,
      branchId,
      employmentType: form.employmentType as EmploymentType,
      status: form.status as EmployeeStatus,
      startDate: form.startDate,
      salary: Number(form.salary) || 0,
      currency: form.currency,
      tenureYears: 0,
      attendanceRate: 100,
      leaveBalance: 0,
      performanceScore: 3.5,
      skills: [],
      bio: form.notes,
      gender: 'Undisclosed',
      contractEndDate: null,
      probationEndDate: null,
      lastPromotionDate: null,
      engagementScore: 4,
      leadershipScore: 3,
      workStyle: 'Collaborative',
      availability: 'Committed',
      interests: [],
      skillLevels: {},
      absenceDays: 0,
      leaveTakenDays: 0,
      emergencyContact: { name: '', relationship: '', phone: '' }
    };
    addEmployee(record);
    setSaved(true);
  };

  const goNext = () => {
    if (Object.keys(errors).length > 0) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const goBack = () => {
    setShowErrors(false);
    setStep((prev) => Math.max(prev - 1, 0));
  };

  if (saved) {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft">
          <CheckCircle2Icon className="h-5 w-5 text-accent-ink" />
        </span>
        <h1 className="mt-4 text-lg font-semibold tracking-tight text-ink">
          {isEdit ? 'Changes saved' : `${name} has been added`}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {isEdit ?
          'The employee record has been updated and the change is logged in the audit trail.' :
          'An onboarding checklist has been created and the contract has been queued for signature.'}
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Button onClick={() => navigate('/employees')}>Back to directory</Button>
          {existing ?
          <Button variant="primary" onClick={() => navigate(`/employees/${existing.id}`)}>
              View profile
            </Button> :

          <Button variant="primary" onClick={() => navigate('/documents')}>
              Open documents
            </Button>
          }
        </div>
      </Card>);

  }

  return (
    <div className="space-y-6">
      <Link
        to={existing ? `/employees/${existing.id}` : '/employees'}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors duration-150 ease-soft hover:text-ink">
        
        <ArrowLeftIcon className="h-3.5 w-3.5" />
        {existing ? `Back to ${fullName(existing)}` : 'All employees'}
      </Link>

      <header className="border-b border-line pb-7">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          {isEdit ? `Edit ${fullName(existing!)}` : 'Add an employee'}
        </h1>
        <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-ink-muted">
          Five short stages. Nothing is written to the record until you confirm on the last one.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <EmployeeFormStepper steps={steps} current={step} onSelect={setStep} />
          <div className="mt-4 rounded-xl border border-line bg-surface p-4">
            <div className="flex items-center gap-2.5">
              <Avatar name={name} src={form.photo || undefined} size="sm" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-ink">{name}</span>
                <span className="block truncate text-xs text-ink-muted">
                  {form.jobTitle || 'Role not set'}
                </span>
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            commit();
          }}>
          
          <Card>
            <CardHeader title={steps[step].title} description={steps[step].description} />

            {showErrors && Object.keys(errors).length > 0 ?
            <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-rose-soft px-3 py-2.5">
                <TriangleAlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose-ink" />
                <p className="text-xs leading-relaxed text-rose-ink">
                  {Object.keys(errors).length} field{Object.keys(errors).length > 1 ? 's' : ''} need attention before
                  you can continue.
                </p>
              </div> :
            null}

            <div className="mt-5">
              {step === 0 ?
              <div className="grid gap-5 sm:grid-cols-2">
                  <div className="border-b border-line pb-6 sm:col-span-2">
                    <PhotoField name={name} value={form.photo} onChange={(value) => set('photo', value)} />
                  </div>
                  <Field label="First name" htmlFor="firstName" required error={showErrors ? errors.firstName : undefined}>
                    <TextInput
                    id="firstName"
                    value={form.firstName}
                    onChange={(event) => set('firstName', event.target.value)}
                    placeholder="Amara" />
                  
                  </Field>
                  <Field label="Last name" htmlFor="lastName" required error={showErrors ? errors.lastName : undefined}>
                    <TextInput
                    id="lastName"
                    value={form.lastName}
                    onChange={(event) => set('lastName', event.target.value)}
                    placeholder="Osei" />
                  
                  </Field>
                  <Field
                  label="Work email"
                  htmlFor="email"
                  required
                  hint="Used for the account invite and payslips."
                  error={showErrors ? errors.email : undefined}>
                  
                    <TextInput
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(event) => set('email', event.target.value)}
                    placeholder="first.last@northwind.co" />
                  
                  </Field>
                  <Field label="Phone" htmlFor="phone" hint="Optional, used for urgent contact only.">
                    <TextInput
                    id="phone"
                    value={form.phone}
                    onChange={(event) => set('phone', event.target.value)}
                    placeholder="+31 6 0000 0000" />
                  
                  </Field>
                  <Field label="Primary location" htmlFor="location" className="sm:col-span-2">
                    <Select
                    id="location"
                    options={locations}
                    value={form.location}
                    onChange={(event) => set('location', event.target.value)} />
                  
                  </Field>
                </div> :
              null}

              {step === 1 ?
              <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Job title" htmlFor="jobTitle" required error={showErrors ? errors.jobTitle : undefined}>
                    <TextInput
                    id="jobTitle"
                    value={form.jobTitle}
                    onChange={(event) => set('jobTitle', event.target.value)}
                    placeholder="Backend Engineer" />
                  
                  </Field>
                  <Field label="Department" htmlFor="department">
                    <Select
                    id="department"
                    options={departments}
                    value={form.department}
                    onChange={(event) => set('department', event.target.value)} />
                  
                  </Field>
                  <Field label="Reports to" htmlFor="managerId" hint="Approves leave and owns the review.">
                    <select
                    id="managerId"
                    value={form.managerId}
                    onChange={(event) => set('managerId', event.target.value)}
                    className="h-9 w-full appearance-none rounded-lg border border-line-strong bg-surface px-3 pr-8 text-sm text-ink transition-colors duration-150 ease-soft hover:border-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25">
                    
                      <option value="">No manager (department head)</option>
                      {managerOptions.map((person) =>
                    <option key={person.id} value={person.id}>
                          {fullName(person)} — {person.jobTitle}
                        </option>
                    )}
                    </select>
                  </Field>
                  <Field label="Status on record" htmlFor="status">
                    <Select
                    id="status"
                    options={['Active', 'Probation', 'On leave', 'Offboarding']}
                    value={form.status}
                    onChange={(event) => set('status', event.target.value)} />
                  
                  </Field>
                </div> :
              null}

              {step === 2 ?
              <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Contract type" htmlFor="employmentType">
                    <Select
                    id="employmentType"
                    options={['Full-time', 'Part-time', 'Contract', 'Intern']}
                    value={form.employmentType}
                    onChange={(event) => set('employmentType', event.target.value)} />
                  
                  </Field>
                  <Field label="Start date" htmlFor="startDate" required error={showErrors ? errors.startDate : undefined}>
                    <TextInput
                    id="startDate"
                    type="date"
                    value={form.startDate}
                    onChange={(event) => set('startDate', event.target.value)} />
                  
                  </Field>
                  <Field
                  label="Annual gross salary"
                  htmlFor="salary"
                  required
                  hint="Full-time equivalent, before pro-rating."
                  error={showErrors ? errors.salary : undefined}>
                  
                    <TextInput
                    id="salary"
                    inputMode="numeric"
                    value={form.salary}
                    onChange={(event) => set('salary', event.target.value.replace(/[^\d]/g, ''))}
                    placeholder="72000" />
                  
                  </Field>
                  <Field label="Currency" htmlFor="currency">
                    <Select
                    id="currency"
                    options={['EUR', 'GBP', 'USD']}
                    value={form.currency}
                    onChange={(event) => set('currency', event.target.value)} />
                  
                  </Field>
                  <Field label="Probation period" htmlFor="probationMonths" className="sm:col-span-2">
                    <Select
                    id="probationMonths"
                    options={['None', '1', '3', '6']}
                    value={form.probationMonths}
                    onChange={(event) => set('probationMonths', event.target.value)} />
                  
                  </Field>
                </div> :
              null}

              {step === 3 ?
              <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Access profile" htmlFor="accessProfile" hint="Determines the app and folder permissions.">
                    <Select
                    id="accessProfile"
                    options={['Standard employee', 'Manager', 'Finance', 'People Ops admin', 'Contractor (limited)']}
                    value={form.accessProfile}
                    onChange={(event) => set('accessProfile', event.target.value)} />
                  
                  </Field>
                  <Field label="Equipment bundle" htmlFor="equipment">
                    <Select
                    id="equipment"
                    options={['Laptop + monitor', 'Laptop only', 'Laptop + design kit', 'Bring your own device']}
                    value={form.equipment}
                    onChange={(event) => set('equipment', event.target.value)} />
                  
                  </Field>
                  <Field label="Onboarding buddy" htmlFor="buddyId" className="sm:col-span-2">
                    <select
                    id="buddyId"
                    value={form.buddyId}
                    onChange={(event) => set('buddyId', event.target.value)}
                    className="h-9 w-full appearance-none rounded-lg border border-line-strong bg-surface px-3 pr-8 text-sm text-ink transition-colors duration-150 ease-soft hover:border-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25">
                    
                      {employees.map((person) =>
                    <option key={person.id} value={person.id}>
                          {fullName(person)} — {person.department}
                        </option>
                    )}
                    </select>
                  </Field>
                  <Field label="Notes for People Ops" htmlFor="notes" className="sm:col-span-2">
                    <TextArea
                    id="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(event) => set('notes', event.target.value)}
                    placeholder="Anything the onboarding owner should know — visa status, phased start, accessibility needs." />
                  
                  </Field>
                </div> :
              null}

              {step === 4 ?
              <div className="space-y-5">
                  <div className="rounded-xl bg-subtle p-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={name} src={form.photo || undefined} size="lg" />
                      <div className="min-w-0">
                        <p className="truncate text-base font-semibold text-ink">{name}</p>
                        <p className="truncate text-sm text-ink-muted">
                          {form.jobTitle || 'Role not set'} · {form.department}
                        </p>
                      </div>
                      <Badge className="ml-auto" tone="gold">
                        {form.status}
                      </Badge>
                    </div>
                  </div>

                  <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    <SummaryRow label="Work email" value={form.email || '—'} />
                    <SummaryRow label="Phone" value={form.phone || '—'} />
                    <SummaryRow label="Location" value={form.location} />
                    <SummaryRow label="Profile photo" value={form.photo ? 'Uploaded' : 'Not provided — initials shown'} />
                    <SummaryRow
                    label="Reports to"
                    value={form.managerId && byId[form.managerId] ? fullName(byId[form.managerId]) : 'No manager'} />
                  
                    <SummaryRow label="Contract" value={form.employmentType} />
                    <SummaryRow label="Start date" value={form.startDate || '—'} />
                    <SummaryRow
                    label="Salary"
                    value={form.salary ? `${formatCurrency(Number(form.salary))} / year` : '—'} />
                  
                    <SummaryRow
                    label="Probation"
                    value={form.probationMonths === 'None' ? 'None' : `${form.probationMonths} months`} />
                  
                    <SummaryRow label="Access profile" value={form.accessProfile} />
                    <SummaryRow label="Equipment" value={form.equipment} />
                  </dl>

                  <div className="rounded-lg bg-accent-soft px-3 py-2.5 text-xs leading-relaxed text-accent-ink">
                    Saving creates the employment contract for signature, an onboarding checklist assigned to{' '}
                    {byId[form.buddyId] ? fullName(byId[form.buddyId]) : 'People Ops'}, and adds this person to the
                    next payroll run.
                  </div>
                </div> :
              null}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
              <p className="text-2xs text-ink-muted">
                Stage {step + 1} of {steps.length}
              </p>
              <div className="flex items-center gap-2">
                {step > 0 ? <Button onClick={goBack}>Back</Button> : null}
                {step < steps.length - 1 ?
                <Button variant="primary" trailingIcon={ArrowRightIcon} onClick={goNext}>
                    Continue
                  </Button> :

                <Button variant="primary" type="submit" icon={SaveIcon}>
                    {isEdit ? 'Save changes' : 'Add employee'}
                  </Button>
                }
              </div>
            </div>
          </Card>
        </form>
      </div>
    </div>);

}

function SummaryRow({ label, value }: {label: string;value: string;}) {
  return (
    <div className="border-b border-line pb-2.5">
      <dt className="text-xs uppercase tracking-wide text-ink-faint">{label}</dt>
      <dd className="mt-1 truncate text-sm text-ink-soft">{value}</dd>
    </div>);

}