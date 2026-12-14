import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeftIcon,
  BriefcaseIcon,
  CalendarIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  UserIcon } from
'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Tabs } from '../components/ui/Tabs';
import { Progress } from '../components/ui/Progress';
import { StatusBadge } from '../components/people/StatusBadge';
import { AttendanceStrip } from '../components/attendance/AttendanceStrip';
import { directReports, employeeName, findEmployee, fullName } from '../data/employees';
import { attendanceTimeline } from '../data/attendance';
import { leaveRequests, leaveStatusMeta, leaveTypeMeta } from '../data/leave';
import { hrDocuments, documentStatusMeta } from '../data/documents';
import { performanceReviews, reviewStageMeta } from '../data/performance';
import { trainingAssignments, trainingCourses } from '../data/training';
import { augustPayslips } from '../data/payroll';
import { formatCurrency, formatDate, formatPercent, formatRange } from '../utils/format';

const tabs = ['Overview', 'Time & leave', 'Documents', 'Growth'] as const;

export function EmployeeProfilePage() {
  const { id } = useParams();
  const person = findEmployee(id);
  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview');

  if (!person) {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <h1 className="text-lg font-semibold text-ink">We couldn’t find that employee</h1>
        <p className="mt-2 text-sm text-ink-muted">
          The profile may have been archived after offboarding, or the link is out of date.
        </p>
        <Link
          to="/employees"
          className="mt-4 inline-block text-sm font-medium text-accent-ink underline decoration-accent/40 underline-offset-4">
          
          Back to the directory
        </Link>
      </Card>);

  }

  const name = fullName(person);
  const timeline = attendanceTimeline.find((row) => row.employeeId === person.id)?.days ?? '';
  const personLeave = leaveRequests.filter((request) => request.employeeId === person.id);
  const personDocs = hrDocuments.filter((doc) => doc.employeeId === person.id);
  const review = performanceReviews.find((item) => item.employeeId === person.id);
  const learning = trainingAssignments.filter((item) => item.employeeId === person.id);
  const payslip = augustPayslips.find((item) => item.employeeId === person.id);
  const reports = directReports(person.id);

  return (
    <div className="space-y-6">
      <Link
        to="/employees"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors duration-150 ease-soft hover:text-ink">
        
        <ArrowLeftIcon className="h-3.5 w-3.5" />
        All employees
      </Link>

      <header className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-4">
          <Avatar name={name} size="xl" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-ink">{name}</h1>
              <StatusBadge status={person.status} />
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              {person.jobTitle} · {person.department}
            </p>
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-muted">
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Employee ID</dt>
                <UserIcon className="h-3.5 w-3.5 text-ink-faint" />
                <dd>{person.employeeCode}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Email</dt>
                <MailIcon className="h-3.5 w-3.5 text-ink-faint" />
                <dd>{person.email}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Phone</dt>
                <PhoneIcon className="h-3.5 w-3.5 text-ink-faint" />
                <dd>{person.phone}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Location</dt>
                <MapPinIcon className="h-3.5 w-3.5 text-ink-faint" />
                <dd>{person.location}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button icon={MailIcon}>Message</Button>
          <Link to={`/employees/${person.id}/edit`}>
            <Button variant="primary" icon={PencilIcon}>
              Edit profile
            </Button>
          </Link>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start">
        <div className="space-y-4">
          <Card>
            <CardHeader title="Employment" />
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Contract" value={person.employmentType} />
              <Row label="Start date" value={formatDate(person.startDate)} />
              <Row label="Tenure" value={`${person.tenureYears.toFixed(1)} years`} />
              <Row label="Manager" value={employeeName(person.managerId)} />
              <Row label="Base salary" value={`${formatCurrency(person.salary)} / year`} />
              {payslip ? <Row label="Net (August)" value={formatCurrency(payslip.net)} /> : null}
            </dl>
          </Card>

          <Card>
            <CardHeader title="At a glance" />
            <ul className="mt-4 space-y-4">
              <Metric label="Attendance, 14 days" value={formatPercent(person.attendanceRate)} progress={person.attendanceRate} />
              <Metric
                label="Performance rating"
                value={`${person.performanceScore.toFixed(1)} / 5`}
                progress={person.performanceScore / 5 * 100}
                tone="slate" />
              
              <Metric
                label="Leave balance"
                value={`${person.leaveBalance} days`}
                progress={person.leaveBalance / 25 * 100}
                tone="clay" />
              
            </ul>
          </Card>

          {reports.length > 0 ?
          <Card>
              <CardHeader title={`Direct reports (${reports.length})`} />
              <ul className="mt-3 space-y-2">
                {reports.map((report) =>
              <li key={report.id}>
                    <Link
                  to={`/employees/${report.id}`}
                  className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-150 ease-soft hover:bg-subtle">
                  
                      <Avatar name={fullName(report)} size="xs" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-medium text-ink">{fullName(report)}</span>
                        <span className="block truncate text-2xs text-ink-faint">{report.jobTitle}</span>
                      </span>
                    </Link>
                  </li>
              )}
              </ul>
            </Card> :
          null}
        </div>

        <div>
          <Tabs tabs={tabs} value={tab} onChange={setTab} label="Employee profile sections" />

          <div className="mt-5 space-y-4">
            {tab === 'Overview' ?
            <>
                <Card>
                  <CardHeader title="About" />
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{person.bio}</p>
                </Card>
                <Card>
                  <CardHeader title="Skills" description="Self-assessed and confirmed by the manager at review time." />
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {person.skills.map((skill) =>
                  <li key={skill}>
                        <Badge tone="neutral" className="px-2.5 py-1 text-xs">
                          {skill}
                        </Badge>
                      </li>
                  )}
                  </ul>
                </Card>
                <Card>
                  <CardHeader title="Recent activity" />
                  <ol className="mt-3 divide-y divide-line border-t border-line text-sm">
                    <ActivityRow icon={BriefcaseIcon} label="Salary amendment signed" at="1 Aug 2026" />
                    <ActivityRow icon={CalendarIcon} label="Leave balance recalculated for the new accrual year" at="1 Jul 2026" />
                    <ActivityRow icon={FileTextIcon} label="Remote work policy v4 acknowledged" at="14 Jun 2026" />
                  </ol>
                </Card>
              </> :
            null}

            {tab === 'Time & leave' ?
            <>
                <Card>
                  <CardHeader title="Last 14 working days" description="Hover a block for the day and status." />
                  <AttendanceStrip className="mt-4" days={timeline} personName={name} />
                  <p className="mt-3 text-xs text-ink-muted">
                    {formatPercent(person.attendanceRate)} attendance · {person.leaveBalance} leave days remaining
                  </p>
                </Card>
                <Card flush>
                  <div className="p-5 pb-4">
                    <CardHeader title="Leave history" description="Requests submitted by this employee." />
                  </div>
                  {personLeave.length === 0 ?
                <p className="px-5 pb-5 text-sm text-ink-muted">No leave requests on record.</p> :

                <ul className="divide-y divide-line border-t border-line">
                      {personLeave.map((request) =>
                  <li key={request.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                          <Badge tone={leaveTypeMeta[request.type].tone}>{request.type}</Badge>
                          <span className="text-sm text-ink-soft">{formatRange(request.from, request.to)}</span>
                          <span className="text-xs text-ink-muted">{request.days} days</span>
                          <Badge className="ml-auto" tone={leaveStatusMeta[request.status].tone}>
                            {request.status}
                          </Badge>
                        </li>
                  )}
                    </ul>
                }
                </Card>
              </> :
            null}

            {tab === 'Documents' ?
            <Card flush>
                <div className="p-5 pb-4">
                  <CardHeader
                  title="Documents"
                  description="Contracts, identity checks and certificates held for this employee."
                  action={<Button size="sm">Upload</Button>} />
                
                </div>
                {personDocs.length === 0 ?
              <p className="px-5 pb-5 text-sm text-ink-muted">Nothing filed yet for this employee.</p> :

              <ul className="divide-y divide-line border-t border-line">
                    {personDocs.map((doc) =>
                <li key={doc.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                        <FileTextIcon className="h-4 w-4 shrink-0 text-ink-faint" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm text-ink-soft">{doc.name}</span>
                          <span className="block text-2xs text-ink-faint">
                            {doc.category} · updated {formatDate(doc.updatedAt)}
                          </span>
                        </span>
                        <Badge tone={documentStatusMeta[doc.status].tone}>{doc.status}</Badge>
                      </li>
                )}
                  </ul>
              }
              </Card> :
            null}

            {tab === 'Growth' ?
            <>
                <Card>
                  <CardHeader title="Current review" description={review ? review.cycle : 'No cycle assigned'} />
                  {review ?
                <div className="mt-4 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge tone={reviewStageMeta[review.stage].tone}>{review.stage}</Badge>
                        <span className="text-xs text-ink-muted">
                          Reviewer {employeeName(review.reviewerId)} · due {formatDate(review.dueDate)}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-soft">{review.highlight}</p>
                      <div>
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="text-ink-muted">Goals met</span>
                          <span className="tabular-nums text-ink-soft">
                            {review.goalsMet} of {review.goalsTotal}
                          </span>
                        </div>
                        <Progress className="mt-1.5" value={review.goalsMet / review.goalsTotal * 100} label="Goals met" />
                      </div>
                    </div> :

                <p className="mt-3 text-sm text-ink-muted">
                      This employee is not part of the current cycle — usually because they joined after goals were locked.
                    </p>
                }
                </Card>
                <Card>
                  <CardHeader title="Learning" description="Assigned courses and progress." />
                  {learning.length === 0 ?
                <p className="mt-3 text-sm text-ink-muted">No courses assigned right now.</p> :

                <ul className="mt-4 space-y-4">
                      {learning.map((item) => {
                    const course = trainingCourses.find((entry) => entry.id === item.courseId);
                    if (!course) return null;
                    return (
                      <li key={item.courseId}>
                            <div className="flex items-baseline justify-between gap-3 text-sm">
                              <span className="truncate text-ink-soft">{course.title}</span>
                              <span className="shrink-0 text-xs tabular-nums text-ink-muted">{item.progress}%</span>
                            </div>
                            <Progress
                          className="mt-1.5"
                          value={item.progress}
                          label={course.title}
                          tone={item.progress === 100 ? 'accent' : 'slate'} />
                        
                            <p className="mt-1 text-2xs text-ink-faint">
                              {course.provider} · due {formatDate(item.dueDate)}
                            </p>
                          </li>);

                  })}
                    </ul>
                }
                </Card>
              </> :
            null}
          </div>
        </div>
      </div>
    </div>);

}

function Row({ label, value }: {label: string;value: string;}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="text-right text-sm font-medium text-ink">{value}</dd>
    </div>);

}

function Metric({
  label,
  value,
  progress,
  tone = 'accent'





}: {label: string;value: string;progress: number;tone?: 'accent' | 'slate' | 'clay';}) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs text-ink-muted">{label}</span>
        <span className="text-sm font-medium tabular-nums text-ink">{value}</span>
      </div>
      <Progress className="mt-1.5" value={progress} label={label} tone={tone} />
    </li>);

}

function ActivityRow({
  icon: Icon,
  label,
  at




}: {icon: React.ComponentType<{className?: string;}>;label: string;at: string;}) {
  return (
    <li className="flex items-center gap-3 py-3">
      <Icon className="h-4 w-4 shrink-0 text-ink-faint" />
      <span className="min-w-0 flex-1 text-ink-soft">{label}</span>
      <span className="shrink-0 text-2xs text-ink-faint">{at}</span>
    </li>);

}