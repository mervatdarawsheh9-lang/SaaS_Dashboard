import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface DropdownItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{className?: string;}>;
  onSelect: () => void;
  destructive?: boolean;
  /** Starts a new visual group above this item. */
  separated?: boolean;
}

interface DropdownProps {
  label: string;
  items: DropdownItem[];
  align?: 'left' | 'right';
  trigger?: 'button' | 'icon';
  icon?: React.ComponentType<{className?: string;}>;
  className?: string;
}

export function Dropdown({ label, items, align = 'right', trigger = 'button', icon: Icon, className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface font-medium text-ink-soft',
          'transition-colors duration-150 ease-soft hover:bg-subtle',
          trigger === 'icon' ? 'h-9 w-9 justify-center' : 'h-9 px-3 text-sm'
        )}>
        
        {Icon ? <Icon className="h-4 w-4" /> : null}
        {trigger === 'button' ? label : <span className="sr-only">{label}</span>}
        {trigger === 'button' ? <ChevronDownIcon className="h-3.5 w-3.5 text-ink-faint" /> : null}
      </button>

      <AnimatePresence>
        {open ?
        <motion.div
          role="menu"
          initial={{ opacity: 0, scale: 0.97, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -2 }}
          transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
          className={cn(
            'absolute z-40 mt-1.5 w-60 origin-top rounded-xl border border-line bg-surface p-1.5 shadow-pop',
            align === 'right' ? 'right-0' : 'left-0'
          )}>
          
            {items.map((item) =>
          <React.Fragment key={item.id}>
                {item.separated ? <div className="my-1.5 h-px bg-line" /> : null}
                <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                item.onSelect();
              }}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors duration-150 ease-soft',
                item.destructive ?
                'text-rose-ink hover:bg-rose-soft' :
                'text-ink-soft hover:bg-subtle hover:text-ink'
              )}>
              
                  {item.icon ? <item.icon className="h-4 w-4 shrink-0 opacity-70" /> : null}
                  <span className="truncate">{item.label}</span>
                </button>
              </React.Fragment>
          )}
          </motion.div> :
        null}
      </AnimatePresence>
    </div>);

}