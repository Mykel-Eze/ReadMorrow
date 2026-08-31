import { createToolRegistry } from '@/agent/tools';
import { stableId } from '@/domain/schema';
import type { PlanningGoal, PlanProposal } from '@/domain/types';

export function createRecoveryProposal(goal: PlanningGoal, approvedPlan: PlanProposal, missedSessionId: string, seed: string): PlanProposal {
  if (!approvedPlan.approvedAt) throw new Error('Only an approved plan can be recovered.');
  const missed = approvedPlan.sessions.find((session) => session.id === missedSessionId);
  if (!missed) throw new Error('Missed session not found.');
  const preserved = approvedPlan.sessions.map((session) => session.id === missedSessionId ? { ...session, status: 'missed' as const } : { ...session });
  const consumedByDate = new Map<string, number>();
  for (const session of preserved.filter((session) => session.status !== 'missed')) consumedByDate.set(session.date, (consumedByDate.get(session.date) ?? 0) + session.estimatedMinutes);
  const missedItem = goal.items.find((item) => item.id === missed.itemId)!;
  const residualGoal: PlanningGoal = { ...goal, id: stableId('goal', `${goal.id}:${seed}:recovery`), items: [{ ...missedItem, totalPages: Math.max(missed.pages, missedItem.totalPages), remainingPages: missed.pages, required: true }], availability: goal.availability.filter((window) => window.date >= missed.date).map((window) => ({ ...window, minutes: Math.max(0, window.minutes - (consumedByDate.get(window.date) ?? 0)) })) };
  const tools = createToolRegistry();
  const replacement = tools.allocateSessions(residualGoal, seed);
  const sessions = [...preserved, ...replacement.sessions.map((session) => ({ ...session, status: 'proposed' as const }))];
  const issues = tools.verifyPlan(goal, sessions);
  return { id: stableId('proposal', `${approvedPlan.id}:${seed}:recovery`), goalId: goal.id, goal, sessions, issues, rationale: [`Marked the ${missed.date} session as missed without changing the approved record.`, 'Reallocated only the missed pages into remaining declared capacity.'], alternatives: issues.some((issue) => issue.severity === 'blocking') ? tools.proposeAlternatives(goal, issues) : [], selectedAlternativeId: null, approvedAt: null };
}
