import { beforeEach, describe, expect, it } from 'vitest';
import { evaluationCases } from './scenarios';
import { runAgent } from '@/agent/runtime';
import { MemoryDemoRepository } from './memoryRepository';

describe('DemoRepository memory contract', () => {
  let repository: MemoryDemoRepository;

  beforeEach(async () => {
    repository = new MemoryDemoRepository();
    await repository.initialize();
  });

  it('seeds the versioned synthetic scenarios', async () => {
    expect(await repository.listScenarios()).toHaveLength(12);
  });

  it('does not expose a proposed plan as approved', async () => {
    const result = await runAgent({ goal: evaluationCases[0].goal, seed: evaluationCases[0].seed });
    expect(result.proposal).not.toBeNull();
    await repository.saveProposal(result.proposal!);
    expect(await repository.listApprovedPlans()).toEqual([]);
  });

  it('stores goals and runs by stable id, then resets only its own collections', async () => {
    const result = await runAgent({ goal: evaluationCases[0].goal, seed: evaluationCases[0].seed });
    await repository.saveGoal(result.proposal!.goal);
    await repository.saveRun(result.run);
    expect(await repository.getGoal(result.proposal!.goal.id)).toEqual(result.proposal!.goal);
    expect(await repository.getRun(result.run.id)).toEqual(result.run);

    await repository.reset();
    expect(await repository.listRuns()).toEqual([]);
    expect(await repository.getGoal(result.proposal!.goal.id)).toBeNull();
    expect(await repository.listScenarios()).toHaveLength(12);
  });

  it('rejects approval when a proposal still has blocking issues', async () => {
    const result = await runAgent({ goal: evaluationCases[4].goal, seed: evaluationCases[4].seed });
    await repository.saveProposal(result.proposal!);
    await expect(repository.approvePlan(result.proposal!.id, '2026-08-31T12:00:00.000Z')).rejects.toThrow(/blocking/i);
  });
});
