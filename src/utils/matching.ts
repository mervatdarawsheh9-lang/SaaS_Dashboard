import type {
  Employee,
  MatchResult,
  PositionProfile,
  Readiness,
  SkillGapReport,
  SkillGapRow,
  SuccessionCandidate } from
'../types/hr';
import { coursesForSkill, trainingAssignments } from '../data/training';

function level(employee: Employee, skill: string): number {
  const direct = employee.skillLevels[skill];
  if (typeof direct === 'number') return direct;
  const loose = Object.entries(employee.skillLevels).find(
    ([key]) => key.toLowerCase() === skill.toLowerCase()
  );
  if (loose) return loose[1];
  // A named skill with no measured level still counts as basic working knowledge.
  return employee.skills.some((item) => item.toLowerCase().includes(skill.toLowerCase())) ? 55 : 0;
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function trainingCompletion(employeeId: string): number {
  const rows = trainingAssignments.filter((row) => row.employeeId === employeeId);
  if (rows.length === 0) return 60;
  return rows.reduce((sum, row) => sum + row.progress, 0) / rows.length;
}

/* ------------------------------------------------------------------ */
/* Skill gap                                                           */
/* ------------------------------------------------------------------ */

export function skillGap(employee: Employee, position: PositionProfile): SkillGapReport {
  const rows: SkillGapRow[] = Object.entries(position.requiredSkills).map(([skill, required]) => {
    const actual = level(employee, skill);
    return { skill, required, actual, gap: Math.max(0, required - actual) };
  });

  const matchPercent =
  rows.length === 0 ?
  100 :
  clamp(rows.reduce((sum, row) => sum + Math.min(1, row.actual / row.required), 0) / rows.length * 100);

  const missing = rows.
  filter((row) => row.gap >= 15).
  sort((a, b) => b.gap - a.gap).
  map((row) => row.skill);

  const recommendedCourseIds = Array.from(new Set(missing.flatMap((skill) => coursesForSkill(skill))));

  return {
    employeeId: employee.id,
    positionId: position.id,
    positionTitle: position.title,
    rows: rows.sort((a, b) => b.gap - a.gap || b.required - a.required),
    matchPercent,
    missing,
    recommendedCourseIds
  };
}

/* ------------------------------------------------------------------ */
/* Succession readiness                                                */
/* ------------------------------------------------------------------ */

const READINESS_STEPS: {min: number;readiness: Readiness;}[] = [
{ min: 80, readiness: 'Ready now' },
{ min: 68, readiness: 'Ready in 6 months' },
{ min: 55, readiness: 'Ready in 1 year' },
{ min: 0, readiness: 'Development required' }];


export function readinessFromScore(score: number): Readiness {
  return READINESS_STEPS.find((step) => score >= step.min)?.readiness ?? 'Development required';
}

export const readinessTone: Record<Readiness, 'accent' | 'gold' | 'slate' | 'clay'> = {
  'Ready now': 'accent',
  'Ready in 6 months': 'gold',
  'Ready in 1 year': 'slate',
  'Development required': 'clay'
};

export function successionCandidates(
position: PositionProfile,
incumbentId: string,
pool: Employee[])
: SuccessionCandidate[] {
  return pool.
  filter(
    (person) =>
    person.id !== incumbentId && person.status !== 'Offboarding' && person.employmentType !== 'Intern'
  ).
  map((person) => {
    const gap = skillGap(person, position);
    const experience = clamp(person.tenureYears / Math.max(1, position.minExperienceYears) * 100);
    const performance = clamp(person.performanceScore / 5 * 100);
    const leadership = clamp(person.leadershipScore / 5 * 100);
    const training = clamp(trainingCompletion(person.id));
    const tenure = clamp(person.tenureYears / 8 * 100);
    const sameDepartment = person.department === position.department ? 100 : 45;

    const breakdown = [
    { label: 'Skills match', value: gap.matchPercent },
    { label: 'Experience', value: experience },
    { label: 'Performance', value: performance },
    { label: 'Leadership', value: leadership },
    { label: 'Training', value: training },
    { label: 'Years in company', value: tenure },
    { label: 'Domain fit', value: sameDepartment }];


    const weights = [0.3, 0.13, 0.16, 0.17, 0.07, 0.07, 0.1];
    const readinessScore = clamp(
      breakdown.reduce((sum, item, index) => sum + item.value * weights[index], 0)
    );

    return {
      employeeId: person.id,
      readinessScore,
      readiness: readinessFromScore(readinessScore),
      breakdown,
      gaps: gap.missing.slice(0, 4)
    };
  }).
  sort((a, b) => b.readinessScore - a.readinessScore);
}

/* ------------------------------------------------------------------ */
/* Internal talent marketplace                                         */
/* ------------------------------------------------------------------ */

export function matchForPosition(
employee: Employee,
position: PositionProfile,
options: {branchId?: string;} = {})
: MatchResult {
  const gap = skillGap(employee, position);
  const experience = clamp(employee.tenureYears / Math.max(1, position.minExperienceYears) * 100);
  const performance = clamp(employee.performanceScore / 5 * 100);
  const departmentFit = employee.department === position.department ? 100 : 50;
  const availability =
  employee.availability === 'Open to move' ? 100 : employee.availability === 'Committed' ? 55 : 30;
  const interests = employee.interests.some((interest) =>
  Object.keys(position.requiredSkills).some(
    (skill) =>
    skill.toLowerCase().includes(interest.toLowerCase()) ||
    interest.toLowerCase().includes(skill.toLowerCase())
  )
  ) ?
  100 :
  55;
  const training = clamp(trainingCompletion(employee.id));
  const locationFit = !options.branchId ? 80 : employee.branchId === options.branchId ? 100 : 60;

  const breakdown = [
  { label: 'Skills', value: gap.matchPercent, weight: 0.3 },
  { label: 'Experience', value: experience, weight: 0.13 },
  { label: 'Department', value: departmentFit, weight: 0.1 },
  { label: 'Performance', value: performance, weight: 0.14 },
  { label: 'Availability', value: availability, weight: 0.12 },
  { label: 'Interests', value: interests, weight: 0.07 },
  { label: 'Training', value: training, weight: 0.06 },
  { label: 'Location', value: locationFit, weight: 0.08 }];


  const score = clamp(breakdown.reduce((sum, item) => sum + item.value * item.weight, 0));

  const strengths = breakdown.
  filter((item) => item.value >= 80).
  sort((a, b) => b.value - a.value).
  slice(0, 3).
  map((item) => strengthCopy(item.label, employee));

  const concerns = breakdown.
  filter((item) => item.value < 60).
  sort((a, b) => a.value - b.value).
  slice(0, 3).
  map((item) => concernCopy(item.label, employee));

  return {
    employeeId: employee.id,
    score,
    breakdown,
    strengths,
    concerns,
    missingSkills: gap.missing,
    recommendedCourseIds: gap.recommendedCourseIds
  };
}

function strengthCopy(label: string, employee: Employee): string {
  switch (label) {
    case 'Skills':
      return 'Already at or above the required level on most core skills.';
    case 'Experience':
      return `${employee.tenureYears.toFixed(1)} years of relevant experience in the company.`;
    case 'Performance':
      return `Consistent performer, currently rated ${employee.performanceScore.toFixed(1)} of 5.`;
    case 'Availability':
      return 'Flagged as open to an internal move.';
    case 'Interests':
      return 'Has actively expressed interest in this kind of work.';
    case 'Department':
      return 'Already inside the same department, so context transfers.';
    case 'Location':
      return 'Based at the same branch — no relocation required.';
    default:
      return `Strong on ${label.toLowerCase()}.`;
  }
}

function concernCopy(label: string, employee: Employee): string {
  switch (label) {
    case 'Skills':
      return 'Several required skills are below the level the role expects.';
    case 'Experience':
      return 'Less experience than the role profile asks for.';
    case 'Performance':
      return 'Current rating is below the bar usually set for a move.';
    case 'Availability':
      return `Marked as ${employee.availability.toLowerCase()} — check commitments before approaching.`;
    case 'Interests':
      return 'No stated interest in this area yet.';
    case 'Department':
      return 'Cross-department move, so ramp-up time will be longer.';
    case 'Location':
      return 'Different branch — would need relocation or a remote arrangement.';
    case 'Training':
      return 'Outstanding assigned training should be completed first.';
    default:
      return `Weak on ${label.toLowerCase()}.`;
  }
}

/* ------------------------------------------------------------------ */
/* Employee ↔ team compatibility                                       */
/* ------------------------------------------------------------------ */

export interface TeamCompatibility {
  score: number;
  breakdown: {label: string;value: number;}[];
  strengths: string[];
  concerns: string[];
  missingSkills: string[];
  recommendedCourseIds: string[];
  teamSize: number;
}

export function teamCompatibility(
employee: Employee,
targetDepartment: string,
pool: Employee[])
: TeamCompatibility {
  const team = pool.filter(
    (person) => person.department === targetDepartment && person.id !== employee.id && person.status !== 'Offboarding'
  );

  // The team's skill profile is the best level any member has reached.
  const teamSkills: Record<string, number> = {};
  team.forEach((person) => {
    Object.entries(person.skillLevels).forEach(([skill, value]) => {
      teamSkills[skill] = Math.max(teamSkills[skill] ?? 0, value);
    });
  });

  const teamSkillKeys = Object.keys(teamSkills);
  const overlap = teamSkillKeys.filter((skill) => level(employee, skill) >= 50);
  const skillOverlap = teamSkillKeys.length === 0 ? 60 : clamp(overlap.length / teamSkillKeys.length * 100);

  const complementary = Object.entries(employee.skillLevels).
  filter(([skill, value]) => value >= 70 && (teamSkills[skill] ?? 0) < 60).
  map(([skill]) => skill);

  const styleMix = team.filter((person) => person.workStyle === employee.workStyle).length;
  const workStyleFit = team.length === 0 ? 70 : clamp(45 + styleMix / team.length * 55);

  const avgTeamPerformance =
  team.length === 0 ? 4 : team.reduce((sum, person) => sum + person.performanceScore, 0) / team.length;
  const performanceFit = clamp(100 - Math.abs(employee.performanceScore - avgTeamPerformance) * 22);

  const avgTenure = team.length === 0 ? 3 : team.reduce((sum, person) => sum + person.tenureYears, 0) / team.length;
  const seniorityFit = clamp(100 - Math.abs(employee.tenureYears - avgTenure) * 9);

  const availability =
  employee.availability === 'Open to move' ? 100 : employee.availability === 'Committed' ? 60 : 35;
  const sameBranchShare =
  team.length === 0 ? 70 : team.filter((person) => person.branchId === employee.branchId).length / team.length * 100;
  const locationFit = clamp(50 + sameBranchShare / 2);
  const domainFit = employee.department === targetDepartment ? 100 : 55;

  const breakdown = [
  { label: 'Skill overlap', value: skillOverlap },
  { label: 'Work style', value: workStyleFit },
  { label: 'Performance fit', value: performanceFit },
  { label: 'Seniority balance', value: seniorityFit },
  { label: 'Availability', value: availability },
  { label: 'Co-location', value: locationFit },
  { label: 'Domain knowledge', value: domainFit }];

  const weights = [0.26, 0.14, 0.14, 0.12, 0.12, 0.1, 0.12];
  const score = clamp(breakdown.reduce((sum, item, index) => sum + item.value * weights[index], 0));

  const strengths: string[] = [];
  if (skillOverlap >= 65) strengths.push(`Shares ${overlap.length} of the team's ${teamSkillKeys.length} skill areas.`);
  if (complementary.length > 0)
  strengths.push(`Brings skills the team is currently thin on: ${complementary.slice(0, 3).join(', ')}.`);
  if (workStyleFit >= 70) strengths.push(`${employee.workStyle} working style matches most of the team.`);
  if (availability === 100) strengths.push('Already flagged as open to an internal move.');
  if (strengths.length === 0) strengths.push('Solid general fit with no standout advantage.');

  const concerns: string[] = [];
  if (skillOverlap < 55) concerns.push('Limited overlap with the skills this team relies on day to day.');
  if (seniorityFit < 60) concerns.push('Seniority sits well outside the team average, which can skew expectations.');
  if (locationFit < 65) concerns.push('Most of the team sits at a different branch.');
  if (availability < 60) concerns.push(`Marked as ${employee.availability.toLowerCase()} on current commitments.`);
  if (domainFit < 100) concerns.push('Cross-department move — expect a 4 to 6 week ramp-up.');
  if (concerns.length === 0) concerns.push('No material concerns identified.');

  const needed = teamSkillKeys.
  filter((skill) => (teamSkills[skill] ?? 0) >= 70 && level(employee, skill) < 55).
  slice(0, 5);

  return {
    score,
    breakdown,
    strengths,
    concerns,
    missingSkills: needed,
    recommendedCourseIds: Array.from(new Set(needed.flatMap((skill) => coursesForSkill(skill)))),
    teamSize: team.length
  };
}