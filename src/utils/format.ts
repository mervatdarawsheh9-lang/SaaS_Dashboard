/** The demo workspace is pinned to a fixed "today" so every derived date is stable. */
export const TODAY = '2026-08-28';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric'
});

const shortDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short'
});

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatCompactCurrency(value: number): string {
  if (Math.abs(value) >= 1000) {
    return `$${(value / 1000).toFixed(1)}k`;
  }
  return currencyFormatter.format(value);
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(`${iso}T00:00:00`));
}

export function formatShortDate(iso: string): string {
  return shortDateFormatter.format(new Date(`${iso}T00:00:00`));
}

export function formatDateTime(isoStamp: string): string {
  return dateTimeFormatter.format(new Date(isoStamp));
}

export function formatRange(from: string, to: string): string {
  if (from === to) return formatDate(from);
  return `${formatShortDate(from)} – ${formatDate(to)}`;
}

export function formatPercent(value: number, digits = 0): string {
  return `${value.toFixed(digits)}%`;
}

const DAY_MS = 86_400_000;

/** Whole days from the pinned today to the given date. Negative means in the past. */
export function daysUntil(iso: string, from: string = TODAY): number {
  const target = new Date(`${iso.slice(0, 10)}T00:00:00`).getTime();
  const base = new Date(`${from}T00:00:00`).getTime();
  return Math.round((target - base) / DAY_MS);
}

export function daysSince(iso: string, from: string = TODAY): number {
  return -daysUntil(iso, from);
}

/** Turns a birth-or-anniversary date into the number of days until its next occurrence. */
export function daysUntilAnniversary(iso: string, from: string = TODAY): number {
  const base = new Date(`${from}T00:00:00`);
  const source = new Date(`${iso.slice(0, 10)}T00:00:00`);
  const next = new Date(base.getFullYear(), source.getMonth(), source.getDate());
  if (next.getTime() < base.getTime()) {
    next.setFullYear(base.getFullYear() + 1);
  }
  return Math.round((next.getTime() - base.getTime()) / DAY_MS);
}

export function relativeDays(days: number): string {
  if (days === 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days === -1) return 'yesterday';
  if (days > 0) return `in ${days} days`;
  return `${Math.abs(days)} days ago`;
}