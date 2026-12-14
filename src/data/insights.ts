export const headcountTrend = [
{ month: 'Mar', headcount: 13, joiners: 1, leavers: 0 },
{ month: 'Apr', headcount: 14, joiners: 1, leavers: 0 },
{ month: 'May', headcount: 14, joiners: 0, leavers: 0 },
{ month: 'Jun', headcount: 15, joiners: 1, leavers: 0 },
{ month: 'Jul', headcount: 15, joiners: 1, leavers: 1 },
{ month: 'Aug', headcount: 16, joiners: 2, leavers: 1 }];


export const departmentBreakdown = [
{ department: 'Engineering', people: 4, openRoles: 2 },
{ department: 'Design', people: 2, openRoles: 1 },
{ department: 'Sales', people: 2, openRoles: 1 },
{ department: 'Customer Success', people: 2, openRoles: 0 },
{ department: 'Finance', people: 2, openRoles: 0 },
{ department: 'People Ops', people: 2, openRoles: 0 },
{ department: 'Marketing', people: 2, openRoles: 1 }];


export const hiringPipeline = [
{ role: 'Staff Platform Engineer', department: 'Engineering', stage: 'Onsite', candidates: 3, daysOpen: 41 },
{ role: 'Design Ops Manager', department: 'Design', stage: 'Screening', candidates: 8, daysOpen: 63 },
{ role: 'Growth Marketer', department: 'Marketing', stage: 'Offer out', candidates: 1, daysOpen: 29 },
{ role: 'Mid-market AE (DACH)', department: 'Sales', stage: 'Interviewing', candidates: 5, daysOpen: 18 },
{ role: 'Backend Engineer', department: 'Engineering', stage: 'Sourcing', candidates: 12, daysOpen: 7 }];


export const activityFeed = [
{
  id: 'af-1',
  actorId: 'e-1005',
  action: 'moved the August payroll run to Finance verification',
  at: '32 minutes ago',
  kind: 'payroll' as const
},
{
  id: 'af-2',
  actorId: 'e-1008',
  action: 'requested 10 days of annual leave from 7 September',
  at: '2 hours ago',
  kind: 'leave' as const
},
{
  id: 'af-3',
  actorId: 'e-1014',
  action: 'completed “Accessible interfaces in practice”',
  at: '5 hours ago',
  kind: 'training' as const
},
{
  id: 'af-4',
  actorId: 'e-1015',
  action: 'uploaded a signed internship agreement',
  at: 'Yesterday, 16:40',
  kind: 'document' as const
},
{
  id: 'af-5',
  actorId: 'e-1001',
  action: 'shared the H2 review for Kaito Mori',
  at: 'Yesterday, 11:05',
  kind: 'review' as const
},
{
  id: 'af-6',
  actorId: 'e-1007',
  action: 'flagged 3 payroll exceptions for the August run',
  at: '2 days ago',
  kind: 'payroll' as const
}];


export const peopleOpsTasks = [
{
  id: 'task-1',
  label: 'Clear 3 payroll exceptions',
  due: 'Today',
  urgency: 'today' as const,
  to: '/payroll',
  owner: 'Finance'
},
{
  id: 'task-2',
  label: 'Approve 4 pending leave requests',
  due: 'Today',
  urgency: 'today' as const,
  to: '/leave',
  owner: 'People Ops'
},
{
  id: 'task-3',
  label: 'Chase 2 expiring right-to-work documents',
  due: 'In 3 days',
  urgency: 'soon' as const,
  to: '/documents',
  owner: 'People Ops'
},
{
  id: 'task-4',
  label: 'Nudge 5 outstanding self reviews',
  due: '1 Sep',
  urgency: 'soon' as const,
  to: '/performance',
  owner: 'People Ops'
},
{
  id: 'task-5',
  label: 'Finish Anders Holm offboarding checklist',
  due: '30 Sep',
  urgency: 'later' as const,
  to: '/employees/e-1016',
  owner: 'People Ops'
}];


export const upcomingMoments = [
{ id: 'm-1', label: 'Elias Novak — probation review', date: '18 Sep', kind: 'Review' },
{ id: 'm-2', label: 'Amara Osei — 7 year anniversary', date: '4 Sep', kind: 'Milestone' },
{ id: 'm-3', label: 'Tomás Ferreira returns from leave', date: '26 Oct', kind: 'Return' },
{ id: 'm-4', label: 'Priya Raman — birthday', date: '2 Sep', kind: 'Milestone' },
{ id: 'm-5', label: 'Anders Holm — last working day', date: '30 Sep', kind: 'Leaver' }];


export const retentionByTenure = [
{ band: '0–1 yr', people: 2, retention: 100 },
{ band: '1–3 yr', people: 3, retention: 92 },
{ band: '3–5 yr', people: 6, retention: 88 },
{ band: '5–8 yr', people: 5, retention: 96 }];


export const reportLibrary = [
{
  id: 'rp-1',
  name: 'Headcount & attrition',
  description: 'Monthly joiners, leavers and rolling twelve-month attrition by department.',
  cadence: 'Monthly',
  lastRun: '1 Aug 2026',
  owner: 'People Ops'
},
{
  id: 'rp-2',
  name: 'Payroll cost breakdown',
  description: 'Gross to net by department with variance against the approved budget.',
  cadence: 'Monthly',
  lastRun: '31 Jul 2026',
  owner: 'Finance'
},
{
  id: 'rp-3',
  name: 'Absence & overtime',
  description: 'Absence days, overtime hours and coverage risk for the next six weeks.',
  cadence: 'Weekly',
  lastRun: '25 Aug 2026',
  owner: 'People Ops'
},
{
  id: 'rp-4',
  name: 'Compliance training status',
  description: 'Completion of mandatory courses with a per-person outstanding list.',
  cadence: 'Quarterly',
  lastRun: '1 Jul 2026',
  owner: 'People Ops'
},
{
  id: 'rp-5',
  name: 'Pay equity review',
  description: 'Compensation spread by level, department and gender with outlier flags.',
  cadence: 'Half-yearly',
  lastRun: '15 Jan 2026',
  owner: 'Finance'
}];