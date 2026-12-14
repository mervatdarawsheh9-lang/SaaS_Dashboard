import type { ProbationPlan } from '../types/hr';

export const probationPlans: ProbationPlan[] = [
{
  employeeId: 'e-1010',
  startDate: '2026-06-01',
  endDate: '2026-09-18',
  totalDays: 109,
  managerId: 'e-1007',
  evaluation: 'Ready for decision',
  decision: 'Pending',
  checkpoints: [
  { id: '30', label: '30-day review', dueDate: '2026-07-01', status: 'Completed', note: 'Reporting layer scoped, ahead of plan.' },
  { id: '60', label: '60-day review', dueDate: '2026-07-31', status: 'Completed', note: 'Two dashboards delivered. dbt tests still outstanding.' },
  { id: 'final', label: 'Final review', dueDate: '2026-09-18', status: 'Due', note: 'Decision needed before the contract renewal date.' }]

},
{
  employeeId: 'e-1015',
  startDate: '2026-07-06',
  endDate: '2026-10-04',
  totalDays: 90,
  managerId: 'e-1005',
  evaluation: 'In progress',
  decision: 'Pending',
  checkpoints: [
  { id: '30', label: '30-day review', dueDate: '2026-08-05', status: 'Completed', note: 'Document compliance backlog cleared in three weeks.' },
  { id: '60', label: '60-day review', dueDate: '2026-09-04', status: 'Due', note: 'Focus on owning the onboarding checklist end to end.' },
  { id: 'final', label: 'Final review', dueDate: '2026-10-04', status: 'Upcoming', note: '' }]

},
{
  employeeId: 'e-1022',
  startDate: '2026-08-03',
  endDate: '2026-11-01',
  totalDays: 90,
  managerId: 'e-1009',
  evaluation: 'Not started',
  decision: 'Pending',
  checkpoints: [
  { id: '30', label: '30-day review', dueDate: '2026-09-02', status: 'Due', note: 'First formal check-in on ticket quality.' },
  { id: '60', label: '60-day review', dueDate: '2026-10-02', status: 'Upcoming', note: '' },
  { id: 'final', label: 'Final review', dueDate: '2026-11-01', status: 'Upcoming', note: '' }]

}];


export function probationFor(employeeId: string): ProbationPlan | undefined {
  return probationPlans.find((plan) => plan.employeeId === employeeId);
}