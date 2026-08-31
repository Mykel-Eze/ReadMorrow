import { describe, expect, it } from 'vitest';
import { evaluationCases } from '@/data/scenarios';
import { normalizeGoal } from './schema';
import { allocateSessions, repairPlan } from './planning';
import { verifyPlan } from './verification';

describe('constraint-aware planning', () => {
  it('allocates a feasible case without blocking issues', () => {
    const goal = normalizeGoal(evaluationCases[0].goal);
    const proposal = allocateSessions(goal, evaluationCases[0].seed);
    expect(verifyPlan(goal, proposal.sessions).filter((issue) => issue.severity === 'blocking')).toEqual([]);
  });

  it('repairs without changing deadline, scope, or declared availability', () => {
    const goal = normalizeGoal(evaluationCases[3].goal);
    const draft = { ...allocateSessions(goal, 'draft'), sessions: [{ id: 'overloaded', date: '2026-09-01', itemId: goal.items[0].id, pages: 120, estimatedMinutes: 240, status: 'proposed' as const }] };
    const repaired = repairPlan(goal, draft, 'repair');
    expect(repaired.goal).toEqual(goal);
    expect(repaired.sessions.reduce((sum, session) => sum + session.pages, 0)).toBe(120);
    expect(repaired.issues.filter((issue) => issue.severity === 'blocking')).toEqual([]);
  });
});
