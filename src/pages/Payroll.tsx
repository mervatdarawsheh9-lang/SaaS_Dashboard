import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon, DownloadIcon, SendIcon, TriangleAlertIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { RunStages } from '../components/payroll/RunStages';
import {
  augustPayslips,
  payrollCostByDepartment,
  payrollExceptions,
  payrollRuns,
  payrollStatusMeta } from
'../data/payroll';
import { employeeName, findEmployee } from '../data/employees';
import { formatCompactCurrency, formatCurrency, formatDate } from '../utils/format';

export function PayrollPage() {
  const [resolved, setResolved] = useState<string[]>([]);
  const current = payrollRuns[0];
  const history = payrollRuns.slice(1);
  const open = payrollExceptions.filter((exception) => !resolved.includes(exception.employeeId));
  const maxCost = Math.max(...payrollCostByDepartment.map((item) => item.cost));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll management"
        description="One run is open. Finance has to clear the flagged rows before the SEPA batch can be released."
        meta={
        <>
            <Badge tone={payrollStatusMeta[current.status].tone} dot>
              {current.status}
            </Badge>
            <span className="text-xs text-ink-muted">
              {current.period} · pay date {formatDate(current.payDate)}
            </span>
            <span className="text-xs text-ink-muted">{current.headcount} people</span>
          </>
        }
        actions={
        <>
            <Button icon={DownloadIcon}>Download register</Button>
            <Button variant="primary" icon={SendIcon} disabled={open.length > 0}>
              {open.length > 0 ? `Clear ${open.length} exceptions first` : 'Release to bank'}
            </Button>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-start">
        <Card as="section">
          <CardHeader title={`${current.period} run`} description="Gross to net, before any exception adjustments." />
          <p className="mt-5 font-display text-5xl leading-none tracking-tightest text-ink">
            {formatCompactCurrency(current.net)}
          </p>
          <p className="mt-1.5 text-xs text-ink-muted">net to be paid on {formatDate(current.payDate)}</p>

          <dl className="mt-6 space-y-3 border-t border-line pt-4 text-sm">
            <div className="flex items-baseline justify-between">
              <dt className="text-ink-muted">Gross pay</dt>
              <dd className="font-medium tabular-nums text-ink">{formatCurrency(current.gross)}</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-ink-muted">Tax & contributions</dt>
              <dd className="font-medium tabular-nums text-clay-ink">−{formatCurrency(current.deductions)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <dt className="font-medium text-ink">Net pay</dt>
              <dd className="font-semibold tabular-nums text-ink">{formatCurrency(current.net)}</dd>
            </div>
          </dl>
          <p className="mt-4 text-2xs leading-relaxed text-ink-faint">
            Up 5.1% on July, driven by two new starters and one commission payment above plan.
          </p>
        </Card>

        <Card as="section">
          <CardHeader
            title="Sign-off stages"
            description="A run can only be released once all four stages are complete." />
          
          <div className="mt-5">
            <RunStages />
          </div>
        </Card>
      </div>

      <Card as="section" flush>
        <div className="p-5 pb-4">
          <CardHeader
            title="Needs attention"
            description={
            open.length > 0 ?
            `${open.length} row${open.length > 1 ? 's' : ''} blocking release` :
            'All exceptions cleared — the run is ready to release'
            } />
          
        </div>
        {open.length === 0 ?
        <div className="flex items-center gap-3 border-t border-line bg-accent-soft/40 px-5 py-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft">
              <CheckIcon className="h-4 w-4 text-accent-ink" />
            </span>
            <p className="text-sm text-accent-ink">
              Every flagged row has been cleared. Release the batch at least two working days before the pay date.
            </p>
          </div> :

        <ul className="divide-y divide-line border-t border-line">
            {open.map((exception) =>
          <li key={exception.employeeId} className="flex flex-wrap items-start gap-3 px-5 py-4">
                <TriangleAlertIcon
              className={
              exception.severity === 'high' ?
              'mt-0.5 h-4 w-4 shrink-0 text-rose-ink' :
              'mt-0.5 h-4 w-4 shrink-0 text-clay-ink'
              } />
            
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">
                    {exception.label}
                    <span className="ml-2 font-normal text-ink-muted">
                      · {employeeName(exception.employeeId)}
                    </span>
                  </p>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-muted">{exception.detail}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                to={`/employees/${exception.employeeId}`}
                className="text-xs font-medium text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors duration-150 ease-soft hover:text-ink">
                
                    Open profile
                  </Link>
                  <Button
                size="sm"
                icon={CheckIcon}
                onClick={() => setResolved((prev) => [...prev, exception.employeeId])}>
                
                    Mark cleared
                  </Button>
                </div>
              </li>
          )}
          </ul>
        }
      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start">
        <Card as="section">
          <CardHeader title="Cost by department" description="Gross pay for the August run." />
          <ul className="mt-5 space-y-3">
            {payrollCostByDepartment.map((item) =>
            <li key={item.department}>
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="truncate text-ink-soft">{item.department}</span>
                  <span className="shrink-0 tabular-nums text-ink-muted">{formatCompactCurrency(item.cost)}</span>
                </div>
                <Progress
                className="mt-1.5"
                value={item.cost / maxCost * 100}
                label={`${item.department} payroll cost`}
                tone="ink" />
              
              </li>
            )}
          </ul>
        </Card>

        <Card as="section" flush>
          <div className="p-5 pb-4">
            <CardHeader title="August payslips" description="Provisional figures, subject to the open exceptions." />
          </div>
          <Table caption="August 2026 payslips">
            <thead>
              <tr>
                <Th>Employee</Th>
                <Th align="right">Base</Th>
                <Th align="right">Bonus</Th>
                <Th align="right">Overtime</Th>
                <Th align="right">Tax</Th>
                <Th align="right">Net</Th>
              </tr>
            </thead>
            <tbody>
              {augustPayslips.map((slip) => {
                const person = findEmployee(slip.employeeId);
                const flagged = payrollExceptions.some((item) => item.employeeId === slip.employeeId);
                return (
                  <Tr key={slip.employeeId}>
                    <Td>
                      <span className="flex items-center gap-2">
                        <Link
                          to={`/employees/${slip.employeeId}`}
                          className="font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                          
                          {person ? `${person.firstName} ${person.lastName}` : slip.employeeId}
                        </Link>
                        {flagged && !resolved.includes(slip.employeeId) ?
                        <Badge tone="clay">Flagged</Badge> :
                        null}
                      </span>
                    </Td>
                    <Td align="right" className="tabular-nums">
                      {formatCurrency(slip.base)}
                    </Td>
                    <Td align="right" className="tabular-nums">
                      {slip.bonus > 0 ? formatCurrency(slip.bonus) : '—'}
                    </Td>
                    <Td align="right" className="tabular-nums">
                      {slip.overtime > 0 ? formatCurrency(slip.overtime) : '—'}
                    </Td>
                    <Td align="right" className="tabular-nums text-clay-ink">
                      −{formatCurrency(slip.tax)}
                    </Td>
                    <Td align="right" className="tabular-nums font-semibold text-ink">
                      {formatCurrency(slip.net)}
                    </Td>
                  </Tr>);

              })}
            </tbody>
          </Table>
        </Card>
      </div>

      <Card as="section" flush>
        <div className="p-5 pb-4">
          <CardHeader title="Past runs" description="Closed periods, archived with their register." />
        </div>
        <Table caption="Past payroll runs">
          <thead>
            <tr>
              <Th>Period</Th>
              <Th>Pay date</Th>
              <Th align="right">Headcount</Th>
              <Th align="right">Gross</Th>
              <Th align="right">Deductions</Th>
              <Th align="right">Net</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {history.map((run) =>
            <Tr key={run.id}>
                <Td className="font-medium text-ink">{run.period}</Td>
                <Td className="whitespace-nowrap text-ink-muted">{formatDate(run.payDate)}</Td>
                <Td align="right" className="tabular-nums">
                  {run.headcount}
                </Td>
                <Td align="right" className="tabular-nums">
                  {formatCurrency(run.gross)}
                </Td>
                <Td align="right" className="tabular-nums text-clay-ink">
                  −{formatCurrency(run.deductions)}
                </Td>
                <Td align="right" className="tabular-nums font-medium text-ink">
                  {formatCurrency(run.net)}
                </Td>
                <Td>
                  <Badge tone={payrollStatusMeta[run.status].tone} dot>
                    {run.status}
                  </Badge>
                </Td>
              </Tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>);

}