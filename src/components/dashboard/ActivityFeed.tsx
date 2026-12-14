import React from 'react';
import { FileTextIcon, GraduationCapIcon, PlaneTakeoffIcon, TargetIcon, WalletIcon } from 'lucide-react';
import { activityFeed } from '../../data/insights';
import { employeeName } from '../../data/employees';
import { Card, CardHeader } from '../ui/Card';
import { Avatar } from '../ui/Avatar';

const kindIcon = {
  payroll: WalletIcon,
  leave: PlaneTakeoffIcon,
  training: GraduationCapIcon,
  document: FileTextIcon,
  review: TargetIcon
} as const;

export function ActivityFeed() {
  return (
    <Card as="section" className="h-full">
      <CardHeader title="Recent activity" description="Changes across the workspace in the last few days." />
      <ol className="mt-4 space-y-4">
        {activityFeed.map((entry) => {
          const Icon = kindIcon[entry.kind];
          const name = employeeName(entry.actorId);
          return (
            <li key={entry.id} className="flex gap-3">
              <span className="relative">
                <Avatar name={name} size="sm" />
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-surface ring-1 ring-line">
                  <Icon className="h-2.5 w-2.5 text-ink-muted" />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm leading-snug text-ink-soft">
                  <span className="font-medium text-ink">{name}</span> {entry.action}
                </span>
                <span className="mt-0.5 block text-2xs text-ink-faint">{entry.at}</span>
              </span>
            </li>);

        })}
      </ol>
    </Card>);

}