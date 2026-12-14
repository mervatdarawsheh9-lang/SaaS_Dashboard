/** Positions the company cannot afford to leave vacant, with the current incumbent. */
export interface KeyPosition {
  positionId: string;
  incumbentId: string;
  criticality: 'Critical' | 'Important' | 'Monitor';
  reason: string;
}

export const keyPositions: KeyPosition[] = [
{
  positionId: 'pos-eng-head',
  incumbentId: 'e-1001',
  criticality: 'Critical',
  reason: 'Single owner of the reliability roadmap and the engineering hiring loop.'
},
{
  positionId: 'pos-fe-senior',
  incumbentId: 'e-1017',
  criticality: 'Critical',
  reason: 'Only technical lead for the web platform across all three branches.'
},
{
  positionId: 'pos-vp-revenue',
  incumbentId: 'e-1012',
  criticality: 'Critical',
  reason: 'Owns both Sales and Customer Success plus the commission plan.'
},
{
  positionId: 'pos-design-director',
  incumbentId: 'e-1006',
  criticality: 'Important',
  reason: 'Brand refresh and design operating model depend on this role.'
},
{
  positionId: 'pos-people-lead',
  incumbentId: 'e-1005',
  criticality: 'Critical',
  reason: 'Sole payroll co-signer on the People Ops side.'
},
{
  positionId: 'pos-controller',
  incumbentId: 'e-1007',
  criticality: 'Important',
  reason: 'Monthly close and the second payroll signature.'
},
{
  positionId: 'pos-csm',
  incumbentId: 'e-1009',
  criticality: 'Important',
  reason: 'Holds the top twenty accounts by ARR.'
},
{
  positionId: 'pos-marketing-manager',
  incumbentId: 'e-1013',
  criticality: 'Monitor',
  reason: 'Underperforming against target — bench strength matters here.'
}];