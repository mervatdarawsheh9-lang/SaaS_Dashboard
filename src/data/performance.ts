import type { PerformanceReview, ReviewStage } from '../types/hr';
import type { BadgeTone } from '../components/ui/Badge';

export const reviewStageOrder: ReviewStage[] = [
'Not started',
'Self review',
'Manager review',
'Calibration',
'Shared'];


export const reviewStageMeta: Record<ReviewStage, {tone: BadgeTone;}> = {
  'Not started': { tone: 'neutral' },
  'Self review': { tone: 'slate' },
  'Manager review': { tone: 'gold' },
  Calibration: { tone: 'clay' },
  Shared: { tone: 'accent' }
};

export const currentCycle = 'H2 2026';

export const performanceReviews: PerformanceReview[] = [
{
  id: 'rv-701',
  employeeId: 'e-1002',
  cycle: currentCycle,
  stage: 'Calibration',
  score: 4.2,
  goalsMet: 3,
  goalsTotal: 4,
  reviewerId: 'e-1001',
  dueDate: '2026-09-11',
  highlight: 'Led the ledger migration a sprint ahead of plan with no customer-facing incidents.'
},
{
  id: 'rv-702',
  employeeId: 'e-1003',
  cycle: currentCycle,
  stage: 'Manager review',
  score: null,
  goalsMet: 4,
  goalsTotal: 5,
  reviewerId: 'e-1006',
  dueDate: '2026-09-04',
  highlight: 'Onboarding redesign lifted activation by 9 points. Wants a staff-designer path.'
},
{
  id: 'rv-703',
  employeeId: 'e-1008',
  cycle: currentCycle,
  stage: 'Manager review',
  score: null,
  goalsMet: 2,
  goalsTotal: 3,
  reviewerId: 'e-1012',
  dueDate: '2026-09-04',
  highlight: 'Above quota, but pipeline hygiene and CRM notes are still inconsistent.'
},
{
  id: 'rv-704',
  employeeId: 'e-1009',
  cycle: currentCycle,
  stage: 'Self review',
  score: null,
  goalsMet: 3,
  goalsTotal: 4,
  reviewerId: 'e-1012',
  dueDate: '2026-09-01',
  highlight: 'Cut churn in the top-twenty cohort. Asking for a formal team-lead scope.'
},
{
  id: 'rv-705',
  employeeId: 'e-1010',
  cycle: currentCycle,
  stage: 'Not started',
  score: null,
  goalsMet: 1,
  goalsTotal: 3,
  reviewerId: 'e-1007',
  dueDate: '2026-09-18',
  highlight: 'Probation review — reporting layer is on track, dbt tests still outstanding.'
},
{
  id: 'rv-706',
  employeeId: 'e-1011',
  cycle: currentCycle,
  stage: 'Self review',
  score: null,
  goalsMet: 2,
  goalsTotal: 3,
  reviewerId: 'e-1013',
  dueDate: '2026-09-01',
  highlight: 'Help-centre rewrite is 70% done; blocked on engineering review capacity.'
},
{
  id: 'rv-707',
  employeeId: 'e-1013',
  cycle: currentCycle,
  stage: 'Manager review',
  score: null,
  goalsMet: 1,
  goalsTotal: 4,
  reviewerId: 'e-1012',
  dueDate: '2026-09-04',
  highlight: 'Pipeline targets missed two quarters running. Support plan to be agreed at calibration.'
},
{
  id: 'rv-708',
  employeeId: 'e-1014',
  cycle: currentCycle,
  stage: 'Shared',
  score: 4.1,
  goalsMet: 4,
  goalsTotal: 4,
  reviewerId: 'e-1001',
  dueDate: '2026-08-21',
  highlight: 'Flaky test rate down from 12% to 3%. Ready for senior scope next cycle.'
},
{
  id: 'rv-709',
  employeeId: 'e-1015',
  cycle: currentCycle,
  stage: 'Not started',
  score: null,
  goalsMet: 1,
  goalsTotal: 2,
  reviewerId: 'e-1005',
  dueDate: '2026-09-25',
  highlight: 'First check-in at 60 days. Document compliance backlog cleared already.'
},
{
  id: 'rv-710',
  employeeId: 'e-1006',
  cycle: currentCycle,
  stage: 'Calibration',
  score: 4.3,
  goalsMet: 3,
  goalsTotal: 4,
  reviewerId: 'e-1005',
  dueDate: '2026-09-11',
  highlight: 'Brand refresh shipped. Design ops hiring slipped a quarter.'
}];


/** Distribution of shared ratings across the last completed cycle. */
export const ratingDistribution = [
{ band: 'Needs support', count: 1, tone: 'bg-rose' },
{ band: 'Developing', count: 3, tone: 'bg-clay' },
{ band: 'Meeting', count: 7, tone: 'bg-slate' },
{ band: 'Exceeding', count: 4, tone: 'bg-accent' },
{ band: 'Outstanding', count: 1, tone: 'bg-ink-soft' }];


export const cycleTimeline = [
{ label: 'Goals locked', date: '4 Aug', state: 'done' as const },
{ label: 'Self reviews', date: '1 Sep', state: 'current' as const },
{ label: 'Manager reviews', date: '4 Sep', state: 'todo' as const },
{ label: 'Calibration', date: '11 Sep', state: 'todo' as const },
{ label: 'Shared with employees', date: '18 Sep', state: 'todo' as const }];