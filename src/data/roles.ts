import type { EmployeeProject, OpenRole, PositionProfile } from '../types/hr';

export const positions: PositionProfile[] = [
{
  id: 'pos-fe-senior',
  title: 'Senior Frontend Engineer',
  department: 'Engineering',
  seniority: 'Senior',
  requiredSkills: { React: 90, TypeScript: 85, HTML: 80, CSS: 80, Git: 80, Communication: 75, 'Design systems': 70 },
  minExperienceYears: 4,
  isKeyPosition: true
},
{
  id: 'pos-fe',
  title: 'Frontend Engineer',
  department: 'Engineering',
  seniority: 'Mid',
  requiredSkills: { React: 75, JavaScript: 80, HTML: 80, CSS: 75, Git: 70, Communication: 65 },
  minExperienceYears: 2,
  isKeyPosition: false
},
{
  id: 'pos-be',
  title: 'Backend Engineer',
  department: 'Engineering',
  seniority: 'Mid',
  requiredSkills: { Go: 75, PostgreSQL: 75, Kubernetes: 60, Observability: 60, Git: 70 },
  minExperienceYears: 2,
  isKeyPosition: false
},
{
  id: 'pos-be-senior',
  title: 'Senior Backend Engineer',
  department: 'Engineering',
  seniority: 'Senior',
  requiredSkills: { Go: 88, PostgreSQL: 85, Kubernetes: 78, Observability: 75, 'Incident response': 70 },
  minExperienceYears: 4,
  isKeyPosition: true
},
{
  id: 'pos-eng-head',
  title: 'Head of Engineering',
  department: 'Engineering',
  seniority: 'Executive',
  requiredSkills: {
    'Platform architecture': 85,
    'People management': 85,
    Hiring: 80,
    Coaching: 80,
    'Incident response': 75,
    Communication: 80
  },
  minExperienceYears: 6,
  isKeyPosition: true
},
{
  id: 'pos-qa',
  title: 'QA Engineer',
  department: 'Engineering',
  seniority: 'Mid',
  requiredSkills: { Playwright: 75, 'Test strategy': 75, 'CI/CD': 65, Accessibility: 60, Git: 70 },
  minExperienceYears: 2,
  isKeyPosition: false
},
{
  id: 'pos-designer',
  title: 'Product Designer',
  department: 'Design',
  seniority: 'Mid',
  requiredSkills: { Prototyping: 80, 'User research': 78, 'Design systems': 70, Accessibility: 65, Communication: 75 },
  minExperienceYears: 2,
  isKeyPosition: false
},
{
  id: 'pos-design-director',
  title: 'Design Director',
  department: 'Design',
  seniority: 'Executive',
  requiredSkills: { Brand: 85, 'Team leadership': 85, 'Design ops': 78, 'People management': 82, 'Design systems': 75 },
  minExperienceYears: 6,
  isKeyPosition: true
},
{
  id: 'pos-design-ops',
  title: 'Design Ops Manager',
  department: 'Design',
  seniority: 'Lead',
  requiredSkills: { 'Design ops': 78, 'Design systems': 78, 'People management': 70, Communication: 80, Accessibility: 65 },
  minExperienceYears: 3,
  isKeyPosition: false
},
{
  id: 'pos-ae',
  title: 'Account Executive',
  department: 'Sales',
  seniority: 'Mid',
  requiredSkills: { 'Enterprise sales': 78, Negotiation: 75, CRM: 70, Communication: 75, Forecasting: 60 },
  minExperienceYears: 2,
  isKeyPosition: false
},
{
  id: 'pos-vp-revenue',
  title: 'VP Revenue',
  department: 'Sales',
  seniority: 'Executive',
  requiredSkills: {
    'Revenue operations': 85,
    'Enterprise negotiation': 85,
    Coaching: 80,
    Pricing: 78,
    'People management': 85
  },
  minExperienceYears: 6,
  isKeyPosition: true
},
{
  id: 'pos-csm',
  title: 'Customer Success Manager',
  department: 'Customer Success',
  seniority: 'Mid',
  requiredSkills: { Onboarding: 78, 'Escalation handling': 80, QBRs: 75, Communication: 80, 'SQL & reporting': 55 },
  minExperienceYears: 2,
  isKeyPosition: true
},
{
  id: 'pos-support',
  title: 'Support Specialist',
  department: 'Customer Success',
  seniority: 'Junior',
  requiredSkills: { Zendesk: 70, Troubleshooting: 70, 'Escalation handling': 60, Communication: 75, Documentation: 60 },
  minExperienceYears: 1,
  isKeyPosition: false
},
{
  id: 'pos-people-lead',
  title: 'People Operations Lead',
  department: 'People Ops',
  seniority: 'Lead',
  requiredSkills: { 'Employment law': 85, Compensation: 80, Onboarding: 85, HRIS: 78, 'People management': 80 },
  minExperienceYears: 5,
  isKeyPosition: true
},
{
  id: 'pos-people-coord',
  title: 'People Ops Coordinator',
  department: 'People Ops',
  seniority: 'Junior',
  requiredSkills: { Onboarding: 65, HRIS: 60, Scheduling: 70, Communication: 70 },
  minExperienceYears: 0,
  isKeyPosition: false
},
{
  id: 'pos-controller',
  title: 'Financial Controller',
  department: 'Finance',
  seniority: 'Lead',
  requiredSkills: { IFRS: 88, Payroll: 85, Audit: 82, Forecasting: 78, 'People management': 65 },
  minExperienceYears: 5,
  isKeyPosition: true
},
{
  id: 'pos-analyst',
  title: 'Data Analyst',
  department: 'Finance',
  seniority: 'Mid',
  requiredSkills: { 'SQL & reporting': 80, dbt: 70, Python: 70, Forecasting: 60, Communication: 65 },
  minExperienceYears: 1,
  isKeyPosition: false
},
{
  id: 'pos-marketing-manager',
  title: 'Marketing Manager',
  department: 'Marketing',
  seniority: 'Lead',
  requiredSkills: { 'Demand generation': 80, 'Lifecycle marketing': 75, Analytics: 72, Brand: 70, 'People management': 70 },
  minExperienceYears: 4,
  isKeyPosition: true
},
{
  id: 'pos-content',
  title: 'Content Designer',
  department: 'Marketing',
  seniority: 'Mid',
  requiredSkills: { 'UX writing': 80, 'Content strategy': 75, SEO: 65, Communication: 80 },
  minExperienceYears: 2,
  isKeyPosition: false
},
{
  id: 'pos-growth',
  title: 'Growth Marketer',
  department: 'Marketing',
  seniority: 'Mid',
  requiredSkills: { 'Demand generation': 75, Analytics: 75, SEO: 70, 'Lifecycle marketing': 70, Communication: 65 },
  minExperienceYears: 2,
  isKeyPosition: false
}];


export function findPosition(id: string | undefined | null): PositionProfile | undefined {
  if (!id) return undefined;
  return positions.find((position) => position.id === id);
}

/** Resolves the position profile that matches an employee's current job title. */
export function positionForTitle(title: string): PositionProfile | undefined {
  return positions.find((position) => position.title.toLowerCase() === title.toLowerCase());
}

export const openRoles: OpenRole[] = [
{
  id: 'or-1',
  positionId: 'pos-be-senior',
  branchId: 'br-arbab',
  stage: 'Onsite',
  candidates: 3,
  daysOpen: 41,
  hiringManagerId: 'e-1001',
  type: 'Position',
  summary: 'Platform ownership for the payments domain, including on-call leadership.'
},
{
  id: 'or-2',
  positionId: 'pos-design-ops',
  branchId: 'br-dubai',
  stage: 'Screening',
  candidates: 8,
  daysOpen: 63,
  hiringManagerId: 'e-1006',
  type: 'Position',
  summary: 'Own the design system operating model across the three branches.'
},
{
  id: 'or-3',
  positionId: 'pos-growth',
  branchId: 'br-riyadh',
  stage: 'Offer out',
  candidates: 1,
  daysOpen: 29,
  hiringManagerId: 'e-1013',
  type: 'Position',
  summary: 'Paid and lifecycle growth for the Saudi market.'
},
{
  id: 'or-4',
  positionId: 'pos-ae',
  branchId: 'br-dubai',
  stage: 'Interviewing',
  candidates: 5,
  daysOpen: 18,
  hiringManagerId: 'e-1012',
  type: 'Position',
  summary: 'UAE mid-market coverage alongside Yousef.'
},
{
  id: 'or-5',
  positionId: 'pos-be',
  branchId: 'br-riyadh',
  stage: 'Sourcing',
  candidates: 12,
  daysOpen: 7,
  hiringManagerId: 'e-1002',
  type: 'Position',
  summary: 'Second backend engineer for the Riyadh delivery centre.'
},
{
  id: 'or-6',
  positionId: 'pos-fe-senior',
  branchId: 'br-arbab',
  stage: 'Sourcing',
  candidates: 0,
  daysOpen: 3,
  hiringManagerId: 'e-1017',
  type: 'Project',
  summary: 'Six-month internal secondment to lead the customer portal rebuild.'
}];


export const projects: EmployeeProject[] = [
{
  id: 'prj-portal',
  name: 'Customer portal rebuild',
  role: 'Delivery team',
  from: '2026-05-04',
  to: null,
  status: 'Active',
  memberIds: ['e-1017', 'e-1018', 'e-1003', 'e-1014']
},
{
  id: 'prj-ledger',
  name: 'Ledger migration',
  role: 'Platform team',
  from: '2026-02-02',
  to: null,
  status: 'Active',
  memberIds: ['e-1002', 'e-1019', 'e-1001']
},
{
  id: 'prj-brand',
  name: 'Brand refresh',
  role: 'Brand squad',
  from: '2026-01-12',
  to: '2026-07-31',
  status: 'Completed',
  memberIds: ['e-1006', 'e-1020', 'e-1011']
},
{
  id: 'prj-gulf',
  name: 'Gulf market expansion',
  role: 'Go-to-market pod',
  from: '2026-03-01',
  to: null,
  status: 'Active',
  memberIds: ['e-1012', 'e-1008', 'e-1021', 'e-1009', 'e-1013']
},
{
  id: 'prj-hris',
  name: 'HRIS consolidation',
  role: 'People Ops workstream',
  from: '2026-06-15',
  to: null,
  status: 'Paused',
  memberIds: ['e-1005', 'e-1015', 'e-1007']
}];


/** Informal mentor → mentee pairs, used by the relationship graph. */
export const mentorships: {mentorId: string;menteeId: string;focus: string;}[] = [
{ mentorId: 'e-1017', menteeId: 'e-1018', focus: 'Technical leadership' },
{ mentorId: 'e-1002', menteeId: 'e-1019', focus: 'Platform engineering' },
{ mentorId: 'e-1003', menteeId: 'e-1020', focus: 'Research practice' },
{ mentorId: 'e-1009', menteeId: 'e-1022', focus: 'Escalation handling' },
{ mentorId: 'e-1005', menteeId: 'e-1015', focus: 'People operations' },
{ mentorId: 'e-1012', menteeId: 'e-1021', focus: 'Enterprise selling' }];