import { useMemo } from 'react';
import { useHrStore } from '../contexts/HrStore';
import { assessAll, assessRisk } from '../utils/risk';
import { buildAlerts } from '../utils/alerts';
import { buildTeamHealth } from '../utils/health';
import { performanceReviews } from '../data/performance';
import { hrDocuments } from '../data/documents';
import { probationPlans } from '../data/probation';
import { onboardingCohort, onboardingSeed, onboardingTemplate } from '../data/onboarding';
import { openRoles } from '../data/roles';
import { departments } from '../data/employees';
import type { AlertStatus, HrAlert, RiskAssessment, TeamHealth } from '../types/hr';

/** Retention risk for everyone in the live directory. */
export function useRisks(): {risks: RiskAssessment[];byEmployee: Record<string, RiskAssessment>;} {
  const { employees } = useHrStore();
  return useMemo(() => {
    const risks = assessAll(employees, performanceReviews);
    const byEmployee: Record<string, RiskAssessment> = {};
    risks.forEach((risk) => {
      byEmployee[risk.employeeId] = risk;
    });
    return { risks, byEmployee };
  }, [employees]);
}

export function useRiskFor(employeeId: string | undefined): RiskAssessment | undefined {
  const { byId } = useHrStore();
  return useMemo(() => {
    if (!employeeId) return undefined;
    const person = byId[employeeId];
    if (!person) return undefined;
    return assessRisk(
      person,
      performanceReviews.find((review) => review.employeeId === employeeId)
    );
  }, [byId, employeeId]);
}

/** Merged onboarding progress: seeded data with any local changes layered on top. */
export function useOnboardingProgress(): Record<string, string[]> {
  const { onboarding } = useHrStore();
  return useMemo(() => {
    const merged: Record<string, string[]> = { ...onboardingSeed };
    Object.entries(onboarding).forEach(([employeeId, taskIds]) => {
      merged[employeeId] = taskIds;
    });
    return merged;
  }, [onboarding]);
}

export function useOnboardingSummary(employeeId: string) {
  const progress = useOnboardingProgress();
  return useMemo(() => {
    const done = progress[employeeId] ?? [];
    const total = onboardingTemplate.length;
    const completed = onboardingTemplate.filter((task) => done.includes(task.id)).length;
    return { completed, total, percent: Math.round(completed / total * 100), done };
  }, [progress, employeeId]);
}

export interface DecoratedAlert extends HrAlert {
  status: AlertStatus;
}

export function useAlerts(): DecoratedAlert[] {
  const { employees, alertStatus } = useHrStore();
  const { risks } = useRisks();
  const onboardingProgress = useOnboardingProgress();

  return useMemo(() => {
    const alerts = buildAlerts({
      employees,
      documents: hrDocuments,
      reviews: performanceReviews,
      probation: probationPlans,
      risks,
      onboardingProgress,
      onboardingCohort
    });
    return alerts.map((alert) => ({ ...alert, status: alertStatus[alert.id] ?? 'Open' }));
  }, [employees, risks, onboardingProgress, alertStatus]);
}

export function useTeamHealth(): TeamHealth[] {
  const { employees } = useHrStore();
  const { risks } = useRisks();
  return useMemo(() => buildTeamHealth(employees, risks, openRoles, departments), [employees, risks]);
}