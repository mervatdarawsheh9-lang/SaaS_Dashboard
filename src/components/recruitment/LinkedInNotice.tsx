import React from 'react';
import { PlugZapIcon } from 'lucide-react';
import { integrationNotice } from '../../utils/linkedin';

/**
 * Shown wherever publishing happens. We never imply a live LinkedIn connection.
 */
export function LinkedInNotice({ className }: {className?: string;}) {
  return (
    <p
      className={`flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold-soft px-4 py-3 text-sm leading-relaxed text-gold-ink ${
      className ?? ''}`
      }>
      
      <PlugZapIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        <span className="font-semibold">Simulated integration.</span> {integrationNotice}
      </span>
    </p>);

}