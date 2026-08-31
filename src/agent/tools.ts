import { allocateSessions, repairPlan } from '@/domain/planning';
import { normalizeGoal } from '@/domain/schema';
import type { GoalAlternative, PlanningGoal, PlanProposal, PlanSession, VerificationIssue } from '@/domain/types';
import { verifyPlan } from '@/domain/verification';
import { estimateMinutes } from '@/domain/workload';
import { stableId } from '@/domain/schema';

export interface WorkloadEstimate {
  requiredPages: number;
  requiredMinutes: number;
  availableMinutes: number;
}

export interface ToolRegistry {
  normalizeGoal(input: unknown): PlanningGoal;
  estimateWorkload(goal: PlanningGoal): WorkloadEstimate;
  allocateSessions(goal: PlanningGoal, seed: string): PlanProposal;
  verifyPlan(goal: PlanningGoal, sessions: PlanSession[]): VerificationIssue[];
  repairPlan(goal: PlanningGoal, proposal: PlanProposal, seed: string): PlanProposal;
  proposeAlternatives(goal: PlanningGoal, issues: VerificationIssue[]): GoalAlternative[];
}

function estimateWorkload(goal: PlanningGoal): WorkloadEstimate {
  const blackouts = new Set(goal.blackoutDates);
  return {
    requiredPages: goal.items.filter((item) => item.required).reduce((sum, item) => sum + item.remainingPages, 0),
    requiredMinutes: goal.items.filter((item) => item.required).reduce(
      (sum, item) => sum + estimateMinutes({ pages: item.remainingPages, pacePagesPerHour: goal.pacePagesPerHour, difficulty: item.difficulty }),
      0,
    ),
    availableMinutes: goal.availability
      .filter((window) => window.date <= goal.deadline && !blackouts.has(window.date))
      .reduce((sum, window) => sum + window.minutes, 0),
  };
}

function addUtcDays(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00.000Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

function proposeAlternatives(goal: PlanningGoal, _issues: VerificationIssue[]): GoalAlternative[] {
  const draft = allocateSessions(goal, 'alternative-capacity');
  const scheduled = new Map<string, number>();
  for (const session of draft.sessions) scheduled.set(session.itemId, (scheduled.get(session.itemId) ?? 0) + session.pages);

  const reducedGoal: PlanningGoal = {
    ...goal,
    items: goal.items.map((item) => ({ ...item, remainingPages: Math.min(item.remainingPages, scheduled.get(item.id) ?? 0) })),
  };

  const workload = estimateWorkload(goal);
  const usableDays = Math.max(1, goal.availability.filter((window) => !goal.blackoutDates.includes(window.date)).length);
  const minutesPerDay = Math.max(goal.maxSessionMinutes, Math.ceil(workload.requiredMinutes / usableDays) + goal.maxSessionMinutes);
  const timeGoal: PlanningGoal = {
    ...goal,
    availability: goal.availability.map((window) =>
      goal.blackoutDates.includes(window.date) ? window : { ...window, minutes: Math.max(window.minutes, minutesPerDay) },
    ),
  };

  const typicalMinutes = Math.max(
    goal.maxSessionMinutes,
    Math.round(workload.availableMinutes / usableDays) || goal.maxSessionMinutes,
  );
  const extraDays = Math.max(1, Math.ceil(Math.max(0, workload.requiredMinutes - workload.availableMinutes) / typicalMinutes));
  const extendedAvailability = [...goal.availability];
  for (let index = 1; index <= extraDays; index += 1) {
    extendedAvailability.push({ date: addUtcDays(goal.deadline, index), minutes: typicalMinutes });
  }
  const extendedGoal: PlanningGoal = {
    ...goal,
    deadline: addUtcDays(goal.deadline, extraDays),
    availability: extendedAvailability,
  };

  return [
    {
      id: stableId('alternative', `${goal.id}:reduce_scope`),
      kind: 'reduce_scope',
      label: 'Read a focused scope',
      description: `Fit ${reducedGoal.items.reduce((sum, item) => sum + item.remainingPages, 0)} pages into the time already available.`,
      goal: reducedGoal,
    },
    {
      id: stableId('alternative', `${goal.id}:add_time`),
      kind: 'add_time',
      label: 'Add reading time',
      description: `Increase usable days to roughly ${minutesPerDay} minutes each while keeping the deadline and scope.`,
      goal: timeGoal,
    },
    {
      id: stableId('alternative', `${goal.id}:extend_deadline`),
      kind: 'extend_deadline',
      label: 'Extend the deadline',
      description: `Keep the full scope and extend the deadline to ${extendedGoal.deadline}.`,
      goal: extendedGoal,
    },
  ];
}

export function createToolRegistry(): ToolRegistry {
  return {
    normalizeGoal,
    estimateWorkload,
    allocateSessions,
    verifyPlan,
    repairPlan,
    proposeAlternatives,
  };
}
