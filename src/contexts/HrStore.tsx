import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { employees as seedEmployees, fullName } from '../data/employees';
import { seedActivity } from '../data/activity';
import { loadState, saveState, clearState } from '../utils/storage';
import type {
  ActivityAction,
  ActivityEntry,
  AlertStatus,
  Employee,
  EmployeeNote,
  EmployeeStatus,
  ProbationPlan,
  Readiness } from
'../types/hr';

const STORE_KEY = 'store-v1';

/** The signed-in HR user. Every audit entry is attributed to them. */
export const currentUserId = 'e-1005';

interface PersistedState {
  employees: Employee[];
  activity: ActivityEntry[];
  notes: EmployeeNote[];
  onboarding: Record<string, string[]>;
  alertStatus: Record<string, AlertStatus>;
  successionMarks: Record<string, Readiness>;
  probationDecisions: Record<string, ProbationPlan['decision']>;
}

export interface SimulationChange {
  employeeId: string;
  department?: string;
  branchId?: string;
  managerId?: string | null;
  status?: EmployeeStatus;
}

interface HrStoreValue extends PersistedState {
  byId: Record<string, Employee>;
  logActivity: (entry: Omit<ActivityEntry, 'id' | 'at' | 'actorId'> & {actorId?: string;}) => void;
  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, patch: Partial<Employee>) => void;
  promoteEmployee: (id: string, toTitle: string, newSalary: number) => void;
  transferEmployee: (id: string, department: string, branchId: string) => void;
  setManager: (id: string, managerId: string | null) => void;
  setStatus: (id: string, status: EmployeeStatus) => void;
  addNote: (employeeId: string, body: string) => void;
  toggleOnboardingTask: (employeeId: string, taskId: string) => void;
  setAlertStatus: (alertId: string, status: AlertStatus) => void;
  setSuccessionMark: (key: string, readiness: Readiness) => void;
  setProbationDecision: (employeeId: string, decision: ProbationPlan['decision']) => void;
  applySimulation: (changes: SimulationChange[], label: string) => void;
  resetWorkspace: () => void;
  hasLocalChanges: boolean;
}

const emptyState: PersistedState = {
  employees: seedEmployees,
  activity: seedActivity,
  notes: [],
  onboarding: {},
  alertStatus: {},
  successionMarks: {},
  probationDecisions: {}
};

const HrStoreContext = createContext<HrStoreValue | null>(null);

function nowStamp(): string {
  return new Date().toISOString();
}

function makeId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function HrStoreProvider({ children }: {children: React.ReactNode;}) {
  const [state, setState] = useState<PersistedState>(() => {
    const stored = loadState<PersistedState | null>(STORE_KEY, null);
    if (!stored) return emptyState;
    return { ...emptyState, ...stored };
  });
  const [hasLocalChanges, setHasLocalChanges] = useState(
    () => loadState<PersistedState | null>(STORE_KEY, null) !== null
  );

  useEffect(() => {
    saveState(STORE_KEY, state);
  }, [state]);

  const commit = useCallback((updater: (prev: PersistedState) => PersistedState) => {
    setHasLocalChanges(true);
    setState(updater);
  }, []);

  const pushActivity = useCallback(
    (prev: PersistedState, entry: Omit<ActivityEntry, 'id' | 'at'>): ActivityEntry[] => [
    { ...entry, id: makeId('act'), at: nowStamp() },
    ...prev.activity],

    []
  );

  const logActivity = useCallback<HrStoreValue['logActivity']>(
    (entry) => {
      commit((prev) => ({
        ...prev,
        activity: pushActivity(prev, { ...entry, actorId: entry.actorId ?? currentUserId })
      }));
    },
    [commit, pushActivity]
  );

  const patch = useCallback(
    (
    id: string,
    changes: Partial<Employee>,
    audit: {action: ActivityAction;field: string | null;oldValue: string | null;newValue: string | null;}) =>
    {
      commit((prev) => ({
        ...prev,
        employees: prev.employees.map((person) => person.id === id ? { ...person, ...changes } : person),
        activity: pushActivity(prev, { ...audit, employeeId: id, actorId: currentUserId })
      }));
    },
    [commit, pushActivity]
  );

  const value = useMemo<HrStoreValue>(() => {
    const byId: Record<string, Employee> = {};
    state.employees.forEach((person) => {
      byId[person.id] = person;
    });

    return {
      ...state,
      byId,
      hasLocalChanges,
      logActivity,
      addEmployee: (employee) => {
        commit((prev) => ({
          ...prev,
          employees: [...prev.employees, employee],
          activity: pushActivity(prev, {
            action: 'Employee created',
            employeeId: employee.id,
            actorId: currentUserId,
            field: null,
            oldValue: null,
            newValue: `${fullName(employee)} · ${employee.jobTitle}`
          })
        }));
      },
      updateEmployee: (id, changes) => {
        const before = byId[id];
        const field = Object.keys(changes)[0] ?? null;
        patch(id, changes, {
          action: 'Employee updated',
          field,
          oldValue: before && field ? String((before as unknown as Record<string, unknown>)[field] ?? '—') : null,
          newValue: field ? String((changes as unknown as Record<string, unknown>)[field] ?? '—') : null
        });
      },
      promoteEmployee: (id, toTitle, newSalary) => {
        const before = byId[id];
        if (!before) return;
        patch(
          id,
          { jobTitle: toTitle, salary: newSalary, lastPromotionDate: nowStamp().slice(0, 10) },
          {
            action: 'Employee promoted',
            field: 'jobTitle',
            oldValue: `${before.jobTitle} · ${before.salary.toLocaleString()}`,
            newValue: `${toTitle} · ${newSalary.toLocaleString()}`
          }
        );
      },
      transferEmployee: (id, department, branchId) => {
        const before = byId[id];
        if (!before) return;
        patch(
          id,
          { department, branchId },
          {
            action: 'Employee transferred',
            field: 'department',
            oldValue: `${before.department} · ${before.branchId}`,
            newValue: `${department} · ${branchId}`
          }
        );
      },
      setManager: (id, managerId) => {
        const before = byId[id];
        patch(id, { managerId }, {
          action: 'Manager changed',
          field: 'managerId',
          oldValue: before?.managerId ? byId[before.managerId] ? fullName(byId[before.managerId]) : before.managerId : 'None',
          newValue: managerId ? byId[managerId] ? fullName(byId[managerId]) : managerId : 'None'
        });
      },
      setStatus: (id, status) => {
        const before = byId[id];
        patch(id, { status }, {
          action: 'Status changed',
          field: 'status',
          oldValue: before?.status ?? null,
          newValue: status
        });
      },
      addNote: (employeeId, body) => {
        commit((prev) => ({
          ...prev,
          notes: [
          { id: makeId('note'), employeeId, authorId: currentUserId, createdAt: nowStamp(), body, pinned: false },
          ...prev.notes],

          activity: pushActivity(prev, {
            action: 'Note added',
            employeeId,
            actorId: currentUserId,
            field: 'notes',
            oldValue: null,
            newValue: body.slice(0, 60)
          })
        }));
      },
      toggleOnboardingTask: (employeeId, taskId) => {
        commit((prev) => {
          const done = prev.onboarding[employeeId] ?? [];
          const next = done.includes(taskId) ? done.filter((item) => item !== taskId) : [...done, taskId];
          return {
            ...prev,
            onboarding: { ...prev.onboarding, [employeeId]: next },
            activity: pushActivity(prev, {
              action: 'Onboarding task updated',
              employeeId,
              actorId: currentUserId,
              field: taskId,
              oldValue: done.includes(taskId) ? 'Complete' : 'Outstanding',
              newValue: done.includes(taskId) ? 'Outstanding' : 'Complete'
            })
          };
        });
      },
      setAlertStatus: (alertId, status) => {
        commit((prev) => ({
          ...prev,
          alertStatus: { ...prev.alertStatus, [alertId]: status },
          activity: pushActivity(prev, {
            action: 'Alert updated',
            employeeId: null,
            actorId: currentUserId,
            field: alertId,
            oldValue: prev.alertStatus[alertId] ?? 'Open',
            newValue: status
          })
        }));
      },
      setSuccessionMark: (key, readiness) => {
        commit((prev) => ({
          ...prev,
          successionMarks: { ...prev.successionMarks, [key]: readiness },
          activity: pushActivity(prev, {
            action: 'Succession updated',
            employeeId: key.split('::')[1] ?? null,
            actorId: currentUserId,
            field: 'readiness',
            oldValue: prev.successionMarks[key] ?? 'Auto-calculated',
            newValue: readiness
          })
        }));
      },
      setProbationDecision: (employeeId, decision) => {
        commit((prev) => ({
          ...prev,
          probationDecisions: { ...prev.probationDecisions, [employeeId]: decision },
          employees:
          decision === 'Confirm' ?
          prev.employees.map((person) =>
          person.id === employeeId ? { ...person, status: 'Active' as EmployeeStatus } : person
          ) :
          prev.employees,
          activity: pushActivity(prev, {
            action: 'Probation decision',
            employeeId,
            actorId: currentUserId,
            field: 'probation',
            oldValue: prev.probationDecisions[employeeId] ?? 'Pending',
            newValue: decision
          })
        }));
      },
      applySimulation: (changes, label) => {
        commit((prev) => ({
          ...prev,
          employees: prev.employees.map((person) => {
            const change = changes.find((item) => item.employeeId === person.id);
            if (!change) return person;
            return {
              ...person,
              department: change.department ?? person.department,
              branchId: change.branchId ?? person.branchId,
              managerId: change.managerId !== undefined ? change.managerId : person.managerId,
              status: change.status ?? person.status
            };
          }),
          activity: pushActivity(prev, {
            action: 'Simulation applied',
            employeeId: null,
            actorId: currentUserId,
            field: 'workforce',
            oldValue: `${changes.length} people`,
            newValue: label
          })
        }));
      },
      resetWorkspace: () => {
        clearState(STORE_KEY);
        setHasLocalChanges(false);
        setState(emptyState);
      }
    };
  }, [state, hasLocalChanges, commit, logActivity, patch, pushActivity]);

  return <HrStoreContext.Provider value={value}>{children}</HrStoreContext.Provider>;
}

export function useHrStore(): HrStoreValue {
  const context = useContext(HrStoreContext);
  if (!context) throw new Error('useHrStore must be used inside HrStoreProvider');
  return context;
}

/** Resolves a display name from the live store, falling back to a dash. */
export function useEmployeeName(): (id: string | null | undefined) => string {
  const { byId } = useHrStore();
  return useCallback(
    (id) => {
      if (!id) return '—';
      const person = byId[id];
      return person ? fullName(person) : '—';
    },
    [byId]
  );
}