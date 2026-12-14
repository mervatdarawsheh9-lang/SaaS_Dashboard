import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DownloadIcon,
  FileTextIcon,
  FolderIcon,
  SearchIcon,
  UploadIcon } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { controlClasses } from '../components/ui/Field';
import { documentCategories, documentStatusMeta, hrDocuments } from '../data/documents';
import { employeeName } from '../data/employees';
import { formatDate } from '../utils/format';
import { cn } from '../utils/cn';

const statusFilters = ['All statuses', 'Awaiting signature', 'Expiring', 'Expired', 'Signed'] as const;

export function DocumentsPage() {
  const [category, setCategory] = useState<string>('All');
  const [status, setStatus] = useState<(typeof statusFilters)[number]>('All statuses');
  const [query, setQuery] = useState('');

  const documents = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return hrDocuments.filter((doc) => {
      const matchesCategory = category === 'All' || doc.category === category;
      const matchesStatus = status === 'All statuses' || doc.status === status;
      const matchesQuery = needle.length === 0 || doc.name.toLowerCase().includes(needle);
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [category, status, query]);

  const awaiting = hrDocuments.filter((doc) => doc.status === 'Awaiting signature').length;
  const expiring = hrDocuments.filter((doc) => doc.status === 'Expiring').length;
  const expired = hrDocuments.filter((doc) => doc.status === 'Expired').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Documents centre"
        description="Every contract, policy and identity check the company has to be able to produce on request."
        meta={
        <>
            <span className="text-xs text-ink-muted">{hrDocuments.length} files</span>
            <span className="text-xs text-ink-muted">Retention policy: 7 years after leaving</span>
          </>
        }
        actions={
        <>
            <Button icon={DownloadIcon}>Bulk export</Button>
            <Button variant="primary" icon={UploadIcon}>
              Upload document
            </Button>
          </>
        } />
      

      <section
        aria-label="Documents needing action"
        className="grid gap-3 rounded-2xl border border-clay/30 bg-clay-soft/50 p-4 sm:grid-cols-3">
        
        <ActionTile
          label="Awaiting signature"
          count={awaiting}
          detail="Chase by email or resend the signing link."
          onClick={() => setStatus('Awaiting signature')} />
        
        <ActionTile
          label="Expiring within 30 days"
          count={expiring}
          detail="Right-to-work and first aid certificates."
          onClick={() => setStatus('Expiring')} />
        
        <ActionTile
          label="Already expired"
          count={expired}
          detail="A compliance risk until replaced."
          onClick={() => setStatus('Expired')}
          urgent />
        
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:items-start">
        <nav aria-label="Document categories" className="rounded-2xl border border-line bg-surface p-3 shadow-card">
          <p className="px-2 pb-2 text-2xs font-semibold uppercase tracking-wide text-ink-faint">Categories</p>
          <ul className="space-y-0.5">
            <CategoryItem
              label="All documents"
              count={hrDocuments.length}
              active={category === 'All'}
              onClick={() => setCategory('All')} />
            
            {documentCategories.map((item) =>
            <CategoryItem
              key={item}
              label={item}
              count={hrDocuments.filter((doc) => doc.category === item).length}
              active={category === item}
              onClick={() => setCategory(item)} />

            )}
          </ul>
        </nav>

        <Card flush>
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search documents"
                placeholder="Search document names"
                className={`${controlClasses} h-9 pl-9`} />
              
            </div>
            <label className="sr-only" htmlFor="doc-status">
              Filter by status
            </label>
            <select
              id="doc-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as (typeof statusFilters)[number])}
              className={`${controlClasses} h-9 w-auto`}>
              
              {statusFilters.map((item) =>
              <option key={item}>{item}</option>
              )}
            </select>
          </div>

          <div className="border-y border-line bg-subtle/50 px-4 py-2">
            <p className="text-2xs text-ink-muted">
              {documents.length} file{documents.length === 1 ? '' : 's'} in{' '}
              {category === 'All' ? 'all categories' : category.toLowerCase()}
            </p>
          </div>

          {documents.length === 0 ?
          <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-subtle">
                <FolderIcon className="h-5 w-5 text-ink-faint" />
              </span>
              <p className="text-sm font-medium text-ink">Nothing filed here yet</p>
              <p className="max-w-xs text-xs text-ink-muted">
                Change the filters, or upload a document to start this category.
              </p>
            </div> :

          <ul className="divide-y divide-line">
              {documents.map((doc) =>
            <li key={doc.id} className="flex flex-wrap items-center gap-3 px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-subtle">
                    <FileTextIcon className="h-4 w-4 text-ink-muted" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{doc.name}</span>
                    <span className="mt-0.5 block truncate text-2xs text-ink-muted">
                      {doc.category} · {doc.owner} · {Math.round(doc.sizeKb)} KB · updated{' '}
                      {formatDate(doc.updatedAt)}
                    </span>
                  </span>
                  <span className="hidden w-40 shrink-0 text-xs text-ink-muted md:block">
                    {doc.employeeId ?
                <Link
                  to={`/employees/${doc.employeeId}`}
                  className="truncate hover:text-ink hover:underline hover:decoration-accent hover:underline-offset-4">
                  
                        {employeeName(doc.employeeId)}
                      </Link> :

                'Company-wide'
                }
                  </span>
                  <span className="hidden w-28 shrink-0 text-xs text-ink-muted lg:block">
                    {doc.expiresAt ? `Expires ${formatDate(doc.expiresAt)}` : 'No expiry'}
                  </span>
                  <Badge tone={documentStatusMeta[doc.status].tone} dot>
                    {doc.status}
                  </Badge>
                  <button
                type="button"
                className="rounded-lg p-2 text-ink-faint transition-colors duration-150 ease-soft hover:bg-subtle hover:text-ink">
                
                    <DownloadIcon className="h-4 w-4" />
                    <span className="sr-only">Download {doc.name}</span>
                  </button>
                </li>
            )}
            </ul>
          }
        </Card>
      </div>
    </div>);

}

function ActionTile({
  label,
  count,
  detail,
  onClick,
  urgent = false






}: {label: string;count: number;detail: string;onClick: () => void;urgent?: boolean;}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-xl bg-surface/80 p-4 text-left transition-colors duration-150 ease-soft hover:bg-surface">
      
      <p className="flex items-baseline gap-2">
        <span className={cn('text-2xl font-semibold tabular-nums', urgent ? 'text-rose-ink' : 'text-clay-ink')}>
          {count}
        </span>
        <span className="text-xs font-medium text-ink-soft">{label}</span>
      </p>
      <p className="mt-1.5 text-2xs leading-relaxed text-ink-muted">{detail}</p>
    </button>);

}

function CategoryItem({
  label,
  count,
  active,
  onClick





}: {label: string;count: number;active: boolean;onClick: () => void;}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-current={active ? 'true' : undefined}
        className={cn(
          'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors duration-150 ease-soft',
          active ? 'bg-subtle font-medium text-ink' : 'text-ink-soft hover:bg-subtle/70'
        )}>
        
        <span className="min-w-0 flex-1 truncate text-left">{label}</span>
        <span className="shrink-0 text-2xs tabular-nums text-ink-faint">{count}</span>
      </button>
    </li>);

}