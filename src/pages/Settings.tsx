import React, { useState } from 'react';
import { BuildingIcon, LockIcon, PlaneTakeoffIcon, SaveIcon, ShieldIcon, WalletIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Toggle } from '../components/ui/Toggle';
import { Field, Select, TextInput } from '../components/ui/Field';
import { Table, Td, Th, Tr } from '../components/ui/Table';
import { departments } from '../data/employees';
import { cn } from '../utils/cn';

const sections = [
{ id: 'organisation', label: 'Organisation', icon: BuildingIcon },
{ id: 'leave', label: 'Leave policy', icon: PlaneTakeoffIcon },
{ id: 'payroll', label: 'Payroll', icon: WalletIcon },
{ id: 'permissions', label: 'Roles & access', icon: ShieldIcon },
{ id: 'data', label: 'Data & retention', icon: LockIcon }] as
const;

type SectionId = (typeof sections)[number]['id'];

const roleMatrix = [
{ role: 'People Ops admin', people: 2, directory: 'Full', payroll: 'Full', documents: 'Full', reports: 'Full' },
{ role: 'Finance', people: 2, directory: 'Read only', payroll: 'Full', documents: 'Pay only', reports: 'Full' },
{ role: 'Manager', people: 6, directory: 'Team only', payroll: 'None', documents: 'Team only', reports: 'Team only' },
{ role: 'Employee', people: 16, directory: 'Read only', payroll: 'Own payslips', documents: 'Own files', reports: 'None' }];


export function SettingsPage() {
  const [section, setSection] = useState<SectionId>('organisation');
  const [carryOver, setCarryOver] = useState(true);
  const [autoAccrual, setAutoAccrual] = useState(true);
  const [managerApproval, setManagerApproval] = useState(true);
  const [twoStepPayroll, setTwoStepPayroll] = useState(true);
  const [payslipEmail, setPayslipEmail] = useState(false);
  const [ssoRequired, setSsoRequired] = useState(true);
  const [anonymiseLeavers, setAnonymiseLeavers] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Company-wide rules for the workspace. Changes are logged and take effect on the next cycle."
        meta={<span className="text-xs text-ink-muted">Last changed 11 August 2026 by Hannah Weiss</span>}
        actions={
        <Button variant="primary" icon={SaveIcon}>
            Save changes
          </Button>
        } />
      

      <div className="grid gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:items-start">
        <nav aria-label="Settings sections" className="rounded-2xl border border-line bg-surface p-3 shadow-card">
          <ul className="space-y-0.5">
            {sections.map((item) => {
              const active = item.id === section;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSection(item.id)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ease-soft',
                      active ? 'bg-subtle font-medium text-ink' : 'text-ink-soft hover:bg-subtle/70'
                    )}>
                    
                    <item.icon className={cn('h-4 w-4 shrink-0', active ? 'text-accent' : 'text-ink-faint')} />
                    <span className="truncate">{item.label}</span>
                  </button>
                </li>);

            })}
          </ul>
        </nav>

        <div className="space-y-4">
          {section === 'organisation' ?
          <>
              <Card>
                <CardHeader title="Company details" description="Used on contracts, payslips and offer letters." />
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Legal entity name" htmlFor="entity">
                    <TextInput id="entity" defaultValue="Northwind Technologies B.V." />
                  </Field>
                  <Field label="Registration number" htmlFor="reg">
                    <TextInput id="reg" defaultValue="NL-8842 1197" />
                  </Field>
                  <Field label="Registered address" htmlFor="address" className="sm:col-span-2">
                    <TextInput id="address" defaultValue="Keizersgracht 241, 1016 EA Amsterdam" />
                  </Field>
                  <Field label="Default working week" htmlFor="week" hint="Used to pro-rate part-time contracts.">
                    <Select id="week" options={['38 hours', '40 hours', '36 hours']} defaultValue="38 hours" />
                  </Field>
                  <Field label="Default location" htmlFor="defaultLocation">
                    <Select
                    id="defaultLocation"
                    options={['Amsterdam', 'Berlin', 'Lisbon', 'London', 'Remote — EU']}
                    defaultValue="Amsterdam" />
                  
                  </Field>
                </div>
              </Card>

              <Card>
                <CardHeader
                title="Departments"
                description="Departments drive reporting lines, approvals and cost centres."
                action={<Button size="sm">Add department</Button>} />
              
                <ul className="mt-4 flex flex-wrap gap-2">
                  {departments.map((department) =>
                <li key={department}>
                      <Badge tone="neutral" className="px-2.5 py-1 text-xs">
                        {department}
                      </Badge>
                    </li>
                )}
                </ul>
              </Card>
            </> :
          null}

          {section === 'leave' ?
          <>
              <Card>
                <CardHeader title="Allowances" description="Defaults for new contracts. Individual overrides stay intact." />
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Annual leave (days)" htmlFor="annual">
                    <TextInput id="annual" inputMode="numeric" defaultValue="25" />
                  </Field>
                  <Field label="Paid sick days" htmlFor="sick">
                    <TextInput id="sick" inputMode="numeric" defaultValue="10" />
                  </Field>
                  <Field label="Study leave (days)" htmlFor="study">
                    <TextInput id="study" inputMode="numeric" defaultValue="5" />
                  </Field>
                  <Field label="Accrual year starts" htmlFor="accrual">
                    <Select id="accrual" options={['1 January', '1 April', 'Anniversary of start date']} defaultValue="1 January" />
                  </Field>
                </div>
              </Card>
              <Card>
                <CardHeader title="Rules" />
                <div className="mt-4 divide-y divide-line">
                  <Toggle
                  className="py-3.5"
                  checked={carryOver}
                  onChange={setCarryOver}
                  label="Allow carry-over"
                  description="Up to 5 unused days roll into the next accrual year and expire on 31 March." />
                
                  <Toggle
                  className="py-3.5"
                  checked={autoAccrual}
                  onChange={setAutoAccrual}
                  label="Accrue monthly"
                  description="New starters accrue 1/12 of their allowance each month instead of receiving it upfront." />
                
                  <Toggle
                  className="py-3.5"
                  checked={managerApproval}
                  onChange={setManagerApproval}
                  label="Require manager approval"
                  description="When off, annual leave under 3 days is approved automatically if coverage allows." />
                
                </div>
              </Card>
            </> :
          null}

          {section === 'payroll' ?
          <>
              <Card>
                <CardHeader title="Run schedule" description="When the run opens, locks and pays." />
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Pay day" htmlFor="payday">
                    <Select
                    id="payday"
                    options={['Last working day', '25th of the month', '1st of the following month']}
                    defaultValue="Last working day" />
                  
                  </Field>
                  <Field label="Cut-off for variable inputs" htmlFor="cutoff" hint="Overtime and commission after this date roll forward.">
                    <Select id="cutoff" options={['5 days before pay day', '3 days before pay day', '7 days before pay day']} defaultValue="5 days before pay day" />
                  </Field>
                  <Field label="Payment method" htmlFor="method">
                    <Select id="method" options={['SEPA batch', 'Local bank transfer', 'Third-party provider']} defaultValue="SEPA batch" />
                  </Field>
                  <Field label="Currency" htmlFor="payCurrency">
                    <Select id="payCurrency" options={['EUR', 'GBP', 'USD']} defaultValue="EUR" />
                  </Field>
                </div>
              </Card>
              <Card>
                <CardHeader title="Controls" />
                <div className="mt-4 divide-y divide-line">
                  <Toggle
                  className="py-3.5"
                  checked={twoStepPayroll}
                  onChange={setTwoStepPayroll}
                  label="Require two approvers"
                  description="People Ops and Finance must both sign off before a run can be released." />
                
                  <Toggle
                  className="py-3.5"
                  checked={payslipEmail}
                  onChange={setPayslipEmail}
                  label="Email payslips as attachments"
                  description="Off by default — employees collect payslips from the workspace instead." />
                
                </div>
              </Card>
            </> :
          null}

          {section === 'permissions' ?
          <>
              <Card flush>
                <div className="p-5 pb-4">
                  <CardHeader
                  title="Roles & access"
                  description="What each role can see and change. Managers only ever see their own reports." />
                
                </div>
                <Table caption="Access by role">
                  <thead>
                    <tr>
                      <Th>Role</Th>
                      <Th align="right">People</Th>
                      <Th>Directory</Th>
                      <Th>Payroll</Th>
                      <Th>Documents</Th>
                      <Th>Reports</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {roleMatrix.map((row) =>
                  <Tr key={row.role}>
                        <Td className="font-medium text-ink">{row.role}</Td>
                        <Td align="right" className="tabular-nums">
                          {row.people}
                        </Td>
                        <Td className="text-ink-muted">{row.directory}</Td>
                        <Td className="text-ink-muted">{row.payroll}</Td>
                        <Td className="text-ink-muted">{row.documents}</Td>
                        <Td className="text-ink-muted">{row.reports}</Td>
                      </Tr>
                  )}
                  </tbody>
                </Table>
              </Card>
              <Card>
                <CardHeader title="Sign-in" />
                <div className="mt-4">
                  <Toggle
                  checked={ssoRequired}
                  onChange={setSsoRequired}
                  label="Require single sign-on"
                  description="Password sign-in is disabled for everyone except the two break-glass admin accounts." />
                
                </div>
              </Card>
            </> :
          null}

          {section === 'data' ?
          <>
              <Card>
                <CardHeader title="Retention" description="How long records are kept after someone leaves." />
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Employment records" htmlFor="retentionRecords">
                    <Select id="retentionRecords" options={['7 years', '5 years', '10 years']} defaultValue="7 years" />
                  </Field>
                  <Field label="Payroll records" htmlFor="retentionPayroll">
                    <Select id="retentionPayroll" options={['7 years', '10 years']} defaultValue="7 years" />
                  </Field>
                  <Field label="Identity documents" htmlFor="retentionIdentity" hint="Deleted sooner than the rest by policy.">
                    <Select id="retentionIdentity" options={['6 months after leaving', '1 year after leaving']} defaultValue="6 months after leaving" />
                  </Field>
                  <Field label="Review notes" htmlFor="retentionReviews">
                    <Select id="retentionReviews" options={['3 years', '5 years', '7 years']} defaultValue="3 years" />
                  </Field>
                </div>
              </Card>
              <Card>
                <CardHeader title="Privacy" />
                <div className="mt-4">
                  <Toggle
                  checked={anonymiseLeavers}
                  onChange={setAnonymiseLeavers}
                  label="Anonymise leavers in analytics"
                  description="Reports keep the aggregate numbers but drop names once retention expires." />
                
                </div>
              </Card>
              <Card>
                <CardHeader title="Danger zone" description="These actions cannot be undone." />
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-rose-soft px-4 py-3">
                  <p className="min-w-0 flex-1 text-xs leading-relaxed text-rose-ink">
                    Permanently delete all records for employees who left more than 7 years ago. 4 records qualify.
                  </p>
                  <Button variant="danger" size="sm">
                    Purge 4 records
                  </Button>
                </div>
              </Card>
            </> :
          null}
        </div>
      </div>
    </div>);

}