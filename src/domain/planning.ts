import { stableId } from './schema';
import type { PlanningGoal, PlanProposal, PlanSession, ReadingItem } from './types';
import { estimateMinutes, pageCapacity } from './workload';
import { verifyPlan } from './verification';

const DIFFICULTY_ORDER: Record<ReadingItem['difficulty'], number> = { technical: 0, standard: 1, light: 2 };

export function allocateSessions(goal: PlanningGoal, seed: string): PlanProposal {
  const blackouts = new Set(goal.blackoutDates);
  const days = goal.availability
    .filter((day) => day.minutes > 0 && day.date <= goal.deadline && !blackouts.has(day.date))
    .map((day) => ({ ...day, remainingMinutes: day.minutes }));
  const items = [...goal.items].sort((a, b) => Number(b.required) - Number(a.required) || DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || a.id.localeCompare(b.id));
  const sessions: PlanSession[] = [];

  for (const item of items) {
    let remainingPages = item.remainingPages;
    for (const day of days) {
      while (remainingPages > 0 && day.remainingMinutes > 0) {
        const availableMinutes = Math.min(day.remainingMinutes, goal.maxSessionMinutes);
        const capacity = pageCapacity({ minutes: availableMinutes, pacePagesPerHour: goal.pacePagesPerHour, difficulty: item.difficulty });
        if (capacity <= 0) break;
        const pages = Math.min(remainingPages, capacity);
        const estimatedMinutes = estimateMinutes({ pages, pacePagesPerHour: goal.pacePagesPerHour, difficulty: item.difficulty });
        const index = sessions.length;
        sessions.push({ id: stableId('session', `${seed}:${day.date}:${item.id}:${index}`), date: day.date, itemId: item.id, pages, estimatedMinutes, status: 'proposed' });
        day.remainingMinutes -= estimatedMinutes;
        remainingPages -= pages;
      }
      if (remainingPages === 0) break;
    }
  }

  const issues = verifyPlan(goal, sessions);
  return { id: stableId('proposal', `${goal.id}:${seed}`), goalId: goal.id, goal, sessions, issues, rationale: ['Prioritized required and difficult reading.', 'Respected blackout dates, daily capacity, and maximum session length.'], alternatives: [], selectedAlternativeId: null, approvedAt: null };
}

export function repairPlan(goal: PlanningGoal, draft: PlanProposal, seed: string): PlanProposal {
  const repaired = allocateSessions(goal, `${seed}:repair`);
  return { ...repaired, rationale: [...repaired.rationale, `Rebalanced ${draft.sessions.length} draft session${draft.sessions.length === 1 ? '' : 's'} after verification.`] };
}
