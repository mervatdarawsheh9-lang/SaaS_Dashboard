import type { LeaveRequest, LeaveStatus, LeaveType } from '../types/hr';
import type { BadgeTone } from '../components/ui/Badge';

export const leaveTypeMeta: Record<LeaveType, {tone: BadgeTone;swatch: string;}> = {
  Annual: { tone: 'accent', swatch: 'bg-accent' },
  Sick: { tone: 'rose', swatch: 'bg-rose' },
  Parental: { tone: 'clay', swatch: 'bg-clay' },
  Unpaid: { tone: 'neutral', swatch: 'bg-line-strong' },
  Study: { tone: 'slate', swatch: 'bg-slate' }
};

export const leaveStatusMeta: Record<LeaveStatus, {tone: BadgeTone;}> = {
  Pending: { tone: 'gold' },
  Approved: { tone: 'accent' },
  Declined: { tone: 'rose' },
  Cancelled: { tone: 'neutral' }
};

export const leaveRequests: LeaveRequest[] = [
{
  id: 'lv-2201',
  employeeId: 'e-1008',
  type: 'Annual',
  status: 'Pending',
  from: '2026-09-07',
  to: '2026-09-18',
  days: 10,
  reason: 'Family wedding in Pune, flights already booked.',
  submittedAt: '2026-08-26',
  approverId: 'e-1012'
},
{
  id: 'lv-2202',
  employeeId: 'e-1014',
  type: 'Study',
  status: 'Pending',
  from: '2026-09-01',
  to: '2026-09-03',
  days: 3,
  reason: 'Accessibility certification exam and prep days.',
  submittedAt: '2026-08-25',
  approverId: 'e-1001'
},
{
  id: 'lv-2203',
  employeeId: 'e-1011',
  type: 'Annual',
  status: 'Pending',
  from: '2026-10-12',
  to: '2026-10-16',
  days: 3,
  reason: 'Autumn break with the kids — part-time pro rata.',
  submittedAt: '2026-08-24',
  approverId: 'e-1013'
},
{
  id: 'lv-2204',
  employeeId: 'e-1010',
  type: 'Unpaid',
  status: 'Pending',
  from: '2026-09-22',
  to: '2026-09-23',
  days: 2,
  reason: 'Relocation admin — contract has no accrued balance yet.',
  submittedAt: '2026-08-27',
  approverId: 'e-1007'
},
{
  id: 'lv-2205',
  employeeId: 'e-1004',
  type: 'Parental',
  status: 'Approved',
  from: '2026-08-03',
  to: '2026-10-23',
  days: 60,
  reason: 'Statutory parental leave, second child.',
  submittedAt: '2026-06-11',
  approverId: 'e-1001'
},
{
  id: 'lv-2206',
  employeeId: 'e-1009',
  type: 'Sick',
  status: 'Approved',
  from: '2026-08-19',
  to: '2026-08-20',
  days: 2,
  reason: 'Reported by phone, no certificate required under two days.',
  submittedAt: '2026-08-19',
  approverId: 'e-1012'
},
{
  id: 'lv-2207',
  employeeId: 'e-1012',
  type: 'Annual',
  status: 'Approved',
  from: '2026-08-24',
  to: '2026-08-24',
  days: 1,
  reason: 'Personal appointment.',
  submittedAt: '2026-08-14',
  approverId: 'e-1005'
},
{
  id: 'lv-2208',
  employeeId: 'e-1013',
  type: 'Annual',
  status: 'Declined',
  from: '2026-09-14',
  to: '2026-09-25',
  days: 10,
  reason: 'Overlaps the product launch window — asked to reschedule to October.',
  submittedAt: '2026-08-18',
  approverId: 'e-1005'
},
{
  id: 'lv-2209',
  employeeId: 'e-1002',
  type: 'Annual',
  status: 'Approved',
  from: '2026-12-22',
  to: '2027-01-02',
  days: 8,
  reason: 'Winter break, booked early to secure coverage.',
  submittedAt: '2026-08-05',
  approverId: 'e-1001'
},
{
  id: 'lv-2210',
  employeeId: 'e-1015',
  type: 'Sick',
  status: 'Cancelled',
  from: '2026-08-11',
  to: '2026-08-12',
  days: 2,
  reason: 'Recovered overnight, withdrawn by employee.',
  submittedAt: '2026-08-11',
  approverId: 'e-1005'
}];


/** Company-wide balance snapshot used for the allowance summary. */
export const leaveLedger = [
{ type: 'Annual' as LeaveType, allowance: 25, taken: 14.2, booked: 4.6 },
{ type: 'Sick' as LeaveType, allowance: 10, taken: 2.8, booked: 0 },
{ type: 'Parental' as LeaveType, allowance: 60, taken: 18, booked: 42 },
{ type: 'Study' as LeaveType, allowance: 5, taken: 1.4, booked: 1.2 }];


/** Upcoming absences by week, used for the coverage strip. */
export const coverageForecast = [
{ label: 'Week of 31 Aug', out: 2, capacity: 16 },
{ label: 'Week of 7 Sep', out: 4, capacity: 16 },
{ label: 'Week of 14 Sep', out: 3, capacity: 16 },
{ label: 'Week of 21 Sep', out: 5, capacity: 16 },
{ label: 'Week of 28 Sep', out: 2, capacity: 16 }];