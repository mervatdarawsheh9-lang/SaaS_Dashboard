import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BellIcon, MenuIcon, PlusIcon, SearchIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Drawer } from '../ui/Drawer';
import { Badge } from '../ui/Badge';
import { EmptyState } from '../ui/EmptyState';
import { useAlerts } from '../../hooks/useHrIntelligence';
import { alertTypeTone } from '../../utils/alerts';
import { formatDate } from '../../utils/format';

interface TopBarProps {
  onOpenNav: () => void;
  onOpenCommand: () => void;
}

export function TopBar({ onOpenNav, onOpenCommand }: TopBarProps) {
  const navigate = useNavigate();
  const alerts = useAlerts();
  const [panelOpen, setPanelOpen] = useState(false);

  const open = alerts.filter((alert) => alert.status !== 'Resolved');
  const high = open.filter((alert) => alert.priority === 'High');

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-canvas/90 px-4 backdrop-blur-sm md:px-8">
        <button
          type="button"
          onClick={onOpenNav}
          className="rounded-lg p-2 text-ink-soft transition-colors duration-150 ease-soft hover:bg-subtle lg:hidden">
          
          <MenuIcon className="h-5 w-5" />
          <span className="sr-only">Open navigation</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          className="group flex h-9 min-w-0 max-w-md flex-1 items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-left transition-colors duration-150 ease-soft hover:border-line-strong">
          
          <SearchIcon className="h-4 w-4 shrink-0 text-ink-faint" />
          <span className="min-w-0 flex-1 truncate text-sm text-ink-faint">
            Search people, skills, branches or run a command
          </span>
          <kbd className="hidden shrink-0 rounded border border-line bg-subtle px-1.5 py-0.5 text-2xs text-ink-muted sm:block">
            ⌘K
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            className="relative rounded-lg border border-line bg-surface p-2 text-ink-soft transition-colors duration-150 ease-soft hover:bg-subtle">
            
            <BellIcon className="h-4 w-4" />
            {high.length > 0 ?
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay px-1 text-2xs font-semibold text-white">
                {high.length}
              </span> :
            null}
            <span className="sr-only">{high.length} high priority alerts</span>
          </button>
          <Button variant="primary" icon={PlusIcon} onClick={() => navigate('/employees/new')}>
            <span className="hidden sm:inline">Add employee</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </header>

      <Drawer
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        title="Notifications"
        description={`${open.length} items need attention, ${high.length} of them high priority.`}
        footer={
        <Button
          variant="primary"
          onClick={() => {
            setPanelOpen(false);
            navigate('/attention');
          }}>
          
            Open attention centre
          </Button>
        }>
        
        {open.length === 0 ?
        <EmptyState
          icon={BellIcon}
          tone="positive"
          title="Nothing needs you right now"
          message="Every alert has been resolved. New items appear here as soon as they are detected." /> :


        <ul className="space-y-2">
            {open.slice(0, 12).map((alert) =>
          <li key={alert.id}>
                <Link
              to={alert.actionTo}
              onClick={() => setPanelOpen(false)}
              className="block rounded-xl border border-line bg-surface p-3 transition-colors duration-150 ease-soft hover:border-line-strong">
              
                  <div className="flex items-center gap-2">
                    <Badge tone={alertTypeTone[alert.type] ?? 'neutral'}>{alert.type}</Badge>
                    <span className="ml-auto text-2xs text-ink-faint">
                      {alert.dueDate ? formatDate(alert.dueDate) : alert.priority}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-snug text-ink">{alert.title}</p>
                  <p className="mt-1 text-2xs leading-relaxed text-ink-muted">{alert.detail}</p>
                </Link>
              </li>
          )}
          </ul>
        }
      </Drawer>
    </>);

}