import type { Employee } from '../types/hr';

export const departments = [
'Engineering',
'Design',
'People Ops',
'Finance',
'Sales',
'Customer Success',
'Marketing'] as
const;

/** The company operates three branches plus a small remote population. */
export const locations = ['Irbid', 'Dubai', 'Riyadh', 'Remote'] as const;

export const employees: Employee[] = [
{
  id: 'e-1001', employeeCode: 'MP-1001', firstName: 'Amara', lastName: 'Osei',
  email: 'amara.osei@northwind.co', phone: '+964 750 214 8811', avatar: '', gender: 'Female',
  jobTitle: 'Head of Engineering', department: 'Engineering', managerId: null,
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2019-03-04', salary: 128000, currency: 'USD', tenureYears: 7.5,
  attendanceRate: 97, leaveBalance: 12.5, performanceScore: 4.6, absenceDays: 2, leaveTakenDays: 12,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2023-02-01',
  engagementScore: 4.5, leadershipScore: 4.7, workStyle: 'Collaborative', availability: 'Committed',
  interests: ['Platform strategy', 'Mentoring'],
  skills: ['Platform architecture', 'Hiring', 'Coaching', 'Go', 'Incident response'],
  skillLevels: { 'Platform architecture': 92, Hiring: 88, Coaching: 90, Go: 78, 'Incident response': 86, 'People management': 90 },
  emergencyContact: { name: 'Kwame Osei', relationship: 'Spouse', phone: '+964 750 118 2240' },
  bio: 'Leads three platform teams and owns the reliability roadmap. Joined as a backend engineer and has run the engineering hiring loop since 2021.'
},
{
  id: 'e-1002', employeeCode: 'MP-1002', firstName: 'Jonas', lastName: 'Berg',
  email: 'jonas.berg@northwind.co', phone: '+971 50 228 4410', avatar: '', gender: 'Male',
  jobTitle: 'Senior Backend Engineer', department: 'Engineering', managerId: 'e-1001',
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Full-time', status: 'Active',
  startDate: '2021-09-13', salary: 96000, currency: 'USD', tenureYears: 4.9,
  attendanceRate: 94, leaveBalance: 8, performanceScore: 4.2, absenceDays: 4, leaveTakenDays: 17,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2024-03-01',
  engagementScore: 4.0, leadershipScore: 3.6, workStyle: 'Independent', availability: 'Open to move',
  interests: ['Distributed systems', 'Developer experience'],
  skills: ['Go', 'PostgreSQL', 'Kubernetes', 'Observability'],
  skillLevels: { Go: 90, PostgreSQL: 88, Kubernetes: 82, Observability: 80, 'Incident response': 72, 'People management': 45 },
  emergencyContact: { name: 'Elin Berg', relationship: 'Sister', phone: '+971 50 771 3390' },
  bio: 'Owns the billing service and the migration off the legacy ledger. Mentors two junior engineers.'
},
{
  id: 'e-1003', employeeCode: 'MP-1003', firstName: 'Priya', lastName: 'Raman',
  email: 'priya.raman@northwind.co', phone: '+966 55 118 2440', avatar: '', gender: 'Female',
  jobTitle: 'Product Designer', department: 'Design', managerId: 'e-1006',
  location: 'Riyadh', branchId: 'br-riyadh', employmentType: 'Full-time', status: 'Active',
  startDate: '2022-01-10', salary: 78000, currency: 'USD', tenureYears: 4.6,
  attendanceRate: 96, leaveBalance: 15, performanceScore: 4.4, absenceDays: 3, leaveTakenDays: 10,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2024-07-01',
  engagementScore: 4.4, leadershipScore: 3.9, workStyle: 'Collaborative', availability: 'Open to move',
  interests: ['Design systems', 'Accessibility', 'Team leadership'],
  skills: ['Design systems', 'Prototyping', 'User research', 'Accessibility'],
  skillLevels: { 'Design systems': 92, Prototyping: 88, 'User research': 84, Accessibility: 78, Communication: 82, 'People management': 58 },
  emergencyContact: { name: 'Anil Raman', relationship: 'Father', phone: '+966 55 990 1187' },
  bio: 'Design lead for the onboarding surface. Runs the fortnightly critique and maintains the component library.'
},
{
  id: 'e-1004', employeeCode: 'MP-1004', firstName: 'Tomás', lastName: 'Ferreira',
  email: 'tomas.ferreira@northwind.co', phone: '+966 55 447 0060', avatar: '', gender: 'Male',
  jobTitle: 'Frontend Engineer', department: 'Engineering', managerId: 'e-1001',
  location: 'Riyadh', branchId: 'br-riyadh', employmentType: 'Full-time', status: 'On leave',
  startDate: '2023-04-03', salary: 71000, currency: 'USD', tenureYears: 3.4,
  attendanceRate: 91, leaveBalance: 2.5, performanceScore: 3.9, absenceDays: 5, leaveTakenDays: 42,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: null,
  engagementScore: 3.6, leadershipScore: 3.0, workStyle: 'Structured', availability: 'Limited',
  interests: ['Web performance', 'Design systems'],
  skills: ['TypeScript', 'React', 'Testing', 'Web performance'],
  skillLevels: { TypeScript: 86, React: 88, Testing: 74, 'Web performance': 80, Accessibility: 62, Git: 84 },
  emergencyContact: { name: 'Marta Ferreira', relationship: 'Spouse', phone: '+966 55 220 4415' },
  bio: 'On parental leave until October. Owns the design-system implementation in the web app.'
},
{
  id: 'e-1005', employeeCode: 'MP-1005', firstName: 'Hannah', lastName: 'Weiss',
  email: 'hannah.weiss@northwind.co', phone: '+964 750 889 0231', avatar: '', gender: 'Female',
  jobTitle: 'People Operations Lead', department: 'People Ops', managerId: null,
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2020-06-15', salary: 88000, currency: 'USD', tenureYears: 6.2,
  attendanceRate: 98, leaveBalance: 10, performanceScore: 4.5, absenceDays: 1, leaveTakenDays: 15,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2023-06-01',
  engagementScore: 4.6, leadershipScore: 4.5, workStyle: 'Structured', availability: 'Committed',
  interests: ['Employer brand', 'Compensation design'],
  skills: ['Employment law', 'Compensation', 'Onboarding', 'HRIS'],
  skillLevels: { 'Employment law': 90, Compensation: 86, Onboarding: 92, HRIS: 84, 'People management': 88, Communication: 88 },
  emergencyContact: { name: 'Lukas Weiss', relationship: 'Spouse', phone: '+964 750 441 7782' },
  bio: 'Owns the whole employee lifecycle from offer to offboarding, plus payroll sign-off with Finance.'
},
{
  id: 'e-1006', employeeCode: 'MP-1006', firstName: 'Marcus', lastName: 'Idowu',
  email: 'marcus.idowu@northwind.co', phone: '+971 50 552 1180', avatar: '', gender: 'Male',
  jobTitle: 'Design Director', department: 'Design', managerId: null,
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Full-time', status: 'Active',
  startDate: '2018-11-05', salary: 118000, currency: 'USD', tenureYears: 7.8,
  attendanceRate: 95, leaveBalance: 6, performanceScore: 4.3, absenceDays: 3, leaveTakenDays: 19,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2022-01-01',
  engagementScore: 3.9, leadershipScore: 4.4, workStyle: 'Adaptive', availability: 'Committed',
  interests: ['Brand', 'Design operations'],
  skills: ['Brand', 'Team leadership', 'Design ops', 'Motion'],
  skillLevels: { Brand: 90, 'Team leadership': 88, 'Design ops': 82, Motion: 74, 'People management': 86, 'Design systems': 78 },
  emergencyContact: { name: 'Ada Idowu', relationship: 'Spouse', phone: '+971 50 118 9932' },
  bio: 'Built the design team from two to nine. Currently focused on the brand refresh and design ops.'
},
{
  id: 'e-1007', employeeCode: 'MP-1007', firstName: 'Sofia', lastName: 'Lindqvist',
  email: 'sofia.lindqvist@northwind.co', phone: '+964 750 410 2287', avatar: '', gender: 'Female',
  jobTitle: 'Financial Controller', department: 'Finance', managerId: null,
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2021-02-01', salary: 102000, currency: 'USD', tenureYears: 5.6,
  attendanceRate: 99, leaveBalance: 18, performanceScore: 4.1, absenceDays: 0, leaveTakenDays: 7,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2023-09-01',
  engagementScore: 4.1, leadershipScore: 4.0, workStyle: 'Structured', availability: 'Committed',
  interests: ['Forecasting', 'Automation'],
  skills: ['IFRS', 'Payroll', 'Forecasting', 'Audit'],
  skillLevels: { IFRS: 92, Payroll: 90, Forecasting: 84, Audit: 88, 'SQL & reporting': 76, 'People management': 70 },
  emergencyContact: { name: 'Erik Lindqvist', relationship: 'Brother', phone: '+964 750 662 1108' },
  bio: 'Runs monthly close and co-signs every payroll run. Building out the headcount forecasting model.'
},
{
  id: 'e-1008', employeeCode: 'MP-1008', firstName: 'Dev', lastName: 'Chatterjee',
  email: 'dev.chatterjee@northwind.co', phone: '+964 750 339 1774', avatar: '', gender: 'Male',
  jobTitle: 'Account Executive', department: 'Sales', managerId: 'e-1012',
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2024-01-08', salary: 68000, currency: 'USD', tenureYears: 2.6,
  attendanceRate: 89, leaveBalance: 4, performanceScore: 4.0, absenceDays: 9, leaveTakenDays: 21,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: null,
  engagementScore: 3.4, leadershipScore: 3.2, workStyle: 'Independent', availability: 'Open to move',
  interests: ['Enterprise sales', 'Partnerships'],
  skills: ['Enterprise sales', 'Negotiation', 'Forecasting'],
  skillLevels: { 'Enterprise sales': 84, Negotiation: 80, Forecasting: 66, 'Enterprise negotiation': 78, Communication: 76, CRM: 58 },
  emergencyContact: { name: 'Meera Chatterjee', relationship: 'Mother', phone: '+964 750 887 2213' },
  bio: 'Closed the two largest logos of the year. Now covering the Gulf mid-market segment.'
},
{
  id: 'e-1009', employeeCode: 'MP-1009', firstName: 'Nora', lastName: 'Haddad',
  email: 'nora.haddad@northwind.co', phone: '+966 55 118 5520', avatar: '', gender: 'Female',
  jobTitle: 'Customer Success Manager', department: 'Customer Success', managerId: 'e-1012',
  location: 'Riyadh', branchId: 'br-riyadh', employmentType: 'Full-time', status: 'Active',
  startDate: '2022-08-22', salary: 64000, currency: 'USD', tenureYears: 4.0,
  attendanceRate: 93, leaveBalance: 9.5, performanceScore: 4.2, absenceDays: 4, leaveTakenDays: 14,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2024-09-01',
  engagementScore: 4.2, leadershipScore: 4.1, workStyle: 'Collaborative', availability: 'Open to move',
  interests: ['Team leadership', 'Customer research'],
  skills: ['Onboarding', 'Escalation handling', 'QBRs', 'SQL'],
  skillLevels: { Onboarding: 86, 'Escalation handling': 88, QBRs: 82, 'SQL & reporting': 64, 'People management': 72, Communication: 86 },
  emergencyContact: { name: 'Sami Haddad', relationship: 'Spouse', phone: '+966 55 220 7741' },
  bio: 'Manages the top twenty accounts by ARR and runs the quarterly health review process.'
},
{
  id: 'e-1010', employeeCode: 'MP-1010', firstName: 'Elias', lastName: 'Novak',
  email: 'elias.novak@northwind.co', phone: '+971 50 447 1003', avatar: '', gender: 'Male',
  jobTitle: 'Data Analyst', department: 'Finance', managerId: 'e-1007',
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Contract', status: 'Probation',
  startDate: '2026-06-01', salary: 59000, currency: 'USD', tenureYears: 0.2,
  attendanceRate: 100, leaveBalance: 1.5, performanceScore: 3.6, absenceDays: 0, leaveTakenDays: 0,
  contractEndDate: '2026-12-01', probationEndDate: '2026-09-18', lastPromotionDate: null,
  engagementScore: 3.8, leadershipScore: 2.8, workStyle: 'Independent', availability: 'Limited',
  interests: ['Analytics engineering'],
  skills: ['SQL', 'dbt', 'Looker', 'Python'],
  skillLevels: { 'SQL & reporting': 88, dbt: 80, Looker: 76, Python: 82, Forecasting: 58, Communication: 62 },
  emergencyContact: { name: 'Petra Novak', relationship: 'Spouse', phone: '+971 50 662 3341' },
  bio: 'Six-month contract to rebuild the revenue reporting layer. Probation review due in September.'
},
{
  id: 'e-1011', employeeCode: 'MP-1011', firstName: 'Iris', lastName: 'Kowalski',
  email: 'iris.kowalski@northwind.co', phone: '+966 55 228 7551', avatar: '', gender: 'Female',
  jobTitle: 'Content Designer', department: 'Marketing', managerId: 'e-1013',
  location: 'Remote', branchId: 'br-riyadh', employmentType: 'Part-time', status: 'Active',
  startDate: '2023-10-16', salary: 44000, currency: 'USD', tenureYears: 2.9,
  attendanceRate: 92, leaveBalance: 7, performanceScore: 4.0, absenceDays: 3, leaveTakenDays: 9,
  contractEndDate: '2026-10-15', probationEndDate: null, lastPromotionDate: null,
  engagementScore: 3.7, leadershipScore: 3.1, workStyle: 'Independent', availability: 'Limited',
  interests: ['Content strategy', 'Accessibility'],
  skills: ['UX writing', 'Content strategy', 'SEO'],
  skillLevels: { 'UX writing': 88, 'Content strategy': 84, SEO: 72, Communication: 86, Accessibility: 66, Brand: 62 },
  emergencyContact: { name: 'Piotr Kowalski', relationship: 'Spouse', phone: '+966 55 771 0093' },
  bio: 'Three days a week. Owns product copy standards and the help-centre rewrite.'
},
{
  id: 'e-1012', employeeCode: 'MP-1012', firstName: 'Ruben', lastName: 'Diallo',
  email: 'ruben.diallo@northwind.co', phone: '+964 750 551 2889', avatar: '', gender: 'Male',
  jobTitle: 'VP Revenue', department: 'Sales', managerId: null,
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2020-01-20', salary: 142000, currency: 'USD', tenureYears: 6.6,
  attendanceRate: 90, leaveBalance: 21, performanceScore: 4.4, absenceDays: 6, leaveTakenDays: 4,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2022-07-01',
  engagementScore: 4.3, leadershipScore: 4.6, workStyle: 'Adaptive', availability: 'Committed',
  interests: ['Revenue operations', 'Coaching'],
  skills: ['Revenue operations', 'Coaching', 'Pricing', 'Partnerships'],
  skillLevels: { 'Revenue operations': 92, Coaching: 86, Pricing: 84, Partnerships: 88, 'People management': 90, 'Enterprise negotiation': 90 },
  emergencyContact: { name: 'Aïssa Diallo', relationship: 'Spouse', phone: '+964 750 118 4472' },
  bio: 'Oversees sales and customer success. Rebuilt the commission plan for the current fiscal year.'
},
{
  id: 'e-1013', employeeCode: 'MP-1013', firstName: 'Leah', lastName: 'Mendes',
  email: 'leah.mendes@northwind.co', phone: '+966 55 700 3441', avatar: '', gender: 'Female',
  jobTitle: 'Marketing Manager', department: 'Marketing', managerId: null,
  location: 'Riyadh', branchId: 'br-riyadh', employmentType: 'Full-time', status: 'Active',
  startDate: '2022-05-09', salary: 74000, currency: 'USD', tenureYears: 4.3,
  attendanceRate: 94, leaveBalance: 11, performanceScore: 3.8, absenceDays: 7, leaveTakenDays: 13,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2022-05-09',
  engagementScore: 3.1, leadershipScore: 3.7, workStyle: 'Adaptive', availability: 'Committed',
  interests: ['Demand generation', 'Analytics'],
  skills: ['Demand generation', 'Lifecycle marketing', 'Analytics'],
  skillLevels: { 'Demand generation': 82, 'Lifecycle marketing': 78, Analytics: 70, 'People management': 66, Brand: 72, Communication: 80 },
  emergencyContact: { name: 'Rafael Mendes', relationship: 'Brother', phone: '+966 55 441 2208' },
  bio: 'Runs demand generation across paid and lifecycle. Currently hiring a growth marketer.'
},
{
  id: 'e-1014', employeeCode: 'MP-1014', firstName: 'Kaito', lastName: 'Mori',
  email: 'kaito.mori@northwind.co', phone: '+971 50 221 0884', avatar: '', gender: 'Male',
  jobTitle: 'QA Engineer', department: 'Engineering', managerId: 'e-1001',
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Full-time', status: 'Active',
  startDate: '2023-02-27', salary: 66000, currency: 'USD', tenureYears: 3.5,
  attendanceRate: 96, leaveBalance: 13, performanceScore: 4.1, absenceDays: 2, leaveTakenDays: 8,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: null,
  engagementScore: 4.2, leadershipScore: 3.4, workStyle: 'Structured', availability: 'Open to move',
  interests: ['Accessibility', 'Automation'],
  skills: ['Playwright', 'Test strategy', 'CI/CD', 'Accessibility audits'],
  skillLevels: { Playwright: 90, 'Test strategy': 86, 'CI/CD': 78, Accessibility: 84, TypeScript: 74, Git: 86 },
  emergencyContact: { name: 'Yui Mori', relationship: 'Spouse', phone: '+971 50 993 1174' },
  bio: 'Owns the end-to-end suite and the release checklist. Cut flaky test rate from 12% to 3%.'
},
{
  id: 'e-1015', employeeCode: 'MP-1015', firstName: 'Yara', lastName: 'Bouhaddou',
  email: 'yara.bouhaddou@northwind.co', phone: '+964 750 774 1220', avatar: '', gender: 'Female',
  jobTitle: 'People Ops Coordinator', department: 'People Ops', managerId: 'e-1005',
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Intern', status: 'Probation',
  startDate: '2026-07-06', salary: 28000, currency: 'USD', tenureYears: 0.15,
  attendanceRate: 98, leaveBalance: 1, performanceScore: 3.5, absenceDays: 0, leaveTakenDays: 2,
  contractEndDate: '2027-07-05', probationEndDate: '2026-10-04', lastPromotionDate: null,
  engagementScore: 4.4, leadershipScore: 2.9, workStyle: 'Collaborative', availability: 'Limited',
  interests: ['HR analytics', 'Onboarding'],
  skills: ['Scheduling', 'HRIS data entry', 'Onboarding'],
  skillLevels: { Onboarding: 68, HRIS: 62, Scheduling: 80, Communication: 74, 'Employment law': 40, Compensation: 32 },
  emergencyContact: { name: 'Nadia Bouhaddou', relationship: 'Mother', phone: '+964 750 220 8817' },
  bio: 'Twelve-month internship supporting onboarding logistics and document compliance.'
},
{
  id: 'e-1016', employeeCode: 'MP-1016', firstName: 'Anders', lastName: 'Holm',
  email: 'anders.holm@northwind.co', phone: '+971 50 220 1180', avatar: '', gender: 'Male',
  jobTitle: 'Support Specialist', department: 'Customer Success', managerId: 'e-1009',
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Full-time', status: 'Offboarding',
  startDate: '2021-11-15', salary: 52000, currency: 'USD', tenureYears: 4.8,
  attendanceRate: 84, leaveBalance: 0, performanceScore: 3.2, absenceDays: 14, leaveTakenDays: 25,
  contractEndDate: '2026-09-30', probationEndDate: null, lastPromotionDate: null,
  engagementScore: 2.2, leadershipScore: 2.6, workStyle: 'Independent', availability: 'Limited',
  interests: ['Documentation'],
  skills: ['Zendesk', 'Troubleshooting', 'Documentation'],
  skillLevels: { Zendesk: 82, Troubleshooting: 78, Documentation: 74, 'Escalation handling': 66, Communication: 62, 'SQL & reporting': 30 },
  emergencyContact: { name: 'Ingrid Holm', relationship: 'Spouse', phone: '+971 50 118 6624' },
  bio: 'Last day 30 September. Handover of the escalation rota is in progress with Nora.'
},
{
  id: 'e-1017', employeeCode: 'MP-1017', firstName: 'Ahmad', lastName: 'Al-Rashid',
  email: 'ahmad.alrashid@northwind.co', phone: '+964 750 118 9040', avatar: '', gender: 'Male',
  jobTitle: 'Senior Frontend Engineer', department: 'Engineering', managerId: 'e-1001',
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2020-09-01', salary: 94000, currency: 'USD', tenureYears: 5.9,
  attendanceRate: 95, leaveBalance: 14, performanceScore: 4.5, absenceDays: 2, leaveTakenDays: 11,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2023-10-01',
  engagementScore: 4.3, leadershipScore: 4.2, workStyle: 'Collaborative', availability: 'Committed',
  interests: ['Team leadership', 'Design systems', 'Mentoring'],
  skills: ['React', 'TypeScript', 'Design systems', 'Git', 'Mentoring'],
  skillLevels: { React: 94, TypeScript: 92, 'Design systems': 84, Git: 90, Accessibility: 76, 'People management': 68, Communication: 84 },
  emergencyContact: { name: 'Layla Al-Rashid', relationship: 'Spouse', phone: '+964 750 220 1194' },
  bio: 'Technical lead for the web platform. Runs the frontend guild across all three branches.'
},
{
  id: 'e-1018', employeeCode: 'MP-1018', firstName: 'Sara', lastName: 'Haddadin',
  email: 'sara.haddadin@northwind.co', phone: '+971 50 664 2218', avatar: '', gender: 'Female',
  jobTitle: 'Frontend Engineer', department: 'Engineering', managerId: 'e-1017',
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Full-time', status: 'Active',
  startDate: '2022-11-14', salary: 76000, currency: 'USD', tenureYears: 3.8,
  attendanceRate: 97, leaveBalance: 12, performanceScore: 4.4, absenceDays: 1, leaveTakenDays: 9,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: '2025-01-01',
  engagementScore: 4.5, leadershipScore: 4.0, workStyle: 'Collaborative', availability: 'Open to move',
  interests: ['Team leadership', 'Web performance', 'Mentoring'],
  skills: ['React', 'JavaScript', 'CSS', 'Git', 'Testing'],
  skillLevels: { React: 88, JavaScript: 90, CSS: 86, HTML: 92, Git: 84, Communication: 78, 'People management': 56, TypeScript: 80 },
  emergencyContact: { name: 'Rana Haddadin', relationship: 'Sister', phone: '+971 50 118 3327' },
  bio: 'Strongest reviewer on the web team. Has been shadowing Ahmad on technical planning since January.'
},
{
  id: 'e-1019', employeeCode: 'MP-1019', firstName: 'Omar', lastName: 'Khalil',
  email: 'omar.khalil@northwind.co', phone: '+966 55 331 8802', avatar: '', gender: 'Male',
  jobTitle: 'Backend Engineer', department: 'Engineering', managerId: 'e-1002',
  location: 'Riyadh', branchId: 'br-riyadh', employmentType: 'Full-time', status: 'Active',
  startDate: '2023-06-19', salary: 72000, currency: 'USD', tenureYears: 3.2,
  attendanceRate: 92, leaveBalance: 6, performanceScore: 4.0, absenceDays: 5, leaveTakenDays: 16,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: null,
  engagementScore: 3.5, leadershipScore: 3.3, workStyle: 'Independent', availability: 'Open to move',
  interests: ['Distributed systems', 'Security'],
  skills: ['Go', 'PostgreSQL', 'Docker', 'Git'],
  skillLevels: { Go: 78, PostgreSQL: 80, Kubernetes: 62, Git: 82, Observability: 58, Communication: 66, 'People management': 38 },
  emergencyContact: { name: 'Huda Khalil', relationship: 'Mother', phone: '+966 55 118 4429' },
  bio: 'Works on the payments integration. Asked for a mentor to move towards platform work.'
},
{
  id: 'e-1020', employeeCode: 'MP-1020', firstName: 'Lina', lastName: 'Mansour',
  email: 'lina.mansour@northwind.co', phone: '+964 750 442 1873', avatar: '', gender: 'Female',
  jobTitle: 'Product Designer', department: 'Design', managerId: 'e-1006',
  location: 'Irbid', branchId: 'br-arbab', employmentType: 'Full-time', status: 'Active',
  startDate: '2024-02-05', salary: 68000, currency: 'USD', tenureYears: 2.6,
  attendanceRate: 94, leaveBalance: 10, performanceScore: 4.1, absenceDays: 3, leaveTakenDays: 12,
  contractEndDate: null, probationEndDate: null, lastPromotionDate: null,
  engagementScore: 4.0, leadershipScore: 3.5, workStyle: 'Adaptive', availability: 'Open to move',
  interests: ['Research', 'Accessibility'],
  skills: ['Prototyping', 'User research', 'Design systems'],
  skillLevels: { Prototyping: 82, 'User research': 86, 'Design systems': 70, Accessibility: 72, Communication: 80, 'People management': 44 },
  emergencyContact: { name: 'Zaid Mansour', relationship: 'Spouse', phone: '+964 750 118 7735' },
  bio: 'Leads research for the Gulf market. Strong candidate for the design ops role once it opens.'
},
{
  id: 'e-1021', employeeCode: 'MP-1021', firstName: 'Yousef', lastName: 'Al-Amin',
  email: 'yousef.alamin@northwind.co', phone: '+971 50 883 4419', avatar: '', gender: 'Male',
  jobTitle: 'Account Executive', department: 'Sales', managerId: 'e-1012',
  location: 'Dubai', branchId: 'br-dubai', employmentType: 'Full-time', status: 'Active',
  startDate: '2025-03-10', salary: 62000, currency: 'USD', tenureYears: 1.5,
  attendanceRate: 91, leaveBalance: 8, performanceScore: 3.7, absenceDays: 6, leaveTakenDays: 10,
  contractEndDate: '2026-09-20', probationEndDate: null, lastPromotionDate: null,
  engagementScore: 3.3, leadershipScore: 3.0, workStyle: 'Independent', availability: 'Open to move',
  interests: ['Enterprise sales'],
  skills: ['Enterprise sales', 'CRM', 'Negotiation'],
  skillLevels: { 'Enterprise sales': 72, CRM: 78, Negotiation: 68, 'Enterprise negotiation': 62, Communication: 74, Forecasting: 54 },
  emergencyContact: { name: 'Maha Al-Amin', relationship: 'Spouse', phone: '+971 50 220 9963' },
  bio: 'Covers UAE mid-market. Contract renewal due in September — performance conversation pending.'
},
{
  id: 'e-1022', employeeCode: 'MP-1022', firstName: 'Dana', lastName: 'Farhat',
  email: 'dana.farhat@northwind.co', phone: '+966 55 774 2019', avatar: '', gender: 'Female',
  jobTitle: 'Support Specialist', department: 'Customer Success', managerId: 'e-1009',
  location: 'Riyadh', branchId: 'br-riyadh', employmentType: 'Full-time', status: 'Probation',
  startDate: '2026-08-03', salary: 48000, currency: 'USD', tenureYears: 0.1,
  attendanceRate: 99, leaveBalance: 0.5, performanceScore: 3.4, absenceDays: 0, leaveTakenDays: 0,
  contractEndDate: null, probationEndDate: '2026-11-01', lastPromotionDate: null,
  engagementScore: 4.1, leadershipScore: 2.7, workStyle: 'Collaborative', availability: 'Limited',
  interests: ['Customer research'],
  skills: ['Zendesk', 'Troubleshooting', 'Arabic support'],
  skillLevels: { Zendesk: 64, Troubleshooting: 60, 'Escalation handling': 48, Communication: 80, Documentation: 56, QBRs: 30 },
  emergencyContact: { name: 'Karim Farhat', relationship: 'Father', phone: '+966 55 118 7042' },
  bio: 'Joined in August to cover Arabic-language support across Riyadh and Irbid. Probation ends 1 November.'
}];


export function fullName(employee: Employee): string {
  return `${employee.firstName} ${employee.lastName}`;
}

export function findEmployee(id: string | undefined): Employee | undefined {
  if (!id) return undefined;
  return employees.find((employee) => employee.id === id);
}

export function employeeName(id: string | null | undefined): string {
  const match = findEmployee(id ?? undefined);
  return match ? fullName(match) : '—';
}

export function directReports(managerId: string): Employee[] {
  return employees.filter((employee) => employee.managerId === managerId);
}