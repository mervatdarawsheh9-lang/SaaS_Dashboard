import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon, PlusIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { BarChart } from '../components/charts/BarChart';
import {
  learningHoursByQuarter,
  skillCoverage,
  trainingAssignments,
  trainingCourses } from
'../data/training';
import { employeeName } from '../data/employees';
import { formatDate } from '../utils/format';

export function TrainingPage() {
  const mandatory = trainingCourses.filter((course) => course.required);
  const optional = trainingCourses.filter((course) => !course.required);
  const outstanding = trainingAssignments.
  filter((assignment) => {
    const course = trainingCourses.find((item) => item.id === assignment.courseId);
    return course?.required && assignment.progress < 100;
  }).
  sort((a, b) => a.progress - b.progress);

  const totalHours = trainingCourses.reduce((sum, course) => sum + course.hours * course.enrolled, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Training & skills"
        description="Mandatory compliance first, then the skills the company is short of and the courses closing that gap."
        meta={
        <>
            <span className="text-xs text-ink-muted">{trainingCourses.length} active courses</span>
            <span className="text-xs text-ink-muted">{Math.round(totalHours)} learning hours committed</span>
            <span className="text-xs text-ink-muted">Budget €18k of €25k used</span>
          </>
        }
        actions={
        <>
            <Button icon={BookOpenIcon}>Course catalogue</Button>
            <Button variant="primary" icon={PlusIcon}>
              Assign training
            </Button>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
        <Card as="section">
          <CardHeader
            title="Mandatory compliance"
            description="Everyone on payroll has to complete these. Anything outstanding is an audit finding." />
          

          <div className="mt-5 space-y-5">
            {mandatory.map((course) =>
            <div key={course.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-ink">{course.title}</p>
                  <p className="text-sm font-semibold tabular-nums text-ink">{course.completion}%</p>
                </div>
                <Progress
                className="mt-2"
                value={course.completion}
                label={`${course.title} completion`}
                tone={course.completion < 70 ? 'clay' : 'accent'} />
              
                <p className="mt-1.5 text-2xs text-ink-muted">
                  {course.enrolled} enrolled · {course.hours}h · {course.provider}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-line pt-4">
            <p className="text-2xs font-semibold uppercase tracking-wide text-ink-faint">
              Outstanding, least progress first
            </p>
            <ul className="mt-3 divide-y divide-line">
              {outstanding.map((assignment) => {
                const course = trainingCourses.find((item) => item.id === assignment.courseId);
                return (
                  <li key={`${assignment.employeeId}-${assignment.courseId}`} className="flex items-center gap-3 py-2.5">
                    <Link
                      to={`/employees/${assignment.employeeId}`}
                      className="w-40 shrink-0 truncate text-sm text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                      
                      {employeeName(assignment.employeeId)}
                    </Link>
                    <span className="min-w-0 flex-1 truncate text-xs text-ink-muted">{course?.title}</span>
                    <span className="w-10 shrink-0 text-right text-xs tabular-nums text-ink-soft">
                      {assignment.progress}%
                    </span>
                    <span className="w-24 shrink-0 text-right text-2xs text-ink-faint">
                      due {formatDate(assignment.dueDate)}
                    </span>
                  </li>);

              })}
            </ul>
          </div>
        </Card>

        <Card as="section">
          <CardHeader title="Learning hours" description="Completed hours per quarter, company-wide." />
          <BarChart
            className="mt-5"
            caption="Learning hours completed per quarter"
            data={learningHoursByQuarter.map((item) => ({ label: item.quarter, value: item.hours }))}
            tone="bg-slate/80"
            height={124} />
          
          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
            Q3 is down on Q2 because two leadership cohorts finished in June. The next cohort starts in October.
          </p>
        </Card>
      </div>

      <Card as="section">
        <CardHeader
          title="Skill coverage against target"
          description="Share of the relevant team assessed as competent. The hairline is the target." />
        
        <ul className="mt-5 grid gap-x-8 gap-y-4 lg:grid-cols-2">
          {skillCoverage.map((skill) => {
            const short = skill.coverage < skill.target;
            return (
              <li key={skill.skill}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm text-ink-soft">
                    {skill.skill}
                    <span className="ml-2 text-2xs text-ink-faint">{skill.department}</span>
                  </p>
                  <p className="text-xs tabular-nums text-ink-muted">
                    <span className={short ? 'font-medium text-clay-ink' : 'font-medium text-accent-ink'}>
                      {skill.coverage}%
                    </span>
                    <span className="text-ink-faint"> / {skill.target}% target</span>
                  </p>
                </div>
                <Progress
                  className="mt-2"
                  value={skill.coverage}
                  target={skill.target}
                  label={`${skill.skill} coverage`}
                  tone={short ? 'clay' : 'accent'} />
                
                <p className="mt-1.5 text-2xs text-ink-faint">
                  {skill.peopleWithSkill} people currently assessed as competent
                </p>
              </li>);

          })}
        </ul>
      </Card>

      <Card as="section" flush>
        <div className="p-5 pb-4">
          <CardHeader title="Elective courses" description="Open for anyone to request through their manager." />
        </div>
        <Table caption="Elective training courses">
          <thead>
            <tr>
              <Th>Course</Th>
              <Th>Category</Th>
              <Th>Provider</Th>
              <Th align="right">Hours</Th>
              <Th align="right">Enrolled</Th>
              <Th>Completion</Th>
            </tr>
          </thead>
          <tbody>
            {optional.map((course) =>
            <Tr key={course.id}>
                <Td className="font-medium text-ink">{course.title}</Td>
                <Td>
                  <Badge
                  tone={
                  course.category === 'Leadership' ?
                  'gold' :
                  course.category === 'Technical' ?
                  'slate' :
                  course.category === 'Wellbeing' ?
                  'accent' :
                  'neutral'
                  }>
                  
                    {course.category}
                  </Badge>
                </Td>
                <Td className="text-ink-muted">{course.provider}</Td>
                <Td align="right" className="tabular-nums">
                  {course.hours}
                </Td>
                <Td align="right" className="tabular-nums">
                  {course.enrolled}
                </Td>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <Progress
                    className="w-24"
                    value={course.completion}
                    label={`${course.title} completion`}
                    tone="ink" />
                  
                    <span className="text-xs tabular-nums text-ink-muted">{course.completion}%</span>
                  </div>
                </Td>
              </Tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>);

}