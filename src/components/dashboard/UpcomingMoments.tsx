import React from 'react';
import { upcomingMoments } from '../../data/insights';
import { Card, CardHeader } from '../ui/Card';
import { Badge, type BadgeTone } from '../ui/Badge';

const kindTone: Record<string, BadgeTone> = {
  Review: 'gold',
  Milestone: 'accent',
  Return: 'slate',
  Leaver: 'rose'
};

export function UpcomingMoments() {
  return (
    <Card as="section" className="h-full">
      <CardHeader title="Next four weeks" description="Dates worth preparing for." />
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {upcomingMoments.map((moment) =>
        <li key={moment.id} className="flex items-center gap-3 py-3">
            <span className="w-14 shrink-0 text-xs font-medium tabular-nums text-ink-soft">{moment.date}</span>
            <span className="min-w-0 flex-1 truncate text-sm text-ink-soft">{moment.label}</span>
            <Badge tone={kindTone[moment.kind] ?? 'neutral'}>{moment.kind}</Badge>
          </li>
        )}
      </ul>
    </Card>);

}