import type { Employee, PerformanceReview, RiskAssessment, RiskBand, RiskFactor } from '../types/hr';
import { daysUntil, daysSince, TODAY } from './format';

const BANDS: {limit: number;band: RiskBand;}[] = [
{ limit: 26, band: 'Low' },
{ limit: 56, band: 'Medium' },
{ limit: Infinity, band: 'High' }];


export const riskBandTone: Record<RiskBand, {badge: 'accent' | 'gold' | 'rose';bar: 'accent' | 'gold' | 'clay';}> = {
  Low: { badge: 'accent', bar: 'accent' },
  Medium: { badge: 'gold', bar: 'gold' },
  High: { badge: 'rose', bar: 'clay' }
};

/**
 * Rule-based retention risk. Every rule is transparent: the returned factors
 * explain exactly which conditions fired and how many points each contributed.
 */
export function assessRisk(employee: Employee, review?: PerformanceReview): RiskAssessment {
  const promotionGapYears = employee.lastPromotionDate ?
  daysSince(employee.lastPromotionDate, TODAY) / 365 :
  employee.tenureYears;

  const contractDays = employee.contractEndDate ? daysUntil(employee.contractEndDate) : null;
  const goalRatio = review && review.goalsTotal > 0 ? review.goalsMet / review.goalsTotal : 1;

  const factors: RiskFactor[] = [
  {
    label: 'Low engagement',
    detail: `Engagement score ${employee.engagementScore.toFixed(1)} of 5 in the latest pulse survey.`,
    points: 20,
    fired: employee.engagementScore <= 3.3
  },
  {
    label: 'Long time without promotion',
    detail: employee.lastPromotionDate ?
    `Last moved ${promotionGapYears.toFixed(1)} years ago.` :
    `No promotion in ${employee.tenureYears.toFixed(1)} years with the company.`,
    points: 16,
    fired: promotionGapYears >= 2.5 && employee.tenureYears >= 2.5
  },
  {
    label: 'Frequent absence',
    detail: `${employee.absenceDays} unplanned absence days in the last twelve months against a team average of 4.`,
    points: 15,
    fired: employee.absenceDays >= 8
  },
  {
    label: 'Declining performance',
    detail: `Current rating ${employee.performanceScore.toFixed(1)} of 5.`,
    points: 14,
    fired: employee.performanceScore < 3.8
  },
  {
    label: 'Contract expiring',
    detail:
    contractDays === null ?
    'Permanent contract with no end date.' :
    `Contract ends in ${contractDays} days.`,
    points: 13,
    fired: contractDays !== null && contractDays <= 120
  },
  {
    label: 'Recent negative evaluation',
    detail: review ?
    `${review.goalsMet} of ${review.goalsTotal} goals met in ${review.cycle}.` :
    'No review on record for the current cycle.',
    points: 12,
    fired: goalRatio < 0.5
  },
  {
    label: 'Excessive leave usage',
    detail: `${employee.leaveTakenDays} leave days taken with ${employee.leaveBalance} remaining.`,
    points: 9,
    fired: employee.leaveTakenDays >= 20
  }];


  const raw = factors.filter((factor) => factor.fired).reduce((sum, factor) => sum + factor.points, 0);
  const score = employee.status === 'Offboarding' ? 100 : Math.min(100, raw);
  const band = BANDS.find((entry) => score < entry.limit)?.band ?? 'High';
  const topDrivers = factors.
  filter((factor) => factor.fired).
  sort((a, b) => b.points - a.points).
  slice(0, 3);

  return {
    employeeId: employee.id,
    score,
    band,
    factors,
    topDrivers,
    recommendation: recommend(band, topDrivers, employee)
  };
}

function recommend(band: RiskBand, drivers: RiskFactor[], employee: Employee): string {
  if (employee.status === 'Offboarding') {
    return 'Already leaving. Focus on a clean handover and an exit interview to feed the retention model.';
  }
  if (band === 'Low') {
    return 'No action needed. Keep the current check-in cadence.';
  }
  const primary = drivers[0]?.label;
  if (primary === 'Low engagement') {
    return 'Book a career conversation within two weeks and agree one concrete growth commitment.';
  }
  if (primary === 'Long time without promotion') {
    return 'Review level and scope at the next calibration, or agree a written development plan with dates.';
  }
  if (primary === 'Frequent absence') {
    return 'Have a supportive wellbeing conversation before treating this as a performance issue.';
  }
  if (primary === 'Contract expiring') {
    return 'Start the renewal conversation now — the notice window is shorter than the hiring lead time.';
  }
  if (primary === 'Declining performance') {
    return 'Agree a short, measurable support plan with the manager and revisit in 30 days.';
  }
  return 'Flag at the next people review and assign a clear owner for follow-up.';
}

export function assessAll(employees: Employee[], reviews: PerformanceReview[]): RiskAssessment[] {
  return employees.map((employee) =>
  assessRisk(
    employee,
    reviews.find((review) => review.employeeId === employee.id)
  )
  );
}