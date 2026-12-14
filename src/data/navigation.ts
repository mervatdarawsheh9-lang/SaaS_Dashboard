import type { ComponentType } from 'react';
import {
  ActivityIcon,
  BarChart3Icon,
  BellDotIcon,
  CalendarCheckIcon,
  ContactIcon,
  FileTextIcon,
  LinkedinIcon,
  FlaskConicalIcon,
  GaugeIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  MapPinnedIcon,
  NetworkIcon,
  PlaneTakeoffIcon,
  SettingsIcon,
  SproutIcon,
  TargetIcon,
  TimerIcon,
  UserPlusIcon,
  UsersIcon,
  WalletIcon } from
'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: ComponentType<{className?: string;}>;
  /** Small count shown on the right of the item when there is something waiting. */
  badge?: number;
  end?: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
{
  label: 'Overview',
  items: [
  { label: 'Dashboard', to: '/', icon: GaugeIcon, end: true },
  { label: 'Attention centre', to: '/attention', icon: BellDotIcon }]

},
{
  label: 'People',
  items: [
  { label: 'Employees', to: '/employees', icon: UsersIcon },
  { label: 'Org & relationships', to: '/org', icon: NetworkIcon },
  { label: 'Onboarding', to: '/onboarding', icon: UserPlusIcon },
  { label: 'Probation', to: '/probation', icon: TimerIcon }]

},
{
  label: 'Recruitment',
  items: [
  { label: 'LinkedIn recruitment', to: '/recruitment', icon: LinkedinIcon, end: true },
  { label: 'Candidates', to: '/recruitment/candidates', icon: ContactIcon }]

},
{
  label: 'Time',
  items: [
  { label: 'Attendance', to: '/attendance', icon: CalendarCheckIcon },
  { label: 'Leave', to: '/leave', icon: PlaneTakeoffIcon, badge: 4 }]

},
{
  label: 'Compensation',
  items: [{ label: 'Payroll', to: '/payroll', icon: WalletIcon, badge: 3 }]
},
{
  label: 'Talent',
  items: [
  { label: 'Performance', to: '/performance', icon: TargetIcon, badge: 5 },
  { label: 'Training & skills', to: '/training', icon: GraduationCapIcon },
  { label: 'Succession', to: '/succession', icon: SproutIcon },
  { label: 'Talent marketplace', to: '/marketplace', icon: NetworkIcon }]

},
{
  label: 'Workforce planning',
  items: [
  { label: 'Team health', to: '/team-health', icon: HeartPulseIcon },
  { label: 'Locations', to: '/locations', icon: MapPinnedIcon },
  { label: 'What-if simulator', to: '/simulator', icon: FlaskConicalIcon }]

},
{
  label: 'Records',
  items: [
  { label: 'Documents', to: '/documents', icon: FileTextIcon, badge: 3 },
  { label: 'Reports', to: '/reports', icon: BarChart3Icon },
  { label: 'Activity log', to: '/activity', icon: ActivityIcon }]

},
{
  label: 'Workspace',
  items: [{ label: 'Settings', to: '/settings', icon: SettingsIcon }]
}];