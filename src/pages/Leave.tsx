import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon, InboxIcon, PlaneTakeoffIcon, SettingsIcon, XIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Progress } from '../components/ui/Progress';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { coverageForecast, leaveLedger, leaveRequests, leaveStatusMeta, leaveTypeMeta } from '../data/leave';
import { employeeName, findEmployee, fullName } from '../data/employees';
import { formatDate, formatRange } from '../utils/format';
import type { LeaveStatus } from '../types/hr';

const filters = ['All', 'Pending', 'Approved', 'Declined'] as const;

export function LeavePage() {
  const [decisions, setDecisions] = useState<Record<string, LeaveStatus>>({});
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const requests = useMemo(
    () => leaveRequests.map((request) => ({ ...request, status: decisions[request.id] ?? request.status })),
    [decisions]
  );

  const pending = requests.filter((request) => request.status === 'Pending');
  const visible = requests.filter((request) => filter === 'All' || request.status === filter);
  const decided = Object.keys(decisions).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave management"
        description="Approve time off, keep an eye on coverage, and see how much allowance the company has left."
        meta={
        <>
            <span className="text-xs text-ink-muted">{pending.length} awaiting a decision</span>
            <span className="text-xs text-ink-muted">Accrual year ends 31 December</span>
            {decided > 0 ?
          <span className="text-xs font-medium text-accent-ink">
                {decided} decision{decided > 1 ? 's' : ''} recorded this session
              </span> :
          null}
          </>
        }
        actions={
        <>
            <Button icon={SettingsIcon}>Leave policy</Button>
            <Button variant="primary" icon={PlaneTakeoffIcon}>
              Book leave for someone
            </Button>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <section aria-label="Leave requests awaiting a decision" className="rounded-2xl border border-line bg-surface shadow-card">
          <div className="p-5 pb-4">
            <CardHeader
              title="Awaiting your decision"
              description="Oldest submissions first. Declining sends a note back to the employee." />
            
          </div>

          {pending.length === 0 ?
          <div className="flex flex-col items-center gap-2 border-t border-line px-6 py-14 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft">
                <InboxIcon className="h-5 w-5 text-accent-ink" />
              </span>
              <p className="text-sm font-medium text-ink">The queue is clear</p>
              <p className="max-w-xs text-xs text-ink-muted">
                Every request has a decision. New submissions will appear here.
              </p>
            </div> :

          <ul className="divide-y divide-line border-t border-line">
              {pending.map((request) => {
              const person = findEmployee(request.employeeId);
              if (!person) return null;
              const name = fullName(person);
              const overdrawn = request.days > person.leaveBalance && request.type === 'Annual';
              return (
                <li key={request.id} className="p-5">
                    <div className="flex flex-wrap items-start gap-3">
                      <Avatar name={name} size="md" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                          to={`/employees/${person.id}`}
                          className="text-sm font-semibold text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                          
                            {name}
                          </Link>
                          <Badge tone={leaveTypeMeta[request.type].tone}>{request.type}</Badge>
                          <span className="text-xs text-ink-muted">{request.days} days</span>
                        </div>
                        <p className="mt-1 text-sm text-ink-soft">{formatRange(request.from, request.to)}</p>
                        <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-ink-muted">{request.reason}</p>
                        <p className="mt-2 text-2xs text-ink-faint">
                          Submitted {formatDate(request.submittedAt)} · approver {employeeName(request.approverId)}
                        </p>
                        {overdrawn ?
                      <p className="mt-2 inline-block rounded-md bg-clay-soft px-2 py-1 text-2xs text-clay-ink">
                            Exceeds the remaining balance of {person.leaveBalance} days
                          </p> :
                      null}
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Button
                        icon={XIcon}
                        variant="danger"
                        size="sm"
                        onClick={() => setDecisions((prev) => ({ ...prev, [request.id]: 'Declined' }))}>
                        
                          Decline
                        </Button>
                        <Button
                        icon={CheckIcon}
                        variant="primary"
                        size="sm"
                        onClick={() => setDecisions((prev) => ({ ...prev, [request.id]: 'Approved' }))}>
                        
                          Approve
                        </Button>
                      </div>
                    </div>
                  </li>);

            })}
            </ul>
          }
        </section>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Allowance used" description="Average per employee across the accrual year." />
            <ul className="mt-4 space-y-4">
              {leaveLedger.map((entry) => {
                const used = entry.taken / entry.allowance * 100;
                return (
                  <li key={entry.type}>
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                      <span className="flex items-center gap-1.5 text-ink-soft">
                        <span className={`h-2 w-2 rounded-sm ${leaveTypeMeta[entry.type].swatch}`} aria-hidden="true" />
                        {entry.type}
                      </span>
                      <span className="tabular-nums text-ink-muted">
                        {entry.taken} taken · {entry.booked} booked · {entry.allowance} allowed
                      </span>
                    </div>
                    <Progress
                      className="mt-1.5"
                      value={used}
                      target={(entry.taken + entry.booked) / entry.allowance * 100}
                      label={`${entry.type} allowance used`}
                      tone={entry.type === 'Sick' ? 'clay' : 'accent'} />
                    
                  </li>);

              })}
            </ul>
            <p className="mt-4 text-2xs leading-relaxed text-ink-faint">
              The hairline marks taken plus already-booked days.
            </p>
          </Card>

          <Card>
            <CardHeader title="Coverage risk" description="People out per week against a team of 16." />
            <ul className="mt-4 space-y-2.5">
              {coverageForecast.map((week) => {
                const share = week.out / week.capacity * 100;
                const tight = share >= 25;
                return (
                  <li key={week.label} className="flex items-center gap-3">
                    <span className="w-28 shrink-0 text-xs text-ink-soft">{week.label}</span>
                    <Progress
                      className="flex-1"
                      value={share}
                      label={`${week.label} absence share`}
                      tone={tight ? 'clay' : 'slate'} />
                    
                    <span className="w-14 shrink-0 text-right text-xs tabular-nums text-ink-muted">
                      {week.out} out
                    </span>
                  </li>);

              })}
            </ul>
          </Card>
        </div>
      </div>

      <Card flush>
        <div className="flex flex-col gap-3 p-5 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <CardHeader title="All requests" description={`${visible.length} requests in this view`} />
          <SegmentedControl label="Filter requests" options={filters} value={filter} onChange={setFilter} />
        </div>
        <Table caption="All leave requests">
          <thead>
            <tr>
              <Th>Employee</Th>
              <Th>Type</Th>
              <Th>Dates</Th>
              <Th align="right">Days</Th>
              <Th>Approver</Th>
              <Th>Submitted</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {visible.map((request) =>
            <Tr key={request.id}>
                <Td className="font-medium text-ink">{employeeName(request.employeeId)}</Td>
                <Td>
                  <Badge tone={leaveTypeMeta[request.type].tone}>{request.type}</Badge>
                </Td>
                <Td className="whitespace-nowrap">{formatRange(request.from, request.to)}</Td>
                <Td align="right" className="tabular-nums">
                  {request.days}
                </Td>
                <Td className="text-ink-muted">{employeeName(request.approverId)}</Td>
                <Td className="whitespace-nowrap text-ink-muted">{formatDate(request.submittedAt)}</Td>
                <Td>
                  <Badge tone={leaveStatusMeta[request.status].tone} dot>
                    {request.status}
                  </Badge>
                </Td>
              </Tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>);

}