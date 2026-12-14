import type { DocumentStatus, HrDocument } from '../types/hr';
import type { BadgeTone } from '../components/ui/Badge';

export const documentStatusMeta: Record<DocumentStatus, {tone: BadgeTone;}> = {
  Signed: { tone: 'accent' },
  'Awaiting signature': { tone: 'gold' },
  Expiring: { tone: 'clay' },
  Expired: { tone: 'rose' }
};

export const documentCategories = ['Contract', 'Policy', 'Certification', 'Identity', 'Review'] as const;

export const hrDocuments: HrDocument[] = [
{
  id: 'doc-401',
  name: 'Employment contract — Elias Novak',
  category: 'Contract',
  employeeId: 'e-1010',
  owner: 'People Ops',
  updatedAt: '2026-08-27',
  expiresAt: '2026-12-01',
  sizeKb: 284,
  status: 'Awaiting signature'
},
{
  id: 'doc-402',
  name: 'Internship agreement — Yara Bouhaddou',
  category: 'Contract',
  employeeId: 'e-1015',
  owner: 'People Ops',
  updatedAt: '2026-07-02',
  expiresAt: '2027-07-05',
  sizeKb: 196,
  status: 'Signed'
},
{
  id: 'doc-403',
  name: 'Right to work — Kaito Mori',
  category: 'Identity',
  employeeId: 'e-1014',
  owner: 'People Ops',
  updatedAt: '2026-02-14',
  expiresAt: '2026-09-30',
  sizeKb: 1_240,
  status: 'Expiring'
},
{
  id: 'doc-404',
  name: 'Accessibility certification — Kaito Mori',
  category: 'Certification',
  employeeId: 'e-1014',
  owner: 'Engineering',
  updatedAt: '2026-08-20',
  expiresAt: '2028-08-20',
  sizeKb: 512,
  status: 'Signed'
},
{
  id: 'doc-405',
  name: 'Remote work policy v4',
  category: 'Policy',
  employeeId: null,
  owner: 'People Ops',
  updatedAt: '2026-08-11',
  expiresAt: null,
  sizeKb: 340,
  status: 'Signed'
},
{
  id: 'doc-406',
  name: 'Information security handbook',
  category: 'Policy',
  employeeId: null,
  owner: 'Engineering',
  updatedAt: '2026-06-30',
  expiresAt: null,
  sizeKb: 890,
  status: 'Awaiting signature'
},
{
  id: 'doc-407',
  name: 'Offboarding checklist — Anders Holm',
  category: 'Contract',
  employeeId: 'e-1016',
  owner: 'People Ops',
  updatedAt: '2026-08-25',
  expiresAt: '2026-09-30',
  sizeKb: 118,
  status: 'Awaiting signature'
},
{
  id: 'doc-408',
  name: 'Passport copy — Dev Chatterjee',
  category: 'Identity',
  employeeId: 'e-1008',
  owner: 'People Ops',
  updatedAt: '2024-01-05',
  expiresAt: '2026-08-01',
  sizeKb: 2_100,
  status: 'Expired'
},
{
  id: 'doc-409',
  name: 'H1 review summary — Engineering',
  category: 'Review',
  employeeId: null,
  owner: 'Engineering',
  updatedAt: '2026-07-18',
  expiresAt: null,
  sizeKb: 460,
  status: 'Signed'
},
{
  id: 'doc-410',
  name: 'Salary amendment — Priya Raman',
  category: 'Contract',
  employeeId: 'e-1003',
  owner: 'People Ops',
  updatedAt: '2026-08-01',
  expiresAt: null,
  sizeKb: 152,
  status: 'Signed'
},
{
  id: 'doc-411',
  name: 'First aid certificate — Hannah Weiss',
  category: 'Certification',
  employeeId: 'e-1005',
  owner: 'People Ops',
  updatedAt: '2023-09-14',
  expiresAt: '2026-09-14',
  sizeKb: 208,
  status: 'Expiring'
},
{
  id: 'doc-412',
  name: 'Commission plan FY26 — Sales',
  category: 'Policy',
  employeeId: null,
  owner: 'Finance',
  updatedAt: '2026-04-02',
  expiresAt: '2027-03-31',
  sizeKb: 372,
  status: 'Signed'
}];