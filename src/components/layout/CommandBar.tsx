import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRightIcon,
  BuildingIcon,
  FileWarningIcon,
  SearchIcon,
  ShieldAlertIcon,
  TimerIcon,
  UserPlusIcon,
  UsersIcon } from
'lucide-react';
import { Modal } from '../ui/Modal';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { useHrStore } from '../../contexts/HrStore';
import { fullName } from '../../data/employees';
import { branchLabel } from '../../data/branches';
import { cn } from '../../utils/cn';

interface CommandBarProps {
  open: boolean;
  onClose: () => void;
}

interface CommandOption {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{className?: string;}>;
  to: string;
  keywords: string;
}

const commands: CommandOption[] = [
{ id: 'cmd-add', label: 'Add employee', hint: 'Open the eight-step hiring wizard', icon: UserPlusIcon, to: '/employees/new', keywords: 'add new hire create employee wizard' },
{ id: 'cmd-eng', label: 'Open Engineering department', hint: 'Filter the directory to Engineering', icon: BuildingIcon, to: '/employees?department=Engineering', keywords: 'engineering department team open' },
{ id: 'cmd-design', label: 'Open Design department', hint: 'Filter the directory to Design', icon: BuildingIcon, to: '/employees?department=Design', keywords: 'design department team open' },
{ id: 'cmd-contracts', label: 'Show expiring contracts', hint: 'Attention centre, contract alerts only', icon: FileWarningIcon, to: '/attention?type=Contract+expiring', keywords: 'expiring contracts renewal ending' },
{ id: 'cmd-probation', label: 'Show employees on probation', hint: 'Probation tracker with checkpoints', icon: TimerIcon, to: '/probation', keywords: 'probation new joiners trial period' },
{ id: 'cmd-risk', label: 'Show high-risk employees', hint: 'Retention risk, highest first', icon: ShieldAlertIcon, to: '/employees?flag=high-risk', keywords: 'risk attrition leaving retention flight' },
{ id: 'cmd-locations', label: 'Show workforce by location', hint: 'Irbid, Dubai and Riyadh branches', icon: BuildingIcon, to: '/locations', keywords: 'location branch office city irbid dubai riyadh' },
{ id: 'cmd-directory', label: 'Browse all employees', hint: 'Full directory', icon: UsersIcon, to: '/employees', keywords: 'directory everyone list all people' }];


export function CommandBar({ open, onClose }: CommandBarProps) {
  const navigate = useNavigate();
  const { employees, byId } = useHrStore();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
    }
  }, [open]);

  const needle = query.trim().toLowerCase();

  const matchedCommands = useMemo(
    () =>
    needle.length === 0 ?
    commands.slice(0, 5) :
    commands.filter(
      (command) =>
      command.label.toLowerCase().includes(needle) || command.keywords.includes(needle)
    ),
    [needle]
  );

  const matchedPeople = useMemo(() => {
    if (needle.length < 2) return [];
    return employees.
    filter((person) => {
      const manager = person.managerId ? byId[person.managerId] : undefined;
      return [
      fullName(person),
      person.employeeCode,
      person.email,
      person.phone,
      person.department,
      person.jobTitle,
      person.location,
      branchLabel(person.branchId),
      manager ? fullName(manager) : '',
      person.skills.join(' ')].

      join(' ').
      toLowerCase().
      includes(needle);
    }).
    slice(0, 6);
  }, [employees, byId, needle]);

  const results = [
  ...matchedCommands.map((command) => ({ kind: 'command' as const, command })),
  ...matchedPeople.map((person) => ({ kind: 'person' as const, person }))];


  const go = (index: number) => {
    const result = results[index];
    if (!result) return;
    onClose();
    if (result.kind === 'command') navigate(result.command.to);else
    navigate(`/employees/${result.person.id}`);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((prev) => (prev + 1) % Math.max(1, results.length));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((prev) => (prev - 1 + results.length) % Math.max(1, results.length));
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      go(active);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Search and commands"
      description="Find anyone by name, ID, email, phone, department, role, manager, skill or branch — or run a command."
      size="md">
      
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
        <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          aria-label="Search or run a command"
          placeholder="Try “Ahmad”, “React”, “Dubai” or “expiring contracts”"
          className="h-10 w-full rounded-lg border border-line-strong bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25" />
        
      </div>

      <div className="mt-4 max-h-[22rem] space-y-4 overflow-y-auto">
        {matchedCommands.length > 0 ?
        <div>
            <p className="mb-1.5 text-2xs font-semibold uppercase tracking-wide text-ink-faint">Commands</p>
            <ul className="space-y-0.5">
              {matchedCommands.map((command, index) =>
            <li key={command.id}>
                  <button
                type="button"
                onMouseEnter={() => setActive(index)}
                onClick={() => go(index)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-150 ease-soft',
                  active === index ? 'bg-subtle' : 'hover:bg-subtle/70'
                )}>
                
                    <command.icon className="h-4 w-4 shrink-0 text-ink-faint" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-ink">{command.label}</span>
                      <span className="block truncate text-2xs text-ink-muted">{command.hint}</span>
                    </span>
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                  </button>
                </li>
            )}
            </ul>
          </div> :
        null}

        {matchedPeople.length > 0 ?
        <div>
            <p className="mb-1.5 text-2xs font-semibold uppercase tracking-wide text-ink-faint">People</p>
            <ul className="space-y-0.5">
              {matchedPeople.map((person, index) => {
              const resultIndex = matchedCommands.length + index;
              return (
                <li key={person.id}>
                    <button
                    type="button"
                    onMouseEnter={() => setActive(resultIndex)}
                    onClick={() => go(resultIndex)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-150 ease-soft',
                      active === resultIndex ? 'bg-subtle' : 'hover:bg-subtle/70'
                    )}>
                    
                      <Avatar name={fullName(person)} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm text-ink">{fullName(person)}</span>
                        <span className="block truncate text-2xs text-ink-muted">
                          {person.jobTitle} · {person.department} · {branchLabel(person.branchId)}
                        </span>
                      </span>
                      <Badge tone="neutral">{person.employeeCode}</Badge>
                    </button>
                  </li>);

            })}
            </ul>
          </div> :
        null}

        {results.length === 0 ?
        <p className="px-2 py-6 text-center text-xs text-ink-muted">
            Nothing matched “{query}”. Try a name, a skill like “React”, or a branch like “Riyadh”.
          </p> :
        null}
      </div>

      <p className="mt-4 border-t border-line pt-3 text-2xs text-ink-faint">
        ↑ ↓ to move · Enter to open · Esc to close
      </p>
    </Modal>);

}