import { stableId } from './schema';
import type { PlanningGoal, PlanProposal, PlanSession } from './types';
import { estimateMinutes } from './workload';
import { verifyPlan } from './verification';

export function createBaseline(goal: PlanningGoal): PlanProposal {
  const blackoutDates = new Set(goal.blackoutDates);
  const dates = goal.availability.filter((day) => day.minutes > 0 && day.date <= goal.deadline && !blackoutDates.has(day.date)).map((day) => day.date);
  const sessions: PlanSession[] = [];
  if (dates.length > 0) {
    for (const item of goal.items) {
      const even = Math.floor(item.remainingPages / dates.length);
      let remainder = item.remainingPages % dates.length;
      dates.forEach((date, index) => {
        const pages = even + (remainder > 0 ? 1 : 0);
        remainder = Math.max(0, remainder - 1);
        if (pages === 0) return;
        sessions.push({ id: stableId('baseline', `${goal.id}:${item.id}:${date}:${index}`), date, itemId: item.id, pages, estimatedMinutes: estimateMinutes({ pages, pacePagesPerHour: goal.pacePagesPerHour, difficulty: item.difficulty }), status: 'proposed' });
      });
    }
  }
  const issues = verifyPlan(goal, sessions);
  return { id: `baseline-${goal.id}`, goalId: goal.id, goal, sessions, issues, rationale: ['Divided raw pages evenly across every available date.'], alternatives: [], selectedAlternativeId: null, approvedAt: null };
}
