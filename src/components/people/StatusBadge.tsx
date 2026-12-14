import React from 'react';
import { Badge, type BadgeTone } from '../ui/Badge';
import type { EmployeeStatus } from '../../types/hr';

const tones: Record<EmployeeStatus, BadgeTone> = {
  Active: 'accent',
  'On leave': 'clay',
  Probation: 'gold',
  Offboarding: 'rose'
};

export function StatusBadge({ status }: {status: EmployeeStatus;}) {
  return (
    <Badge tone={tones[status]} dot>
      {status}
    </Badge>);

}