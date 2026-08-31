import { describe, expect, it } from 'vitest';
import { evaluationCases } from '@/data/scenarios';
import { createToolRegistry } from './tools';

describe('agent tool registry', () => {
  it('exposes the bounded planning tools through one typed registry', () => {
    const tools = createToolRegistry();
    const goal = tools.normalizeGoal(evaluationCases[4].goal);
    const proposal = tools.allocateSessions(goal, evaluationCases[4].seed);
    const alternatives = tools.proposeAlternatives(goal, proposal.issues);

    expect(Object.keys(tools)).toEqual([
      'normalizeGoal',
      'estimateWorkload',
      'allocateSessions',
      'verifyPlan',
      'repairPlan',
      'proposeAlternatives',
    ]);
    expect(alternatives.map((alternative) => alternative.kind)).toEqual([
      'reduce_scope',
      'add_time',
      'extend_deadline',
    ]);
  });
});
