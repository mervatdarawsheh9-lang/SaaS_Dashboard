import React from 'react';
import { CalendarIcon, DownloadIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { TaskQueue } from '../components/dashboard/TaskQueue';
import { TodayPresence } from '../components/dashboard/TodayPresence';
import { KeyFigures } from '../components/dashboard/KeyFigures';
import { DepartmentMix } from '../components/dashboard/DepartmentMix';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { UpcomingMoments } from '../components/dashboard/UpcomingMoments';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Good morning, Hannah"
        description="Payroll needs Finance sign-off this week and four leave requests are waiting on an approver."
        meta={
        <>
            <span className="flex items-center gap-1.5 text-xs text-ink-muted">
              <CalendarIcon className="h-3.5 w-3.5" />
              Friday, 28 August 2026
            </span>
            <span className="text-xs text-ink-muted">Pay period closes in 3 days</span>
          </>
        }
        actions={<Button icon={DownloadIcon}>Export snapshot</Button>} />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <TaskQueue />
        <TodayPresence />
      </div>

      <KeyFigures />

      <DepartmentMix />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <ActivityFeed />
        <UpcomingMoments />
      </div>
    </div>);

}