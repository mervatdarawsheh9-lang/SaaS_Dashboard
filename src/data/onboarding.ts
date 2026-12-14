import type { OnboardingTask } from '../types/hr';

/** The standard checklist generated for every new hire. */
export const onboardingTemplate: OnboardingTask[] = [
{ id: 'ob-contract', label: 'Employment contract signed', owner: 'People Ops', priority: 'High', offsetDays: -3, note: 'Must be signed before the first day.' },
{ id: 'ob-documents', label: 'HR documents completed', owner: 'Employee', priority: 'High', offsetDays: 3, note: 'ID, bank details and tax forms.' },
{ id: 'ob-email', label: 'Company email created', owner: 'IT', priority: 'High', offsetDays: -1, note: 'Provisioned from the access profile.' },
{ id: 'ob-laptop', label: 'Laptop assigned', owner: 'IT', priority: 'High', offsetDays: -1, note: 'Shipped to the branch two days ahead.' },
{ id: 'ob-access', label: 'System access created', owner: 'IT', priority: 'High', offsetDays: 0, note: 'SSO group plus department tooling.' },
{ id: 'ob-badge', label: 'Office access provided', owner: 'Facilities', priority: 'Medium', offsetDays: 0, note: 'Badge issued at the branch reception.' },
{ id: 'ob-manager', label: 'Manager assigned', owner: 'People Ops', priority: 'High', offsetDays: -5, note: 'Needed for leave approval routing.' },
{ id: 'ob-department', label: 'Department and cost centre assigned', owner: 'People Ops', priority: 'High', offsetDays: -5, note: 'Drives payroll and reporting lines.' },
{ id: 'ob-orientation', label: 'Orientation session completed', owner: 'People Ops', priority: 'Medium', offsetDays: 2, note: 'Company, product and policy overview.' },
{ id: 'ob-welcome', label: 'Welcome meeting with the team', owner: 'Manager', priority: 'Medium', offsetDays: 1, note: 'Includes the buddy introduction.' },
{ id: 'ob-training', label: 'Mandatory training assigned', owner: 'People Ops', priority: 'High', offsetDays: 5, note: 'GDPR essentials and security awareness.' },
{ id: 'ob-policy', label: 'Policy acknowledgement completed', owner: 'Employee', priority: 'Medium', offsetDays: 10, note: 'Remote work and information security handbooks.' }];


/** Anyone who joined within the last four months gets an onboarding record. */
export const onboardingCohort = ['e-1010', 'e-1015', 'e-1022'];

/** Seeded progress. The store layers user changes on top of this. */
export const onboardingSeed: Record<string, string[]> = {
  'e-1010': ['ob-contract', 'ob-email', 'ob-laptop', 'ob-access', 'ob-manager', 'ob-department', 'ob-orientation', 'ob-welcome'],
  'e-1015': [
  'ob-contract',
  'ob-documents',
  'ob-email',
  'ob-laptop',
  'ob-access',
  'ob-badge',
  'ob-manager',
  'ob-department',
  'ob-orientation',
  'ob-welcome',
  'ob-training'],

  'e-1022': ['ob-contract', 'ob-email', 'ob-manager', 'ob-department']
};

export const onboardingBuddy: Record<string, string> = {
  'e-1010': 'e-1007',
  'e-1015': 'e-1005',
  'e-1022': 'e-1009'
};