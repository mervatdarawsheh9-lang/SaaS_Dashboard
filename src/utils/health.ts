import type { Employee, HealthBand, OpenRole, RiskAssessment, TeamHealth } from '../types/hr';
import { positions } from '../data/roles';
import { skillCoverage } from '../data/training';

const IDEAL_MANAGER_LOAD = 6;

export const healthTone: Record<HealthBand, 'accent' | 'gold' | 'clay' | 'rose' | 'slate'> = {
  Healthy: 'accent',
  Watch: 'gold',
  Understaffed: 'clay',
  Overloaded: 'rose',
  'Turnover risk': 'rose'
};

/**
 * Simulated team health. Each department gets a 0-100 score plus the single
 * band that best describes what is wrong, so HR knows what to act on.
 */
export function buildTeamHealth(
employees: Employee[],
risks: RiskAssessment[],
openRoles: OpenRole[],
departments: readonly string[])
: TeamHealth[] {
  return departments.map((department) => {
    const team = employees.filter((person) => person.department === department);
    const active = team.filter((person) => person.status !== 'Offboarding');
    const headcount = team.length;
    const openPositions = openRoles.filter((role) => {
      const position = positions.find((item) => item.id === role.positionId);
      return position?.department === department;
    }).length;

    const avgPerformance = headcount === 0 ? 0 : team.reduce((sum, p) => sum + p.performanceScore, 0) / headcount;
    const avgAbsence = headcount === 0 ? 0 : team.reduce((sum, p) => sum + p.absenceDays, 0) / headcount;
    const managers = team.filter((person) =>
    employees.some((other) => other.managerId === person.id)
    );
    const managerLoad =
    managers.length === 0 ? active.length : Math.round(active.length / managers.length * 10) / 10;
    const highRiskCount = risks.filter(
      (risk) => risk.band === 'High' && team.some((person) => person.id === risk.employeeId)
    ).length;
    const leavers = team.filter((person) => person.status === 'Offboarding').length;

    const shortages = skillCoverage.
    filter((row) => (row.department === department || row.department === 'Company-wide') && row.coverage < row.target).
    map((row) => row.skill);

    // Score components, all normalised to 0-100 where higher is healthier.
    const performanceScore = Math.min(100, avgPerformance / 4.5 * 100);
    const absenceScore = Math.max(0, 100 - avgAbsence * 9);
    const vacancyScore = Math.max(0, 100 - openPositions / Math.max(1, headcount) * 160);
    const riskScore = Math.max(0, 100 - highRiskCount / Math.max(1, headcount) * 200);
    const loadScore = Math.max(0, 100 - Math.max(0, managerLoad - IDEAL_MANAGER_LOAD) * 14);
    const skillScore = Math.max(0, 100 - shortages.length * 18);

    const score = Math.round(
      performanceScore * 0.2 +
      absenceScore * 0.16 +
      vacancyScore * 0.18 +
      riskScore * 0.22 +
      loadScore * 0.12 +
      skillScore * 0.12
    );

    const band = deriveBand({
      score,
      headcount,
      openPositions,
      managerLoad,
      highRiskCount,
      leavers,
      avgAbsence
    });

    return {
      department,
      band,
      score,
      headcount,
      openPositions,
      avgPerformance: Math.round(avgPerformance * 10) / 10,
      avgAbsence: Math.round(avgAbsence * 10) / 10,
      managerLoad,
      highRiskCount,
      skillShortages: shortages,
      summary: summarise(band, { department, openPositions, highRiskCount, managerLoad, avgAbsence, headcount })
    };
  });
}

function deriveBand(input: {
  score: number;
  headcount: number;
  openPositions: number;
  managerLoad: number;
  highRiskCount: number;
  leavers: number;
  avgAbsence: number;
}): HealthBand {
  if (input.highRiskCount >= 2 || input.leavers > 0 && input.headcount <= 3) return 'Turnover risk';
  if (input.managerLoad > IDEAL_MANAGER_LOAD + 1 || input.avgAbsence >= 7) return 'Overloaded';
  if (input.openPositions >= 2 && input.headcount <= 4) return 'Understaffed';
  if (input.score >= 78) return 'Healthy';
  return 'Watch';
}

function summarise(
band: HealthBand,
input: {department: string;openPositions: number;highRiskCount: number;managerLoad: number;avgAbsence: number;headcount: number;})
: string {
  switch (band) {
    case 'Turnover risk':
      return `${input.highRiskCount} of ${input.headcount} people are scoring high retention risk. Bench strength is the priority here.`;
    case 'Overloaded':
      return `Manager span is ${input.managerLoad} reports and absence is averaging ${input.avgAbsence} days. Workload needs redistributing.`;
    case 'Understaffed':
      return `${input.openPositions} open roles against a team of ${input.headcount}. Delivery commitments are at risk until they are filled.`;
    case 'Healthy':
      return 'Performance, absence and coverage are all inside the expected range. No action needed.';
    default:
      return 'Nothing critical, but at least one indicator is drifting. Worth a look at the next people review.';
  }
}