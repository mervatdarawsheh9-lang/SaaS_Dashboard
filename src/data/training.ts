import type { SkillCoverage, TrainingAssignment, TrainingCourse } from '../types/hr';

export const trainingCourses: TrainingCourse[] = [
{
  id: 'tc-01',
  title: 'Data protection & GDPR essentials',
  provider: 'Internal — People Ops',
  category: 'Compliance',
  hours: 2,
  enrolled: 16,
  completion: 81,
  required: true
},
{
  id: 'tc-02',
  title: 'Information security awareness',
  provider: 'Internal — Engineering',
  category: 'Compliance',
  hours: 1.5,
  enrolled: 16,
  completion: 62,
  required: true
},
{
  id: 'tc-03',
  title: 'First-time manager foundations',
  provider: 'Bright Path',
  category: 'Leadership',
  hours: 12,
  enrolled: 5,
  completion: 44,
  required: false
},
{
  id: 'tc-04',
  title: 'Accessible interfaces in practice',
  provider: 'Deque University',
  category: 'Technical',
  hours: 8,
  enrolled: 6,
  completion: 67,
  required: false
},
{
  id: 'tc-05',
  title: 'Analytics with dbt and SQL',
  provider: 'Coalesce Labs',
  category: 'Technical',
  hours: 10,
  enrolled: 4,
  completion: 35,
  required: false
},
{
  id: 'tc-06',
  title: 'Managing stress and workload',
  provider: 'Calmer Work',
  category: 'Wellbeing',
  hours: 3,
  enrolled: 11,
  completion: 55,
  required: false
},
{
  id: 'tc-07',
  title: 'Difficult conversations workshop',
  provider: 'Bright Path',
  category: 'Leadership',
  hours: 6,
  enrolled: 7,
  completion: 71,
  required: false
}];


export const skillCoverage: SkillCoverage[] = [
{ skill: 'Incident response', department: 'Engineering', coverage: 52, target: 80, peopleWithSkill: 3 },
{ skill: 'Accessibility', department: 'Design', coverage: 74, target: 90, peopleWithSkill: 3 },
{ skill: 'SQL & reporting', department: 'Finance', coverage: 88, target: 80, peopleWithSkill: 2 },
{ skill: 'People management', department: 'Company-wide', coverage: 41, target: 70, peopleWithSkill: 6 },
{ skill: 'Enterprise negotiation', department: 'Sales', coverage: 66, target: 75, peopleWithSkill: 2 },
{ skill: 'Escalation handling', department: 'Customer Success', coverage: 58, target: 85, peopleWithSkill: 2 }];


export const trainingAssignments: TrainingAssignment[] = [
{ employeeId: 'e-1002', courseId: 'tc-02', progress: 40, dueDate: '2026-09-15' },
{ employeeId: 'e-1003', courseId: 'tc-04', progress: 85, dueDate: '2026-09-30' },
{ employeeId: 'e-1008', courseId: 'tc-01', progress: 0, dueDate: '2026-09-05' },
{ employeeId: 'e-1009', courseId: 'tc-07', progress: 60, dueDate: '2026-10-10' },
{ employeeId: 'e-1010', courseId: 'tc-01', progress: 25, dueDate: '2026-09-05' },
{ employeeId: 'e-1013', courseId: 'tc-03', progress: 15, dueDate: '2026-11-01' },
{ employeeId: 'e-1014', courseId: 'tc-04', progress: 100, dueDate: '2026-08-20' },
{ employeeId: 'e-1015', courseId: 'tc-01', progress: 50, dueDate: '2026-09-05' },
{ employeeId: 'e-1016', courseId: 'tc-02', progress: 0, dueDate: '2026-09-15' }];


/** Skills each course develops. Drives the skill-gap training recommendations. */
export const courseSkills: Record<string, string[]> = {
  'tc-01': ['Employment law', 'HRIS'],
  'tc-02': ['Observability', 'Incident response'],
  'tc-03': ['People management', 'Coaching', 'Team leadership'],
  'tc-04': ['Accessibility', 'Design systems', 'HTML', 'CSS'],
  'tc-05': ['SQL & reporting', 'dbt', 'Python', 'Analytics'],
  'tc-06': ['Communication'],
  'tc-07': ['Communication', 'People management', 'Escalation handling', 'Enterprise negotiation']
};

/** Courses that most directly build a given skill. */
export function coursesForSkill(skill: string): string[] {
  return Object.entries(courseSkills).
  filter(([, skills]) => skills.some((item) => item.toLowerCase() === skill.toLowerCase())).
  map(([courseId]) => courseId);
}

export const learningHoursByQuarter = [
{ quarter: 'Q3 25', hours: 84 },
{ quarter: 'Q4 25', hours: 96 },
{ quarter: 'Q1 26', hours: 112 },
{ quarter: 'Q2 26', hours: 138 },
{ quarter: 'Q3 26', hours: 121 }];