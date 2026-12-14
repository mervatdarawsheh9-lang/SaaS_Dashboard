import React from 'react';
import { NavLink } from 'react-router-dom';
import { HexagonIcon, LifeBuoyIcon, XIcon } from 'lucide-react';
import { navGroups } from '../../data/navigation';
import { Avatar } from '../ui/Avatar';
import { cn } from '../../utils/cn';
import { useAlerts } from '../../hooks/useHrIntelligence';
import { useHrStore, currentUserId } from '../../contexts/HrStore';
import { fullName } from '../../data/employees';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const alerts = useAlerts();
  const { byId } = useHrStore();
  const signedIn = byId[currentUserId];
  const highPriority = alerts.filter((alert) => alert.priority === 'High' && alert.status !== 'Resolved').length;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-30 bg-ink/25 transition-opacity duration-200 ease-soft lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        )} />
      
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col border-r border-line bg-canvas',
          'transition-transform duration-200 ease-soft lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}>
        
        <div className="flex items-center justify-between px-5 pb-5 pt-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-canvas">
              <HexagonIcon className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-ink">Northwind</span>
              <span className="block text-2xs text-ink-muted">People workspace</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-ink-muted transition-colors duration-150 ease-soft hover:bg-subtle hover:text-ink lg:hidden">
            
            <XIcon className="h-4 w-4" />
            <span className="sr-only">Close navigation</span>
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 pb-4">
          {navGroups.map((group) =>
          <div key={group.label} className="mb-5 last:mb-0">
              <p className="mb-1.5 px-3 text-2xs font-semibold uppercase tracking-wide text-ink-faint">
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((rawItem) => {
                const item =
                rawItem.to === '/attention' ?
                { ...rawItem, badge: highPriority > 0 ? highPriority : undefined } :
                rawItem;
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ease-soft',
                        isActive ?
                        'bg-surface font-medium text-ink shadow-card' :
                        'text-ink-soft hover:bg-subtle hover:text-ink'
                      )
                      }>
                      
                      {({ isActive }) =>
                      <>
                          <item.icon
                          className={cn('h-4 w-4 shrink-0', isActive ? 'text-accent' : 'text-ink-faint')} />
                        
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge ?
                        <span className="rounded-md bg-clay-soft px-1.5 py-0.5 text-2xs font-semibold text-clay-ink">
                              {item.badge}
                            </span> :
                        null}
                        </>
                      }
                    </NavLink>
                  </li>);

              })}
              </ul>
            </div>
          )}
        </nav>

        <div className="border-t border-line p-3">
          <a
            href="#help"
            className="mb-2 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors duration-150 ease-soft hover:bg-subtle hover:text-ink">
            
            <LifeBuoyIcon className="h-4 w-4 text-ink-faint" />
            Help & policies
          </a>
          <div className="flex items-center gap-2.5 rounded-lg bg-subtle px-3 py-2.5">
            <Avatar name={signedIn ? fullName(signedIn) : 'Hannah Weiss'} size="sm" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-xs font-medium text-ink">
                {signedIn ? fullName(signedIn) : 'Hannah Weiss'}
              </span>
              <span className="block truncate text-2xs text-ink-muted">
                {signedIn ? signedIn.jobTitle : 'People Operations Lead'}
              </span>
            </span>
          </div>
        </div>
      </div>
    </>);

}