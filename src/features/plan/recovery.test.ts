import { describe, expect, it } from 'vitest';
import { resumeWithApproval, runAgent } from '@/agent/runtime';
import { evaluationCases } from '@/data/scenarios';
import { createRecoveryProposal } from './recovery';

describe('missed-session recovery', () => {
  it('creates a verified proposal without mutating the approved plan', async () => {
    const pending = await runAgent({ goal: evaluationCases[0].goal, seed: evaluationCases[0].seed });
    const approved = await resumeWithApproval({ result: pending, approvedAt: '2026-08-31T12:00:00.000Z' });
    const original = structuredClone(approved.proposal!);
    const missedId = approved.proposal!.sessions[0].id;

    const recovery = createRecoveryProposal(approved.proposal!.goal, approved.proposal!, missedId, 'recovery-01');

    expect(approved.proposal).toEqual(original);
    expect(recovery.approvedAt).toBeNull();
    expect(recovery.sessions.find((session) => session.id === missedId)?.status).toBe('missed');
    expect(recovery.issues.filter((issue) => issue.severity === 'blocking')).toEqual([]);
  });
});
