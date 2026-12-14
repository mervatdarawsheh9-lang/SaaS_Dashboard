import React from 'react';
import { departmentBreakdown, headcountTrend } from '../../data/insights';
import { Card, CardHeader } from '../ui/Card';
import { BarChart } from '../charts/BarChart';
import { Progress } from '../ui/Progress';

export function DepartmentMix() {
  const total = departmentBreakdown.reduce((sum, item) => sum + item.people, 0);
  const openRoles = departmentBreakdown.reduce((sum, item) => sum + item.openRoles, 0);

  return (
    <Card as="section" className="h-full">
      <CardHeader
        title="Headcount shape"
        description={`${total} people across ${departmentBreakdown.length} departments · ${openRoles} roles open`} />
      

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <p className="mb-3 text-2xs font-medium uppercase tracking-wide text-ink-faint">Six-month trend</p>
          <BarChart
            caption="Headcount by month for the last six months"
            data={headcountTrend.map((item) => ({ label: item.month, value: item.headcount }))}
            tone="bg-accent/85"
            height={116} />
          
        </div>

        <div>
          <p className="mb-3 text-2xs font-medium uppercase tracking-wide text-ink-faint">By department</p>
          <ul className="space-y-2.5">
            {departmentBreakdown.map((item) =>
            <li key={item.department}>
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="truncate text-ink-soft">{item.department}</span>
                  <span className="shrink-0 tabular-nums text-ink-muted">
                    {item.people}
                    {item.openRoles > 0 ?
                  <span className="text-clay-ink"> +{item.openRoles} open</span> :
                  null}
                  </span>
                </div>
                <Progress
                className="mt-1.5"
                value={item.people / total * 100}
                label={`${item.department} share of headcount`}
                tone="ink" />
              
              </li>
            )}
          </ul>
        </div>
      </div>
    </Card>);

}