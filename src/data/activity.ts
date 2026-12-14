import type { ActivityEntry } from '../types/hr';

/** Audit history that existed before this session. Newest first. */
export const seedActivity: ActivityEntry[] = [
{
  id: 'act-seed-1', action: 'Employee created', employeeId: 'e-1022', actorId: 'e-1005',
  at: '2026-08-03T07:45:00.000Z', field: null, oldValue: null, newValue: 'Dana Farhat · Support Specialist'
},
{
  id: 'act-seed-2', action: 'Document uploaded', employeeId: 'e-1015', actorId: 'e-1015',
  at: '2026-08-27T14:40:00.000Z', field: 'Internship agreement', oldValue: null, newValue: 'Signed copy (196 KB)'
},
{
  id: 'act-seed-3', action: 'Status changed', employeeId: 'e-1016', actorId: 'e-1005',
  at: '2026-08-18T09:12:00.000Z', field: 'status', oldValue: 'Active', newValue: 'Offboarding'
},
{
  id: 'act-seed-4', action: 'Salary changed', employeeId: 'e-1003', actorId: 'e-1005',
  at: '2026-08-01T10:05:00.000Z', field: 'salary', oldValue: '64,000', newValue: '78,000'
},
{
  id: 'act-seed-5', action: 'Performance review started', employeeId: 'e-1013', actorId: 'e-1012',
  at: '2026-08-15T08:30:00.000Z', field: 'H2 2026', oldValue: 'Not started', newValue: 'Manager review'
},
{
  id: 'act-seed-6', action: 'Manager changed', employeeId: 'e-1018', actorId: 'e-1001',
  at: '2026-06-02T11:20:00.000Z', field: 'managerId', oldValue: 'Amara Osei', newValue: 'Ahmad Al-Rashid'
},
{
  id: 'act-seed-7', action: 'Employee transferred', employeeId: 'e-1008', actorId: 'e-1005',
  at: '2025-04-01T09:00:00.000Z', field: 'department', oldValue: 'Customer Success', newValue: 'Sales'
},
{
  id: 'act-seed-8', action: 'Employee promoted', employeeId: 'e-1018', actorId: 'e-1017',
  at: '2025-01-01T09:00:00.000Z', field: 'jobTitle', oldValue: 'Junior Frontend Engineer', newValue: 'Frontend Engineer'
},
{
  id: 'act-seed-9', action: 'Training assigned', employeeId: 'e-1017', actorId: 'e-1005',
  at: '2026-04-12T13:15:00.000Z', field: 'course', oldValue: null, newValue: 'First-time manager foundations'
},
{
  id: 'act-seed-10', action: 'Department changed', employeeId: 'e-1011', actorId: 'e-1005',
  at: '2025-02-01T09:00:00.000Z', field: 'department', oldValue: 'Design', newValue: 'Marketing'
},
{
  id: 'act-seed-11', action: 'Note added', employeeId: 'e-1013', actorId: 'e-1012',
  at: '2026-08-12T14:05:00.000Z', field: 'notes', oldValue: null, newValue: 'Engagement has dropped noticeably since…'
},
{
  id: 'act-seed-12', action: 'Employee updated', employeeId: 'e-1021', actorId: 'e-1005',
  at: '2026-08-22T15:50:00.000Z', field: 'contractEndDate', oldValue: '2026-03-20', newValue: '2026-09-20'
}];