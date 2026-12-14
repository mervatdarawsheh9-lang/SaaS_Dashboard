import React, { useState } from 'react';
import { DownloadIcon, PlayIcon, PlusIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Progress } from '../components/ui/Progress';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { BarChart } from '../components/charts/BarChart';
import { headcountTrend, hiringPipeline, reportLibrary, retentionByTenure } from '../data/insights';
import { payrollCostByDepartment } from '../data/payroll';
import { formatCompactCurrency } from '../utils/format';

const ranges = ['6 months', '12 months', 'Year to date'] as const;

export function ReportsPage() {
  const [range, setRange] = useState<(typeof ranges)[number]>('6 months');
  const maxCost = Math.max(...payrollCostByDepartment.map((item) => item.cost));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & analytics"
        description="The numbers leadership asks for each month, plus the saved reports People Ops and Finance run on a schedule."
        meta={
        <>
            <span className="text-xs text-ink-muted">Data through 27 August 2026</span>
            <span className="text-xs text-ink-muted">Refreshed nightly at 02:00 CEST</span>
          </>
        }
        actions={
        <>
            <SegmentedControl label="Reporting period" options={ranges} value={range} onChange={setRange} />
            <Button icon={DownloadIcon}>Export all</Button>
          </>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <Card as="section">
          <CardHeader
            title="Headcount movement"
            description={`Joiners against leavers over the last ${range.toLowerCase()}.`} />
          
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-2xs font-medium uppercase tracking-wide text-ink-faint">Joiners</p>
              <BarChart
                caption="Joiners per month"
                data={headcountTrend.map((item) => ({ label: item.month, value: item.joiners }))}
                tone="bg-accent"
                height={110} />
              
            </div>
            <div>
              <p className="mb-3 text-2xs font-medium uppercase tracking-wide text-ink-faint">Leavers</p>
              <BarChart
                caption="Leavers per month"
                data={headcountTrend.map((item) => ({ label: item.month, value: item.leavers }))}
                tone="bg-clay"
                height={110} />
              
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-4">
            <div>
              <dt className="text-2xs uppercase tracking-wide text-ink-faint">Net growth</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums text-ink">+3</dd>
            </div>
            <div>
              <dt className="text-2xs uppercase tracking-wide text-ink-faint">Attrition</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums text-ink">6.2%</dd>
            </div>
            <div>
              <dt className="text-2xs uppercase tracking-wide text-ink-faint">Avg. tenure</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums text-ink">4.3y</dd>
            </div>
          </dl>
        </Card>

        <Card as="section">
          <CardHeader title="Retention by tenure" description="Twelve-month retention within each band." />
          <ul className="mt-5 space-y-4">
            {retentionByTenure.map((band) =>
            <li key={band.band}>
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="text-ink-soft">
                    {band.band}
                    <span className="ml-2 text-ink-faint">{band.people} people</span>
                  </span>
                  <span className="tabular-nums font-medium text-ink">{band.retention}%</span>
                </div>
                <Progress
                className="mt-1.5"
                value={band.retention}
                label={`${band.band} retention`}
                tone={band.retention < 90 ? 'clay' : 'accent'} />
              
              </li>
            )}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
            The three-to-five year band is the weakest. Two of the three leavers this year came from it.
          </p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start">
        <Card as="section">
          <CardHeader title="Payroll cost split" description="August gross by department." />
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
                label={`${item.department} cost`}
                tone="ink" />
              
              </li>
            )}
          </ul>
        </Card>

        <Card as="section" flush>
          <div className="p-5 pb-4">
            <CardHeader title="Open roles" description="Live requisitions with time open and pipeline depth." />
          </div>
          <Table caption="Open roles and hiring pipeline">
            <thead>
              <tr>
                <Th>Role</Th>
                <Th>Department</Th>
                <Th>Stage</Th>
                <Th align="right">Candidates</Th>
                <Th align="right">Days open</Th>
              </tr>
            </thead>
            <tbody>
              {hiringPipeline.map((role) =>
              <Tr key={role.role}>
                  <Td className="font-medium text-ink">{role.role}</Td>
                  <Td className="text-ink-muted">{role.department}</Td>
                  <Td>
                    <Badge tone={role.stage === 'Offer out' ? 'accent' : 'slate'}>{role.stage}</Badge>
                  </Td>
                  <Td align="right" className="tabular-nums">
                    {role.candidates}
                  </Td>
                  <Td align="right" className="tabular-nums">
                    <span className={role.daysOpen > 45 ? 'font-medium text-clay-ink' : undefined}>
                      {role.daysOpen}
                    </span>
                  </Td>
                </Tr>
              )}
            </tbody>
          </Table>
        </Card>
      </div>

      <Card as="section" flush>
        <div className="p-5 pb-4">
          <CardHeader
            title="Saved reports"
            description="Scheduled exports that go to the leadership team and the auditor."
            action={
            <Button size="sm" icon={PlusIcon}>
                New report
              </Button>
            } />
          
        </div>
        <ul className="divide-y divide-line border-t border-line">
          {reportLibrary.map((report) =>
          <li key={report.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{report.name}</p>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-muted">{report.description}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-2xs uppercase tracking-wide text-ink-faint">{report.cadence}</p>
                <p className="mt-0.5 text-xs text-ink-muted">Last run {report.lastRun}</p>
              </div>
              <span className="hidden w-24 shrink-0 text-xs text-ink-muted sm:block">{report.owner}</span>
              <Button size="sm" icon={PlayIcon}>
                Run
              </Button>
            </li>
          )}
        </ul>
      </Card>
    </div>);

}