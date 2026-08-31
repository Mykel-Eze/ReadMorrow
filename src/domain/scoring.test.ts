import { expect, it } from 'vitest';
import { evaluationCases } from '@/data/scenarios';
import { normalizeGoal } from './schema';
import { allocateSessions } from './planning';
import { scorePlan } from './scoring';

it('marks a verified, reproducible plan as successful', () => {
  const goal = normalizeGoal(evaluationCases[0].goal);
  const proposal = allocateSessions(goal, 'score');
  expect(scorePlan(goal, proposal, { replayMatched: true, executionMs: 2 })).toMatchObject({ verifiedPlanSuccess: true, blockingViolations: 0, unallocatedRequiredPages: 0, overloadMinutes: 0, replayMatched: true });
});
