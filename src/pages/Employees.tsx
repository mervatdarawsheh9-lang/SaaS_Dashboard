import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusIcon, SearchIcon, SlidersHorizontalIcon, UploadIcon, UsersIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { EmployeeTable } from '../components/people/EmployeeTable';
import { EmployeeCard } from '../components/people/EmployeeCard';
import { departments, employees, fullName } from '../data/employees';
import { controlClasses } from '../components/ui/Field';
import type { EmployeeStatus } from '../types/hr';

const statusFilters = ['All', 'Active', 'On leave', 'Probation', 'Offboarding'] as const;
const views = ['Table', 'Grid'] as const;

export function EmployeesPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All departments');
  const [status, setStatus] = useState<(typeof statusFilters)[number]>('All');
  const [view, setView] = useState<(typeof views)[number]>('Table');

  const people = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return employees.filter((person) => {
      const matchesQuery =
      needle.length === 0 ||
      fullName(person).toLowerCase().includes(needle) ||
      person.jobTitle.toLowerCase().includes(needle) ||
      person.email.toLowerCase().includes(needle) ||
      person.employeeCode.toLowerCase().includes(needle);
      const matchesDepartment = department === 'All departments' || person.department === department;
      const matchesStatus = status === 'All' || person.status === status as EmployeeStatus;
      return matchesQuery && matchesDepartment && matchesStatus;
    });
  }, [query, department, status]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee management"
        description="The single directory of record. Search, filter and open a profile to change role, pay or status."
        meta={
        <>
            <span className="text-xs text-ink-muted">{employees.length} people on payroll</span>
            <span className="text-xs text-ink-muted">5 roles open</span>
            <span className="text-xs text-ink-muted">Last synced 09:12</span>
          </>
        }
        actions={
        <>
            <Button icon={UploadIcon}>Import CSV</Button>
            <Button variant="primary" icon={PlusIcon} onClick={() => navigate('/employees/new')}>
              Add employee
            </Button>
          </>
        } />
      

      <Card flush>
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search employees"
              placeholder="Search by name, role, email or ID"
              className={`${controlClasses} h-9 pl-9`} />
            
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="department-filter">
              Filter by department
            </label>
            <select
              id="department-filter"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className={`${controlClasses} h-9 w-auto`}>
              
              <option>All departments</option>
              {departments.map((item) =>
              <option key={item}>{item}</option>
              )}
            </select>
            <SegmentedControl
              label="Filter by status"
              options={statusFilters}
              value={status}
              onChange={setStatus} />
            
            <Button icon={SlidersHorizontalIcon} size="sm">
              More filters
            </Button>
            <SegmentedControl label="Change view" options={views} value={view} onChange={setView} />
          </div>
        </div>

        <div className="flex items-center justify-between border-y border-line bg-subtle/50 px-4 py-2">
          <p className="text-2xs text-ink-muted">
            Showing <span className="font-medium text-ink-soft">{people.length}</span> of {employees.length} people
          </p>
          <p className="text-2xs text-ink-muted">Sorted by employee ID</p>
        </div>

        {people.length === 0 ?
        <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-subtle">
              <UsersIcon className="h-5 w-5 text-ink-faint" />
            </span>
            <p className="text-sm font-medium text-ink">No one matches those filters</p>
            <p className="max-w-sm text-xs text-ink-muted">
              Try a different department, clear the status filter, or search by employee ID.
            </p>
            <Button
            className="mt-2"
            onClick={() => {
              setQuery('');
              setDepartment('All departments');
              setStatus('All');
            }}>
            
              Reset filters
            </Button>
          </div> :
        view === 'Table' ?
        <EmployeeTable people={people} /> :

        <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {people.map((person) =>
          <EmployeeCard key={person.id} person={person} />
          )}
          </div>
        }
      </Card>
    </div>);

}