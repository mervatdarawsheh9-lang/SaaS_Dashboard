export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Intern';

export type EmployeeStatus = 'Active' | 'On leave' | 'Probation' | 'Offboarding';

export type WorkStyle = 'Collaborative' | 'Independent' | 'Structured' | 'Adaptive';

export type Availability = 'Open to move' | 'Committed' | 'Limited';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Employee {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  jobTitle: string;
  department: string;
  managerId: string | null;
  location: string;
  branchId: string;
  employmentType: EmploymentType;
  status: EmployeeStatus;
  startDate: string;
  salary: number;
  currency: string;
  tenureYears: number;
  attendanceRate: number;
  leaveBalance: number;
  performanceScore: number;
  skills: string[];
  bio: string;
  gender: 'Female' | 'Male' | 'Undisclosed';
  contractEndDate: string | null;
  probationEndDate: string | null;
  lastPromotionDate: string | null;
  engagementScore: number;
  leadershipScore: number;
  workStyle: WorkStyle;
  availability: Availability;
  interests: string[];
  skillLevels: Record<string, number>;
  absenceDays: number;
  leaveTakenDays: number;
  emergencyContact: EmergencyContact;
}

export type AttendanceState = 'Present' | 'Remote' | 'Late' | 'Absent' | 'Leave' | 'Holiday';

export interface AttendanceRecord {
  employeeId: string;
  date: string;
  state: AttendanceState;
  clockIn: string | null;
  clockOut: string | null;
  hours: number;
}

export type LeaveType = 'Annual' | 'Sick' | 'Parental' | 'Unpaid' | 'Study';
export type LeaveStatus = 'Pending' | 'Approved' | 'Declined' | 'Cancelled';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  status: LeaveStatus;
  from: string;
  to: string;
  days: number;
  reason: string;
  submittedAt: string;
  approverId: string | null;
}

export type PayrollStatus = 'Draft' | 'In review' | 'Approved' | 'Paid';

export interface PayrollRun {
  id: string;
  period: string;
  payDate: string;
  status: PayrollStatus;
  headcount: number;
  gross: number;
  deductions: number;
  net: number;
}

export interface Payslip {
  employeeId: string;
  runId: string;
  base: number;
  bonus: number;
  overtime: number;
  tax: number;
  benefits: number;
  net: number;
}

export type DocumentStatus = 'Signed' | 'Awaiting signature' | 'Expiring' | 'Expired';

export type DocumentCategory =
'Contract' |
'Policy' |
'Certification' |
'Identity' |
'Review' |
'Insurance' |
'Work permit' |
'Education';

export interface HrDocument {
  id: string;
  name: string;
  category: DocumentCategory;
  employeeId: string | null;
  owner: string;
  updatedAt: string;
  expiresAt: string | null;
  sizeKb: number;
  status: DocumentStatus;
  notes?: string;
}

export type ReviewStage = 'Self review' | 'Manager review' | 'Calibration' | 'Shared' | 'Not started';

export interface PerformanceReview {
  id: string;
  employeeId: string;
  cycle: string;
  stage: ReviewStage;
  score: number | null;
  goalsMet: number;
  goalsTotal: number;
  reviewerId: string;
  dueDate: string;
  highlight: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  provider: string;
  category: 'Compliance' | 'Leadership' | 'Technical' | 'Wellbeing';
  hours: number;
  enrolled: number;
  completion: number;
  required: boolean;
  /** Skills this course develops, used by skill-gap recommendations. */
  skills?: string[];
}

export interface SkillCoverage {
  skill: string;
  department: string;
  coverage: number;
  target: number;
  peopleWithSkill: number;
}

export interface TrainingAssignment {
  employeeId: string;
  courseId: string;
  progress: number;
  dueDate: string;
}

/* ------------------------------------------------------------------ */
/* Workforce structure                                                 */
/* ------------------------------------------------------------------ */

export interface Branch {
  id: string;
  city: string;
  country: string;
  label: string;
  timezone: string;
  isHeadquarters: boolean;
  openPositions: number;
  addressLine: string;
  leadId: string;
}

export interface PositionProfile {
  id: string;
  title: string;
  department: string;
  seniority: 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Executive';
  /** Required skill name mapped to the level (0-100) the role expects. */
  requiredSkills: Record<string, number>;
  /** Minimum years in the company or equivalent experience. */
  minExperienceYears: number;
  isKeyPosition: boolean;
}

export interface OpenRole {
  id: string;
  positionId: string;
  branchId: string;
  stage: 'Sourcing' | 'Screening' | 'Interviewing' | 'Onsite' | 'Offer out';
  candidates: number;
  daysOpen: number;
  hiringManagerId: string;
  type: 'Position' | 'Project';
  summary: string;
}

export interface EmployeeProject {
  id: string;
  name: string;
  role: string;
  from: string;
  to: string | null;
  status: 'Active' | 'Completed' | 'Paused';
  memberIds: string[];
}

/* ------------------------------------------------------------------ */
/* Lifecycle                                                           */
/* ------------------------------------------------------------------ */

export type JourneyStage =
'Application' |
'Interview' |
'Offer' |
'Hired' |
'Onboarding' |
'Probation' |
'Confirmed' |
'Promotion' |
'Transfer' |
'Training' |
'Performance review' |
'Leave' |
'Resignation';

export interface JourneyEvent {
  id: string;
  employeeId: string;
  stage: JourneyStage;
  date: string;
  title: string;
  description: string;
  /** HR person or manager responsible for the step. */
  ownerId: string | null;
  status: 'Completed' | 'In progress' | 'Planned' | 'Cancelled';
  note?: string;
}

export interface SalaryChange {
  employeeId: string;
  date: string;
  amount: number;
  reason: string;
  changePercent: number;
}

export interface PromotionEvent {
  employeeId: string;
  date: string;
  fromTitle: string;
  toTitle: string;
  note: string;
}

export interface TransferEvent {
  employeeId: string;
  date: string;
  fromDepartment: string;
  toDepartment: string;
  fromBranchId: string;
  toBranchId: string;
  reason: string;
}

export interface EmployeeNote {
  id: string;
  employeeId: string;
  authorId: string;
  createdAt: string;
  body: string;
  pinned: boolean;
}

/* ------------------------------------------------------------------ */
/* Onboarding & probation                                              */
/* ------------------------------------------------------------------ */

export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface OnboardingTask {
  id: string;
  label: string;
  owner: 'People Ops' | 'IT' | 'Manager' | 'Employee' | 'Facilities';
  priority: TaskPriority;
  offsetDays: number;
  note: string;
}

export interface ProbationCheckpoint {
  id: '30' | '60' | 'final';
  label: string;
  dueDate: string;
  status: 'Completed' | 'Due' | 'Upcoming';
  note: string;
}

export interface ProbationPlan {
  employeeId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  managerId: string;
  evaluation: 'Not started' | 'In progress' | 'Ready for decision';
  decision: 'Pending' | 'Confirm' | 'Extend' | 'Terminate';
  checkpoints: ProbationCheckpoint[];
}

/* ------------------------------------------------------------------ */
/* Intelligence                                                        */
/* ------------------------------------------------------------------ */

export type RiskBand = 'Low' | 'Medium' | 'High';

export interface RiskFactor {
  label: string;
  detail: string;
  points: number;
  /** Fired means this factor is contributing to the score. */
  fired: boolean;
}

export interface RiskAssessment {
  employeeId: string;
  score: number;
  band: RiskBand;
  factors: RiskFactor[];
  topDrivers: RiskFactor[];
  recommendation: string;
}

export type Readiness = 'Ready now' | 'Ready in 6 months' | 'Ready in 1 year' | 'Development required';

export interface SuccessionCandidate {
  employeeId: string;
  readinessScore: number;
  readiness: Readiness;
  breakdown: {label: string;value: number;}[];
  gaps: string[];
}

export interface SuccessionPlan {
  positionId: string;
  incumbentId: string;
  criticality: 'Critical' | 'Important' | 'Monitor';
  candidates: SuccessionCandidate[];
}

export interface SkillGapRow {
  skill: string;
  required: number;
  actual: number;
  gap: number;
}

export interface SkillGapReport {
  employeeId: string;
  positionId: string;
  positionTitle: string;
  rows: SkillGapRow[];
  matchPercent: number;
  missing: string[];
  recommendedCourseIds: string[];
}

export interface MatchResult {
  employeeId: string;
  score: number;
  breakdown: {label: string;value: number;weight: number;}[];
  strengths: string[];
  concerns: string[];
  missingSkills: string[];
  recommendedCourseIds: string[];
}

export type AlertType =
'Contract expiring' |
'Document expiring' |
'Document missing' |
'Review overdue' |
'Probation ending' |
'Excessive absence' |
'Onboarding pending' |
'No manager' |
'No department' |
'Birthday' |
'Work anniversary' |
'Retention risk';

export type AlertStatus = 'Open' | 'In progress' | 'Resolved';

export interface HrAlert {
  id: string;
  type: AlertType;
  priority: 'High' | 'Medium' | 'Low';
  employeeId: string;
  department: string;
  title: string;
  detail: string;
  dueDate: string | null;
  actionLabel: string;
  actionTo: string;
}

/* ------------------------------------------------------------------ */
/* Audit                                                               */
/* ------------------------------------------------------------------ */

export type ActivityAction =
'Employee created' |
'Employee updated' |
'Salary changed' |
'Department changed' |
'Manager changed' |
'Document uploaded' |
'Performance review started' |
'Employee promoted' |
'Employee transferred' |
'Status changed' |
'Note added' |
'Training assigned' |
'Onboarding task updated' |
'Alert updated' |
'Succession updated' |
'Simulation applied' |
'Probation decision';

export interface ActivityEntry {
  id: string;
  action: ActivityAction;
  employeeId: string | null;
  actorId: string;
  at: string;
  field: string | null;
  oldValue: string | null;
  newValue: string | null;
}

/* ------------------------------------------------------------------ */
/* Team health                                                         */
/* ------------------------------------------------------------------ */

export type HealthBand = 'Healthy' | 'Watch' | 'Understaffed' | 'Overloaded' | 'Turnover risk';

export interface TeamHealth {
  department: string;
  band: HealthBand;
  score: number;
  headcount: number;
  openPositions: number;
  avgPerformance: number;
  avgAbsence: number;
  managerLoad: number;
  highRiskCount: number;
  skillShortages: string[];
  summary: string;
}