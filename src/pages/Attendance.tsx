import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClockIcon, DownloadIcon, PlusIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { StackedBar, type Segment } from '../components/charts/StackedBar';
import { BarChart } from '../components/charts/BarChart';
import { AttendanceStrip } from '../components/attendance/AttendanceStrip';
import {
  attendanceStateMeta,
  attendanceTimeline,
  timelineDates,
  todayAttendance,
  weeklyHours } from
'../data/attendance';
import { findEmployee, fullName } from '../data/employees';
import type { AttendanceState } from '../types/hr';

const filters = ['Everyone', 'In office', 'Remote', 'Exceptions'] as const;
const stateOrder: AttendanceState[] = ['Present', 'Remote', 'Late', 'Leave', 'Absent', 'Holiday'];

export function AttendancePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Everyone');

  const rows = todayAttendance.filter((record) => {
    if (filter === 'In office') return record.state === 'Present' || record.state === 'Late';
    if (filter === 'Remote') return record.state === 'Remote';
    if (filter === 'Exceptions') return record.state === 'Late' || record.state === 'Absent';
    return true;
  });

  const segments: Segment[] = stateOrder.map((state) => ({
    label: state,
    value: todayAttendance.filter((record) => record.state === state).length,
    tone: attendanceStateMeta[state].swatch
  }));

  const logged = todayAttendance.filter((record) => record.hours > 0);
  const avgHours = logged.reduce((sum, record) => sum + record.hours, 0) / logged.length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance management"
        description="Today's roster, unexplained absences and the fourteen-day pattern behind each person."
        meta={
        <>
            <span className="flex items-center gap-1.5 text-xs text-ink-muted">
              <ClockIcon className="h-3.5 w-3.5" />
              Friday 28 August · 09:40 CEST
            </span>
            <span className="text-xs text-ink-muted">Timesheets lock Monday 09:00</span>
          </>
        }
        actions={
        <>
            <Button icon={PlusIcon}>Log adjustment</Button>
            <Button variant="primary" icon={DownloadIcon}>
              Export timesheet
            </Button>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card as="section">
          <CardHeader title="Where everyone is today" description="Live from badge-ins and the remote work calendar." />
          <StackedBar className="mt-5" segments={segments} label="Attendance today" />
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-4">
            <div>
              <dt className="text-2xs uppercase tracking-wide text-ink-faint">Avg. hours logged</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums text-ink">{avgHours.toFixed(1)}h</dd>
            </div>
            <div>
              <dt className="text-2xs uppercase tracking-wide text-ink-faint">Late arrivals</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums text-ink">1</dd>
            </div>
            <div>
              <dt className="text-2xs uppercase tracking-wide text-ink-faint">Unexplained</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums text-clay-ink">1</dd>
            </div>
          </dl>
        </Card>

        <Card as="section">
          <CardHeader title="Average weekly hours" description="Company-wide, contracted at 38h." />
          <BarChart
            className="mt-5"
            caption="Average weekly hours logged over the last seven weeks"
            data={weeklyHours.map((item) => ({ label: item.week, value: item.hours }))}
            tone="bg-slate/80"
            formatValue={(value) => value.toFixed(1)}
            height={120} />
          
        </Card>
      </div>

      <Card flush>
        <div className="flex flex-col gap-3 p-5 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <CardHeader
            title="Today's roster"
            description={`${rows.length} of ${todayAttendance.length} people shown`} />
          
          <SegmentedControl label="Filter roster" options={filters} value={filter} onChange={setFilter} />
        </div>

        {rows.length === 0 ?
        <p className="border-t border-line px-5 py-12 text-center text-sm text-ink-muted">
            Nothing to review — no one matches this filter today.
          </p> :

        <Table caption="Attendance for 28 August 2026">
            <thead>
              <tr>
                <Th>Employee</Th>
                <Th>Status</Th>
                <Th align="right">Clock in</Th>
                <Th align="right">Clock out</Th>
                <Th align="right">Hours</Th>
                <Th>Last 14 days</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((record) => {
              const person = findEmployee(record.employeeId);
              if (!person) return null;
              const name = fullName(person);
              const timeline = attendanceTimeline.find((row) => row.employeeId === person.id)?.days ?? '';
              return (
                <Tr key={record.employeeId}>
                    <Td>
                      <span className="flex items-center gap-3">
                        <Avatar name={name} size="sm" />
                        <span className="min-w-0">
                          <Link
                          to={`/employees/${person.id}`}
                          className="block truncate font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                          
                            {name}
                          </Link>
                          <span className="block truncate text-2xs text-ink-faint">{person.department}</span>
                        </span>
                      </span>
                    </Td>
                    <Td>
                      <Badge tone={attendanceStateMeta[record.state].tone} dot>
                        {record.state}
                      </Badge>
                    </Td>
                    <Td align="right" className="tabular-nums">
                      {record.clockIn ?? '—'}
                    </Td>
                    <Td align="right" className="tabular-nums">
                      {record.clockOut ?? '—'}
                    </Td>
                    <Td align="right" className="tabular-nums font-medium text-ink">
                      {record.hours > 0 ? `${record.hours.toFixed(1)}h` : '—'}
                    </Td>
                    <Td>
                      <AttendanceStrip days={timeline} personName={name} />
                    </Td>
                  </Tr>);

            })}
            </tbody>
          </Table>
        }

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line px-5 py-3">
          <span className="text-2xs font-medium uppercase tracking-wide text-ink-faint">Legend</span>
          {stateOrder.map((state) =>
          <span key={state} className="flex items-center gap-1.5 text-2xs text-ink-muted">
              <span className={`h-2.5 w-2.5 rounded-sm ${attendanceStateMeta[state].swatch}`} aria-hidden="true" />
              {state}
            </span>
          )}
          <span className="ml-auto text-2xs text-ink-faint">
            {timelineDates[0]} – {timelineDates[timelineDates.length - 1]}
          </span>
        </div>
      </Card>
    </div>);

}