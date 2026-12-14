import type { PayrollRun, PayrollStatus, Payslip } from '../types/hr';
import type { BadgeTone } from '../components/ui/Badge';

export const payrollStatusMeta: Record<PayrollStatus, {tone: BadgeTone;}> = {
  Draft: { tone: 'neutral' },
  'In review': { tone: 'gold' },
  Approved: { tone: 'slate' },
  Paid: { tone: 'accent' }
};

export const payrollRuns: PayrollRun[] = [
{
  id: 'pr-2608',
  period: 'August 2026',
  payDate: '2026-08-31',
  status: 'In review',
  headcount: 16,
  gross: 111_833,
  deductions: 34_142,
  net: 77_691
},
{
  id: 'pr-2607',
  period: 'July 2026',
  payDate: '2026-07-31',
  status: 'Paid',
  headcount: 15,
  gross: 106_420,
  deductions: 32_488,
  net: 73_932
},
{
  id: 'pr-2606',
  period: 'June 2026',
  payDate: '2026-06-30',
  status: 'Paid',
  headcount: 15,
  gross: 105_980,
  deductions: 32_351,
  net: 73_629
},
{
  id: 'pr-2605',
  period: 'May 2026',
  payDate: '2026-05-29',
  status: 'Paid',
  headcount: 14,
  gross: 99_310,
  deductions: 30_296,
  net: 69_014
},
{
  id: 'pr-2604',
  period: 'April 2026',
  payDate: '2026-04-30',
  status: 'Paid',
  headcount: 14,
  gross: 98_740,
  deductions: 30_121,
  net: 68_619
}];


/** The four sign-off gates the August run has to clear before payment. */
export const payrollChecklist = [
{
  id: 'inputs',
  label: 'Collect variable inputs',
  detail: 'Overtime, commission and expense claims imported from timesheets.',
  owner: 'e-1005',
  state: 'done' as const
},
{
  id: 'review',
  label: 'People Ops review',
  detail: 'Two salary changes and one new starter pro-rated for a 28 August start.',
  owner: 'e-1005',
  state: 'done' as const
},
{
  id: 'finance',
  label: 'Finance verification',
  detail: 'Three exceptions still open — see the flagged rows below.',
  owner: 'e-1007',
  state: 'current' as const
},
{
  id: 'release',
  label: 'Release to bank',
  detail: 'SEPA batch submitted 2 working days before the pay date.',
  owner: 'e-1007',
  state: 'todo' as const
}];


export const augustPayslips: Payslip[] = [
{ employeeId: 'e-1001', runId: 'pr-2608', base: 10_666, bonus: 0, overtime: 0, tax: 3_946, benefits: 412, net: 6_308 },
{ employeeId: 'e-1002', runId: 'pr-2608', base: 8_000, bonus: 500, overtime: 240, tax: 3_128, benefits: 380, net: 5_232 },
{ employeeId: 'e-1003', runId: 'pr-2608', base: 6_500, bonus: 0, overtime: 0, tax: 2_405, benefits: 340, net: 3_755 },
{ employeeId: 'e-1004', runId: 'pr-2608', base: 4_141, bonus: 0, overtime: 0, tax: 1_242, benefits: 290, net: 2_609 },
{ employeeId: 'e-1005', runId: 'pr-2608', base: 7_333, bonus: 0, overtime: 0, tax: 2_713, benefits: 360, net: 4_260 },
{ employeeId: 'e-1006', runId: 'pr-2608', base: 9_833, bonus: 1_200, overtime: 0, tax: 4_082, benefits: 400, net: 6_551 },
{ employeeId: 'e-1007', runId: 'pr-2608', base: 8_500, bonus: 0, overtime: 0, tax: 3_145, benefits: 372, net: 4_983 },
{ employeeId: 'e-1008', runId: 'pr-2608', base: 5_666, bonus: 3_400, overtime: 0, tax: 3_351, benefits: 320, net: 5_395 },
{ employeeId: 'e-1009', runId: 'pr-2608', base: 5_333, bonus: 0, overtime: 180, tax: 2_040, benefits: 310, net: 3_163 },
{ employeeId: 'e-1010', runId: 'pr-2608', base: 4_916, bonus: 0, overtime: 0, tax: 1_474, benefits: 0, net: 3_442 },
{ employeeId: 'e-1011', runId: 'pr-2608', base: 2_200, bonus: 0, overtime: 0, tax: 704, benefits: 180, net: 1_316 },
{ employeeId: 'e-1012', runId: 'pr-2608', base: 11_833, bonus: 4_200, overtime: 0, tax: 5_932, benefits: 420, net: 9_681 },
{ employeeId: 'e-1013', runId: 'pr-2608', base: 6_166, bonus: 0, overtime: 0, tax: 2_281, benefits: 330, net: 3_555 },
{ employeeId: 'e-1014', runId: 'pr-2608', base: 5_500, bonus: 0, overtime: 320, tax: 2_153, benefits: 315, net: 3_352 },
{ employeeId: 'e-1015', runId: 'pr-2608', base: 2_333, bonus: 0, overtime: 0, tax: 583, benefits: 120, net: 1_630 },
{ employeeId: 'e-1016', runId: 'pr-2608', base: 4_333, bonus: 0, overtime: 0, tax: 1_603, benefits: 300, net: 2_430 }];


/** Rows Finance has flagged and still needs to clear. */
export const payrollExceptions = [
{
  employeeId: 'e-1008',
  label: 'Commission above plan cap',
  detail: 'Q3 commission of €3,400 exceeds the €3,000 monthly cap. Needs VP Revenue sign-off.',
  severity: 'high' as const
},
{
  employeeId: 'e-1010',
  label: 'Missing benefits enrolment',
  detail: 'Contractor has no pension line. Confirm this is intentional before release.',
  severity: 'medium' as const
},
{
  employeeId: 'e-1016',
  label: 'Final settlement pending',
  detail: 'Leaver on 30 September. Untaken leave payout not yet calculated.',
  severity: 'medium' as const
}];


export const payrollCostByDepartment = [
{ department: 'Engineering', cost: 30_307 },
{ department: 'Sales', cost: 25_099 },
{ department: 'Design', cost: 17_533 },
{ department: 'Finance', cost: 13_416 },
{ department: 'People Ops', cost: 9_666 },
{ department: 'Customer Success', cost: 9_846 },
{ department: 'Marketing', cost: 8_366 }];