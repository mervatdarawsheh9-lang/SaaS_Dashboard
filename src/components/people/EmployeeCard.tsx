import React from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, MapPinIcon } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { StatusBadge } from './StatusBadge';
import { fullName } from '../../data/employees';
import { formatPercent } from '../../utils/format';
import type { Employee } from '../../types/hr';

export function EmployeeCard({ person }: {person: Employee;}) {
  return (
    <Link
      to={`/employees/${person.id}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-colors duration-150 ease-soft hover:border-line-strong">
      
      <div className="flex items-start justify-between gap-3">
        <Avatar name={fullName(person)} size="md" />
        <StatusBadge status={person.status} />
      </div>

      <h3 className="mt-3 truncate text-sm font-semibold tracking-tight text-ink group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
        {fullName(person)}
      </h3>
      <p className="mt-0.5 truncate text-xs text-ink-muted">{person.jobTitle}</p>

      <dl className="mt-4 space-y-1.5 text-2xs text-ink-muted">
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Location</dt>
          <MapPinIcon className="h-3 w-3 shrink-0 text-ink-faint" />
          <dd className="truncate">
            {person.department} · {person.location}
          </dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Email</dt>
          <MailIcon className="h-3 w-3 shrink-0 text-ink-faint" />
          <dd className="truncate">{person.email}</dd>
        </div>
      </dl>

      <div className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
        <div>
          <p className="text-sm font-semibold tabular-nums text-ink">{person.tenureYears.toFixed(1)}y</p>
          <p className="text-2xs text-ink-faint">Tenure</p>
        </div>
        <div>
          <p className="text-sm font-semibold tabular-nums text-ink">{formatPercent(person.attendanceRate)}</p>
          <p className="text-2xs text-ink-faint">Attendance</p>
        </div>
        <div>
          <p className="text-sm font-semibold tabular-nums text-ink">{person.performanceScore.toFixed(1)}</p>
          <p className="text-2xs text-ink-faint">Rating</p>
        </div>
      </div>
    </Link>);

}