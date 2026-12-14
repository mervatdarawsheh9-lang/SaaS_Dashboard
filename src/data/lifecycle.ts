import { addDays, format, parseISO, subDays } from 'date-fns';
import type { Employee, EmployeeNote, JourneyEvent, PromotionEvent, SalaryChange, TransferEvent } from '../types/hr';

export const salaryHistory: SalaryChange[] = [
{ employeeId: 'e-1001', date: '2019-03-04', amount: 86000, reason: 'Starting salary — Backend Engineer', changePercent: 0 },
{ employeeId: 'e-1001', date: '2021-04-01', amount: 104000, reason: 'Promotion to Engineering Manager', changePercent: 20.9 },
{ employeeId: 'e-1001', date: '2023-02-01', amount: 128000, reason: 'Promotion to Head of Engineering', changePercent: 23.1 },
{ employeeId: 'e-1002', date: '2021-09-13', amount: 78000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1002', date: '2023-04-01', amount: 86000, reason: 'Annual review — exceeding', changePercent: 10.3 },
{ employeeId: 'e-1002', date: '2024-03-01', amount: 96000, reason: 'Promotion to Senior Backend Engineer', changePercent: 11.6 },
{ employeeId: 'e-1003', date: '2022-01-10', amount: 64000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1003', date: '2024-07-01', amount: 78000, reason: 'Market adjustment + strong review', changePercent: 21.9 },
{ employeeId: 'e-1017', date: '2020-09-01', amount: 62000, reason: 'Starting salary — Frontend Engineer', changePercent: 0 },
{ employeeId: 'e-1017', date: '2022-04-01', amount: 78000, reason: 'Annual review — exceeding', changePercent: 25.8 },
{ employeeId: 'e-1017', date: '2023-10-01', amount: 94000, reason: 'Promotion to Senior Frontend Engineer', changePercent: 20.5 },
{ employeeId: 'e-1018', date: '2022-11-14', amount: 58000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1018', date: '2025-01-01', amount: 76000, reason: 'Promotion to Frontend Engineer II', changePercent: 31.0 },
{ employeeId: 'e-1019', date: '2023-06-19', amount: 66000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1019', date: '2025-07-01', amount: 72000, reason: 'Annual review — meeting', changePercent: 9.1 },
{ employeeId: 'e-1013', date: '2022-05-09', amount: 74000, reason: 'Starting salary — Marketing Manager', changePercent: 0 },
{ employeeId: 'e-1009', date: '2022-08-22', amount: 54000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1009', date: '2024-09-01', amount: 64000, reason: 'Promotion to Customer Success Manager', changePercent: 18.5 },
{ employeeId: 'e-1008', date: '2024-01-08', amount: 68000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1021', date: '2025-03-10', amount: 62000, reason: 'Starting salary', changePercent: 0 },
{ employeeId: 'e-1006', date: '2018-11-05', amount: 92000, reason: 'Starting salary — Design Lead', changePercent: 0 },
{ employeeId: 'e-1006', date: '2022-01-01', amount: 118000, reason: 'Promotion to Design Director', changePercent: 28.3 }];


export const promotions: PromotionEvent[] = [
{ employeeId: 'e-1001', date: '2021-04-01', fromTitle: 'Backend Engineer', toTitle: 'Engineering Manager', note: 'Took over the platform team after a reorganisation.' },
{ employeeId: 'e-1001', date: '2023-02-01', fromTitle: 'Engineering Manager', toTitle: 'Head of Engineering', note: 'Now owns three teams and the reliability roadmap.' },
{ employeeId: 'e-1002', date: '2024-03-01', fromTitle: 'Backend Engineer', toTitle: 'Senior Backend Engineer', note: 'Recognised for the ledger migration design.' },
{ employeeId: 'e-1003', date: '2024-07-01', fromTitle: 'Designer', toTitle: 'Product Designer', note: 'Onboarding redesign shipped with a 9-point activation lift.' },
{ employeeId: 'e-1006', date: '2022-01-01', fromTitle: 'Design Lead', toTitle: 'Design Director', note: 'Scaled the team from two to nine people.' },
{ employeeId: 'e-1009', date: '2024-09-01', fromTitle: 'Support Specialist', toTitle: 'Customer Success Manager', note: 'Moved from reactive support into account ownership.' },
{ employeeId: 'e-1017', date: '2023-10-01', fromTitle: 'Frontend Engineer', toTitle: 'Senior Frontend Engineer', note: 'Leads the frontend guild across the three branches.' },
{ employeeId: 'e-1018', date: '2025-01-01', fromTitle: 'Junior Frontend Engineer', toTitle: 'Frontend Engineer', note: 'Fastest progression on the web team to date.' }];


export const transfers: TransferEvent[] = [
{
  employeeId: 'e-1009',
  date: '2024-09-01',
  fromDepartment: 'Customer Success',
  toDepartment: 'Customer Success',
  fromBranchId: 'br-dubai',
  toBranchId: 'br-riyadh',
  reason: 'Relocated to open the Riyadh account management function.'
},
{
  employeeId: 'e-1011',
  date: '2025-02-01',
  fromDepartment: 'Design',
  toDepartment: 'Marketing',
  fromBranchId: 'br-riyadh',
  toBranchId: 'br-riyadh',
  reason: 'Content design moved under Marketing in the 2025 reorganisation.'
},
{
  employeeId: 'e-1018',
  date: '2024-06-01',
  fromDepartment: 'Engineering',
  toDepartment: 'Engineering',
  fromBranchId: 'br-arbab',
  toBranchId: 'br-dubai',
  reason: 'Moved to Dubai to seed the regional engineering presence.'
},
{
  employeeId: 'e-1008',
  date: '2025-04-01',
  fromDepartment: 'Customer Success',
  toDepartment: 'Sales',
  fromBranchId: 'br-arbab',
  toBranchId: 'br-arbab',
  reason: 'Internal move into a quota-carrying role.'
}];


/** Curated, employee-specific journey events layered on top of the derived lifecycle. */
export const journeyExtras: JourneyEvent[] = [
{
  id: 'jx-1001-a', employeeId: 'e-1001', stage: 'Promotion', date: '2021-04-01',
  title: 'Promoted to Engineering Manager', description: 'Took ownership of the platform team following the 2021 reorganisation.',
  ownerId: 'e-1005', status: 'Completed', note: 'Compensation adjusted in the same cycle.'
},
{
  id: 'jx-1001-b', employeeId: 'e-1001', stage: 'Promotion', date: '2023-02-01',
  title: 'Promoted to Head of Engineering', description: 'Scope extended to three teams plus reliability.',
  ownerId: 'e-1005', status: 'Completed'
},
{
  id: 'jx-1017-a', employeeId: 'e-1017', stage: 'Promotion', date: '2023-10-01',
  title: 'Promoted to Senior Frontend Engineer', description: 'Recognised as the technical lead for the web platform.',
  ownerId: 'e-1001', status: 'Completed'
},
{
  id: 'jx-1017-b', employeeId: 'e-1017', stage: 'Training', date: '2026-04-12',
  title: 'First-time manager foundations', description: 'Leadership track started ahead of a possible team-lead move.',
  ownerId: 'e-1005', status: 'In progress', note: 'Part of the succession plan for Head of Engineering.'
},
{
  id: 'jx-1018-a', employeeId: 'e-1018', stage: 'Transfer', date: '2024-06-01',
  title: 'Transferred to Dubai', description: 'Relocated to establish the regional engineering presence.',
  ownerId: 'e-1005', status: 'Completed'
},
{
  id: 'jx-1018-b', employeeId: 'e-1018', stage: 'Promotion', date: '2025-01-01',
  title: 'Promoted to Frontend Engineer', description: 'Moved out of the junior band after four strong cycles.',
  ownerId: 'e-1017', status: 'Completed'
},
{
  id: 'jx-1004-a', employeeId: 'e-1004', stage: 'Leave', date: '2026-08-03',
  title: 'Parental leave started', description: 'Statutory parental leave, returning 26 October 2026.',
  ownerId: 'e-1005', status: 'In progress'
},
{
  id: 'jx-1016-a', employeeId: 'e-1016', stage: 'Resignation', date: '2026-08-18',
  title: 'Resignation received', description: 'Leaving for a role closer to home. Last working day 30 September.',
  ownerId: 'e-1009', status: 'In progress', note: 'Escalation rota handover in progress with Nora.'
},
{
  id: 'jx-1010-a', employeeId: 'e-1010', stage: 'Probation', date: '2026-06-01',
  title: 'Probation period started', description: 'Six-month contract with a 90-day probation and a September decision point.',
  ownerId: 'e-1007', status: 'In progress'
},
{
  id: 'jx-1022-a', employeeId: 'e-1022', stage: 'Onboarding', date: '2026-08-03',
  title: 'Onboarding started', description: 'Arabic-language support coverage for Riyadh and Irbid.',
  ownerId: 'e-1005', status: 'In progress'
},
{
  id: 'jx-1013-a', employeeId: 'e-1013', stage: 'Performance review', date: '2026-09-04',
  title: 'H2 manager review', description: 'Pipeline targets missed two quarters running — support plan to be agreed.',
  ownerId: 'e-1012', status: 'Planned'
},
{
  id: 'jx-1009-a', employeeId: 'e-1009', stage: 'Transfer', date: '2024-09-01',
  title: 'Relocated to Riyadh', description: 'Opened the Riyadh account management function.',
  ownerId: 'e-1012', status: 'Completed'
}];


export const seedNotes: EmployeeNote[] = [
{
  id: 'note-seed-1', employeeId: 'e-1017', authorId: 'e-1001', createdAt: '2026-07-14T09:20:00.000Z',
  body: 'Has said in two consecutive check-ins that he wants a team-lead path within 12 months. Flagged for the succession plan.',
  pinned: true
},
{
  id: 'note-seed-2', employeeId: 'e-1013', authorId: 'e-1012', createdAt: '2026-08-12T14:05:00.000Z',
  body: 'Engagement has dropped noticeably since the Q2 target reset. Agreed to a fortnightly one-to-one for the next quarter.',
  pinned: true
},
{
  id: 'note-seed-3', employeeId: 'e-1019', authorId: 'e-1002', createdAt: '2026-08-05T11:40:00.000Z',
  body: 'Asked to be paired with a platform mentor. Started with me in August, reviewing again in October.',
  pinned: false
},
{
  id: 'note-seed-4', employeeId: 'e-1008', authorId: 'e-1012', createdAt: '2026-08-20T08:15:00.000Z',
  body: 'Absence is well above team average. Worth checking whether the travel load on the Gulf expansion pod is sustainable.',
  pinned: false
}];


const iso = (date: Date): string => format(date, 'yyyy-MM-dd');

/**
 * Builds the standard hire-to-confirmation journey from an employee's start date,
 * then merges in any curated events for that person.
 */
export function buildJourney(employee: Employee, extras: JourneyEvent[] = journeyExtras): JourneyEvent[] {
  const start = parseISO(employee.startDate);
  const today = parseISO('2026-08-28');
  const confirmedDate = addDays(start, 90);
  const probationOngoing = employee.status === 'Probation';

  const base: JourneyEvent[] = [
  {
    id: `${employee.id}-application`,
    employeeId: employee.id,
    stage: 'Application',
    date: iso(subDays(start, 62)),
    title: 'Application received',
    description: `Applied for ${employee.jobTitle} in ${employee.department}.`,
    ownerId: 'e-1005',
    status: 'Completed'
  },
  {
    id: `${employee.id}-interview`,
    employeeId: employee.id,
    stage: 'Interview',
    date: iso(subDays(start, 45)),
    title: 'Interview loop completed',
    description: 'Screening, craft interview and values conversation.',
    ownerId: employee.managerId ?? 'e-1005',
    status: 'Completed'
  },
  {
    id: `${employee.id}-offer`,
    employeeId: employee.id,
    stage: 'Offer',
    date: iso(subDays(start, 30)),
    title: 'Offer accepted',
    description: `${employee.employmentType} contract signed for the ${employee.location} location.`,
    ownerId: 'e-1005',
    status: 'Completed'
  },
  {
    id: `${employee.id}-hired`,
    employeeId: employee.id,
    stage: 'Hired',
    date: employee.startDate,
    title: 'First day',
    description: `Joined ${employee.department} reporting to ${employee.managerId ? 'their manager' : 'the leadership team'}.`,
    ownerId: 'e-1005',
    status: 'Completed'
  },
  {
    id: `${employee.id}-onboarding`,
    employeeId: employee.id,
    stage: 'Onboarding',
    date: iso(addDays(start, 1)),
    title: 'Onboarding checklist issued',
    description: 'Equipment, access and orientation tasks assigned.',
    ownerId: 'e-1015',
    status: employee.tenureYears > 0.3 ? 'Completed' : 'In progress'
  },
  {
    id: `${employee.id}-probation`,
    employeeId: employee.id,
    stage: 'Probation',
    date: employee.startDate,
    title: 'Probation period started',
    description: '90-day probation with 30, 60 and final checkpoints.',
    ownerId: employee.managerId ?? 'e-1005',
    status: probationOngoing ? 'In progress' : 'Completed'
  }];


  if (!probationOngoing && confirmedDate < today) {
    base.push({
      id: `${employee.id}-confirmed`,
      employeeId: employee.id,
      stage: 'Confirmed',
      date: iso(confirmedDate),
      title: 'Employment confirmed',
      description: 'Probation passed and contract confirmed with no conditions.',
      ownerId: 'e-1005',
      status: 'Completed'
    });
  }

  const curated = extras.filter((event) => event.employeeId === employee.id);
  return [...base, ...curated].sort((a, b) => a.date.localeCompare(b.date));
}

export function salaryHistoryFor(employeeId: string, currentSalary: number, startDate: string): SalaryChange[] {
  const rows = salaryHistory.filter((row) => row.employeeId === employeeId);
  if (rows.length > 0) return rows;
  return [{ employeeId, date: startDate, amount: currentSalary, reason: 'Starting salary', changePercent: 0 }];
}