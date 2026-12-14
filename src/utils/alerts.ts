import type { Employee, HrAlert, HrDocument, PerformanceReview, ProbationPlan, RiskAssessment } from '../types/hr';
import { birthDates } from '../data/personal';
import { onboardingTemplate } from '../data/onboarding';
import { daysUntil, daysUntilAnniversary, formatDate, TODAY } from './format';

const LEADERSHIP_TITLES = ['head', 'vp', 'director', 'lead', 'chief'];

function isLeadership(employee: Employee): boolean {
  return LEADERSHIP_TITLES.some((token) => employee.jobTitle.toLowerCase().includes(token));
}

interface AlertInputs {
  employees: Employee[];
  documents: HrDocument[];
  reviews: PerformanceReview[];
  probation: ProbationPlan[];
  risks: RiskAssessment[];
  onboardingProgress: Record<string, string[]>;
  onboardingCohort: string[];
}

/**
 * Derives every HR attention item from live data. Nothing here is hand-written,
 * so resolving the underlying cause makes the alert disappear.
 */
export function buildAlerts(input: AlertInputs): HrAlert[] {
  const alerts: HrAlert[] = [];
  const { employees, documents, reviews, probation, risks, onboardingProgress, onboardingCohort } = input;

  employees.forEach((person) => {
    const name = `${person.firstName} ${person.lastName}`;

    if (person.contractEndDate) {
      const days = daysUntil(person.contractEndDate);
      if (days >= 0 && days <= 60) {
        alerts.push({
          id: `contract:${person.id}`,
          type: 'Contract expiring',
          priority: days <= 30 ? 'High' : 'Medium',
          employeeId: person.id,
          department: person.department,
          title: `${name}'s contract ends in ${days} days`,
          detail: `${person.employmentType} contract runs out on ${formatDate(person.contractEndDate)}. Renewal or exit needs a decision.`,
          dueDate: person.contractEndDate,
          actionLabel: 'Open profile',
          actionTo: `/employees/${person.id}`
        });
      }
    }

    if (person.probationEndDate) {
      const days = daysUntil(person.probationEndDate);
      if (days >= 0 && days <= 45) {
        alerts.push({
          id: `probation:${person.id}`,
          type: 'Probation ending',
          priority: days <= 21 ? 'High' : 'Medium',
          employeeId: person.id,
          department: person.department,
          title: `${name}'s probation ends in ${days} days`,
          detail: `Confirm, extend or end employment before ${formatDate(person.probationEndDate)}.`,
          dueDate: person.probationEndDate,
          actionLabel: 'Open probation',
          actionTo: '/probation'
        });
      }
    }

    if (person.absenceDays >= 8 && person.status !== 'On leave') {
      alerts.push({
        id: `absence:${person.id}`,
        type: 'Excessive absence',
        priority: person.absenceDays >= 12 ? 'High' : 'Medium',
        employeeId: person.id,
        department: person.department,
        title: `${name} has ${person.absenceDays} unplanned absence days`,
        detail: 'More than double the company average over the last twelve months. A wellbeing conversation is due.',
        dueDate: null,
        actionLabel: 'Open attendance',
        actionTo: '/attendance'
      });
    }

    if (!person.managerId && !isLeadership(person)) {
      alerts.push({
        id: `manager:${person.id}`,
        type: 'No manager',
        priority: 'High',
        employeeId: person.id,
        department: person.department,
        title: `${name} has no assigned manager`,
        detail: 'Leave approvals and reviews cannot be routed until a manager is set.',
        dueDate: null,
        actionLabel: 'Assign manager',
        actionTo: `/employees/${person.id}`
      });
    }

    if (!person.department.trim()) {
      alerts.push({
        id: `department:${person.id}`,
        type: 'No department',
        priority: 'High',
        employeeId: person.id,
        department: 'Unassigned',
        title: `${name} has no department`,
        detail: 'Payroll cost centre and reporting lines are both blocked.',
        dueDate: null,
        actionLabel: 'Edit employee',
        actionTo: `/employees/${person.id}/edit`
      });
    }

    const birth = birthDates[person.id];
    if (birth) {
      const days = daysUntilAnniversary(birth);
      if (days <= 14) {
        alerts.push({
          id: `birthday:${person.id}`,
          type: 'Birthday',
          priority: 'Low',
          employeeId: person.id,
          department: person.department,
          title: days === 0 ? `${name}'s birthday is today` : `${name}'s birthday in ${days} days`,
          detail: 'Optional — the team channel reminder is automatic, this is for anything more personal.',
          dueDate: null,
          actionLabel: 'Open profile',
          actionTo: `/employees/${person.id}`
        });
      }
    }

    const anniversaryDays = daysUntilAnniversary(person.startDate);
    if (anniversaryDays <= 14 && person.tenureYears >= 1) {
      const years = Math.round(person.tenureYears);
      alerts.push({
        id: `anniversary:${person.id}`,
        type: 'Work anniversary',
        priority: 'Low',
        employeeId: person.id,
        department: person.department,
        title: `${name} reaches ${years} years in ${anniversaryDays} days`,
        detail: 'Recognition budget is available and the milestone feeds the retention conversation.',
        dueDate: null,
        actionLabel: 'Open profile',
        actionTo: `/employees/${person.id}`
      });
    }
  });

  documents.forEach((doc) => {
    if (!doc.employeeId) return;
    const person = employees.find((item) => item.id === doc.employeeId);
    if (!person) return;
    const name = `${person.firstName} ${person.lastName}`;

    if (doc.status === 'Expired') {
      alerts.push({
        id: `doc-expired:${doc.id}`,
        type: 'Document missing',
        priority: 'High',
        employeeId: doc.employeeId,
        department: person.department,
        title: `${doc.name} has expired`,
        detail: `Expired on ${doc.expiresAt ? formatDate(doc.expiresAt) : 'an unknown date'}. This is a compliance gap until replaced.`,
        dueDate: doc.expiresAt,
        actionLabel: 'Open documents',
        actionTo: '/documents'
      });
      return;
    }

    if (doc.expiresAt) {
      const days = daysUntil(doc.expiresAt);
      if (days >= 0 && days <= 45) {
        alerts.push({
          id: `doc-expiring:${doc.id}`,
          type: 'Document expiring',
          priority: days <= 21 ? 'High' : 'Medium',
          employeeId: doc.employeeId,
          department: person.department,
          title: `${doc.name} expires in ${days} days`,
          detail: `${doc.category} document for ${name}. Request a replacement before ${formatDate(doc.expiresAt)}.`,
          dueDate: doc.expiresAt,
          actionLabel: 'Open documents',
          actionTo: '/documents'
        });
      }
    }

    if (doc.status === 'Awaiting signature') {
      alerts.push({
        id: `doc-sign:${doc.id}`,
        type: 'Document missing',
        priority: 'Medium',
        employeeId: doc.employeeId,
        department: person.department,
        title: `${doc.name} is unsigned`,
        detail: `Waiting on ${name}. Resend the signing link or chase in the next one-to-one.`,
        dueDate: null,
        actionLabel: 'Open documents',
        actionTo: '/documents'
      });
    }
  });

  // Anyone past probation with no contract on file at all.
  employees.forEach((person) => {
    const hasContract = documents.some(
      (doc) => doc.employeeId === person.id && (doc.category === 'Contract' || doc.category === 'Work permit')
    );
    if (!hasContract) {
      alerts.push({
        id: `doc-none:${person.id}`,
        type: 'Document missing',
        priority: 'Medium',
        employeeId: person.id,
        department: person.department,
        title: `No signed contract on file for ${person.firstName} ${person.lastName}`,
        detail: 'The document centre has no contract or work permit for this employee.',
        dueDate: null,
        actionLabel: 'Upload document',
        actionTo: '/documents'
      });
    }
  });

  reviews.forEach((review) => {
    const person = employees.find((item) => item.id === review.employeeId);
    if (!person) return;
    const days = daysUntil(review.dueDate);
    if (days < 0 && review.stage !== 'Shared') {
      alerts.push({
        id: `review:${review.id}`,
        type: 'Review overdue',
        priority: days < -14 ? 'High' : 'Medium',
        employeeId: person.id,
        department: person.department,
        title: `${person.firstName} ${person.lastName}'s review is ${Math.abs(days)} days overdue`,
        detail: `Stuck at ${review.stage.toLowerCase()} for the ${review.cycle} cycle.`,
        dueDate: review.dueDate,
        actionLabel: 'Open reviews',
        actionTo: '/performance'
      });
    }
  });

  probation.forEach((plan) => {
    const person = employees.find((item) => item.id === plan.employeeId);
    if (!person) return;
    plan.checkpoints.
    filter((checkpoint) => checkpoint.status === 'Due').
    forEach((checkpoint) => {
      alerts.push({
        id: `checkpoint:${plan.employeeId}:${checkpoint.id}`,
        type: 'Probation ending',
        priority: 'Medium',
        employeeId: person.id,
        department: person.department,
        title: `${checkpoint.label} due for ${person.firstName} ${person.lastName}`,
        detail: checkpoint.note || 'Checkpoint conversation has not been logged yet.',
        dueDate: checkpoint.dueDate,
        actionLabel: 'Open probation',
        actionTo: '/probation'
      });
    });
  });

  onboardingCohort.forEach((employeeId) => {
    const person = employees.find((item) => item.id === employeeId);
    if (!person) return;
    const done = onboardingProgress[employeeId] ?? [];
    const outstanding = onboardingTemplate.filter((task) => !done.includes(task.id));
    const highPriority = outstanding.filter((task) => task.priority === 'High').length;
    if (outstanding.length > 0) {
      alerts.push({
        id: `onboarding:${employeeId}`,
        type: 'Onboarding pending',
        priority: highPriority > 0 ? 'High' : 'Medium',
        employeeId,
        department: person.department,
        title: `${outstanding.length} onboarding tasks open for ${person.firstName} ${person.lastName}`,
        detail: highPriority > 0 ? `${highPriority} of them are high priority.` : 'All remaining tasks are medium or low priority.',
        dueDate: null,
        actionLabel: 'Open onboarding',
        actionTo: '/onboarding'
      });
    }
  });

  risks.
  filter((risk) => risk.band === 'High').
  forEach((risk) => {
    const person = employees.find((item) => item.id === risk.employeeId);
    if (!person || person.status === 'Offboarding') return;
    alerts.push({
      id: `risk:${risk.employeeId}`,
      type: 'Retention risk',
      priority: 'High',
      employeeId: risk.employeeId,
      department: person.department,
      title: `${person.firstName} ${person.lastName} is scoring high retention risk`,
      detail: risk.topDrivers.map((driver) => driver.label).join(' · ') || 'Multiple risk factors firing.',
      dueDate: null,
      actionLabel: 'Open profile',
      actionTo: `/employees/${risk.employeeId}`
    });
  });

  const priorityRank = { High: 0, Medium: 1, Low: 2 };
  return alerts.sort((a, b) => {
    const byPriority = priorityRank[a.priority] - priorityRank[b.priority];
    if (byPriority !== 0) return byPriority;
    const aDue = a.dueDate ?? '9999-12-31';
    const bDue = b.dueDate ?? '9999-12-31';
    return aDue.localeCompare(bDue);
  });
}

export const alertTypeTone: Record<string, 'rose' | 'clay' | 'gold' | 'slate' | 'accent' | 'neutral'> = {
  'Contract expiring': 'clay',
  'Document expiring': 'gold',
  'Document missing': 'rose',
  'Review overdue': 'gold',
  'Probation ending': 'slate',
  'Excessive absence': 'clay',
  'Onboarding pending': 'slate',
  'No manager': 'rose',
  'No department': 'rose',
  Birthday: 'accent',
  'Work anniversary': 'accent',
  'Retention risk': 'rose'
};

export { TODAY };