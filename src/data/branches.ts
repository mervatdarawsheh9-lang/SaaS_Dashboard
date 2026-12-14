import type { Branch } from '../types/hr';

export const branches: Branch[] = [
{
  id: 'br-arbab',
  city: 'Irbid',
  country: 'Jordan',
  label: 'Irbid — head office',
  timezone: 'GMT+3',
  isHeadquarters: true,
  openPositions: 3,
  addressLine: 'Tower 1, Central Business Park, Irbid',
  leadId: 'e-1005'
},
{
  id: 'br-dubai',
  city: 'Dubai',
  country: 'United Arab Emirates',
  label: 'Dubai — branch',
  timezone: 'GMT+4',
  isHeadquarters: false,
  openPositions: 2,
  addressLine: 'Level 14, Emaar Square, Downtown Dubai',
  leadId: 'e-1006'
},
{
  id: 'br-riyadh',
  city: 'Riyadh',
  country: 'Saudi Arabia',
  label: 'Riyadh — branch',
  timezone: 'GMT+3',
  isHeadquarters: false,
  openPositions: 2,
  addressLine: 'Olaya District, King Fahd Road, Riyadh',
  leadId: 'e-1013'
}];


export function branchLabel(branchId: string): string {
  return branches.find((branch) => branch.id === branchId)?.city ?? '—';
}

export function branchById(branchId: string): Branch | undefined {
  return branches.find((branch) => branch.id === branchId);
}