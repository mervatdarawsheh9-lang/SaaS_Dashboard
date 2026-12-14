import React from 'react';
import { Link } from 'react-router-dom';
import { attendanceStateMeta, todayAttendance } from '../../data/attendance';
import { StackedBar, type Segment } from '../charts/StackedBar';
import type { AttendanceState } from '../../types/hr';

const order: AttendanceState[] = ['Present', 'Remote', 'Late', 'Leave', 'Absent', 'Holiday'];

export function TodayPresence() {
  const segments: Segment[] = order.map((state) => ({
    label: state,
    value: todayAttendance.filter((record) => record.state === state).length,
    tone: attendanceStateMeta[state].swatch
  }));

  const working = todayAttendance.filter((record) =>
  ['Present', 'Remote', 'Late'].includes(record.state)
  ).length;

  return (
    <section
      aria-labelledby="presence-heading"
      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-card">
      
      <h2 id="presence-heading" className="text-sm font-semibold tracking-tight text-ink">
        Presence today
      </h2>
      <p className="mt-1 text-xs text-ink-muted">Friday 28 August · 09:40 CEST</p>

      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display text-5xl leading-none tracking-tightest text-ink">{working}</span>
        <span className="text-lg text-ink-faint">/ {todayAttendance.length}</span>
      </p>
      <p className="mt-1 text-xs text-ink-muted">people working, three of them from home</p>

      <StackedBar className="mt-5" segments={segments} label="Presence today" />

      <div className="mt-auto space-y-2 pt-6">
        <div className="rounded-lg bg-subtle px-3 py-2.5">
          <p className="text-xs font-medium text-ink">Leah Mendes is unaccounted for</p>
          <p className="mt-0.5 text-2xs text-ink-muted">No clock-in and no leave request logged.</p>
        </div>
        <Link
          to="/attendance"
          className="inline-block text-xs font-medium text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors duration-150 ease-soft hover:decoration-accent">
          
          Open attendance
        </Link>
      </div>
    </section>);

}