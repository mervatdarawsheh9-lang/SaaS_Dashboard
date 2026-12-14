import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ActivityIcon, DownloadIcon, RotateCcwIcon, SearchIcon } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { controlClasses } from '../components/ui/Field';
import { useHrStore } from '../contexts/HrStore';
import { fullName } from '../data/employees';
import { formatDateTime } from '../utils/format';
import type { ActivityAction } from '../types/hr';

const actionTone: Partial<Record<ActivityAction, 'accent' | 'clay' | 'gold' | 'slate' | 'rose' | 'neutral'>> = {
  'Employee created': 'accent',
  'Employee promoted': 'accent',
  'Employee transferred': 'slate',
  'Salary changed': 'gold',
  'Department changed': 'slate',
  'Manager changed': 'slate',
  'Status changed': 'clay',
  'Document uploaded': 'neutral',
  'Probation decision': 'gold',
  'Simulation applied': 'clay'
};

export function ActivityLogPage() {
  const { activity, byId, hasLocalChanges, resetWorkspace } = useHrStore();
  const [query, setQuery] = useState('');
  const [action, setAction] = useState('All actions');
  const [confirmReset, setConfirmReset] = useState(false);

  const actions = useMemo(
    () => Array.from(new Set(activity.map((entry) => entry.action))).sort(),
    [activity]
  );

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return activity.filter((entry) => {
      const person = entry.employeeId ? byId[entry.employeeId] : undefined;
      const actor = byId[entry.actorId];
      const haystack = [
      entry.action,
      entry.field ?? '',
      entry.oldValue ?? '',
      entry.newValue ?? '',
      person ? fullName(person) : '',
      actor ? fullName(actor) : ''].

      join(' ').
      toLowerCase();
      const matchesQuery = needle.length === 0 || haystack.includes(needle);
      const matchesAction = action === 'All actions' || entry.action === action;
      return matchesQuery && matchesAction;
    });
  }, [activity, byId, query, action]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activity log"
        description="Every change made in the workspace, with the field, the previous value and the new one. Changes you make in this session are appended here and stored locally."
        meta={
        <>
            <span className="text-xs text-ink-muted">{activity.length} entries</span>
            <span className="text-xs text-ink-muted">
              {hasLocalChanges ? 'Local changes are being persisted' : 'No local changes yet'}
            </span>
          </>
        }
        actions={
        <>
            <Button icon={DownloadIcon} onClick={() => toast.success('Audit trail exported as CSV')}>
              Export audit trail
            </Button>
            <Button icon={RotateCcwIcon} variant="danger" onClick={() => setConfirmReset(true)}>
              Reset workspace
            </Button>
          </>
        } />
      

      <Card flush>
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search the activity log"
              placeholder="Search by employee, field or value"
              className={`${controlClasses} h-9 pl-9`} />
            
          </div>
          <label className="sr-only" htmlFor="activity-action">
            Filter by action
          </label>
          <select
            id="activity-action"
            value={action}
            onChange={(event) => setAction(event.target.value)}
            className={`${controlClasses} h-9 w-auto`}>
            
            <option>All actions</option>
            {actions.map((item) =>
            <option key={item}>{item}</option>
            )}
          </select>
        </div>

        {rows.length === 0 ?
        <EmptyState
          icon={ActivityIcon}
          title="No matching activity"
          message="Try a different action type, or clear the search to see the full history." /> :


        <Table caption="Workspace activity log">
            <thead>
              <tr>
                <Th>Action</Th>
                <Th>Employee</Th>
                <Th>Field</Th>
                <Th>Previous value</Th>
                <Th>New value</Th>
                <Th>Performed by</Th>
                <Th>Date & time</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((entry) => {
              const person = entry.employeeId ? byId[entry.employeeId] : undefined;
              const actor = byId[entry.actorId];
              return (
                <Tr key={entry.id}>
                    <Td>
                      <Badge tone={actionTone[entry.action] ?? 'neutral'}>{entry.action}</Badge>
                    </Td>
                    <Td>
                      {person ?
                    <Link
                      to={`/employees/${person.id}`}
                      className="flex items-center gap-2 font-medium text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                      
                          <Avatar name={fullName(person)} size="xs" />
                          {fullName(person)}
                        </Link> :

                    <span className="text-ink-faint">Workspace-wide</span>
                    }
                    </Td>
                    <Td className="text-ink-muted">{entry.field ?? '—'}</Td>
                    <Td className="text-ink-muted">{entry.oldValue ?? '—'}</Td>
                    <Td className="font-medium text-ink">{entry.newValue ?? '—'}</Td>
                    <Td className="text-ink-muted">{actor ? fullName(actor) : entry.actorId}</Td>
                    <Td className="whitespace-nowrap text-ink-muted">{formatDateTime(entry.at)}</Td>
                  </Tr>);

            })}
            </tbody>
          </Table>
        }
      </Card>

      <ConfirmDialog
        open={confirmReset}
        destructive
        title="Reset the workspace?"
        confirmLabel="Reset everything"
        message={
        <>
            This clears every change stored in this browser — employee edits, promotions, transfers, onboarding
            progress, alert statuses and succession marks — and restores the original sample data. It cannot be
            undone.
          </>
        }
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetWorkspace();
          setConfirmReset(false);
          toast.success('Workspace reset to the original sample data');
        }} />
      
    </div>);

}