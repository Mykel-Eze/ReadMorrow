import { describe, expect, it, vi } from 'vitest';
import { evaluationCases } from '@/data/scenarios';
import { resumeWithApproval, runAgent } from './runtime';

describe('ReadMorrow agent runtime', () => {
  it('stops for approval instead of persisting a goal-changing alternative', async () => {
    const persistApprovedPlan = vi.fn();
    const result = await runAgent({
      goal: evaluationCases[4].goal,
      seed: evaluationCases[4].seed,
      persistApprovedPlan,
    });

    expect(result.run.status).toBe('needs_approval');
    expect(result.proposal?.alternatives.length).toBeGreaterThan(0);
    expect(persistApprovedPlan).not.toHaveBeenCalled();
  });

  it('attempts planning and repair no more than twice', async () => {
    const result = await runAgent({ goal: evaluationCases[11].goal, seed: evaluationCases[11].seed });
    expect(result.run.attempts).toBeLessThanOrEqual(2);
  });

  it('persists only after explicit approval of the exact alternative', async () => {
    const persistApprovedPlan = vi.fn();
    const pending = await runAgent({ goal: evaluationCases[4].goal, seed: evaluationCases[4].seed });
    const alternativeId = pending.proposal?.alternatives[0].id;
    expect(alternativeId).toBeTruthy();

    const approved = await resumeWithApproval({
      result: pending,
      alternativeId,
      approvedAt: '2026-08-31T12:00:00.000Z',
      persistApprovedPlan,
    });

    expect(approved.run.status).toBe('approved');
    expect(approved.proposal?.approvedAt).toBe('2026-08-31T12:00:00.000Z');
    expect(approved.proposal?.issues.filter((issue) => issue.severity === 'blocking')).toEqual([]);
    expect(persistApprovedPlan).toHaveBeenCalledOnce();
  });

  it('fails safely on invalid input and records the failure trajectory', async () => {
    const result = await runAgent({ goal: evaluationCases[7].goal, seed: evaluationCases[7].seed });
    expect(result.run.status).toBe('failed');
    expect(result.proposal).toBeNull();
    expect(result.run.trajectory.at(-1)?.phase).toBe('final');
  });
});
