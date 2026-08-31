import { describe, expect, it } from 'vitest';
import { evaluationCases } from '@/data/scenarios';
import { evaluateAll, evaluateCase } from './evaluate';

describe('deterministic evaluator', () => {
  it('feeds identical normalized input to the baseline and agent', async () => {
    const result = await evaluateCase(evaluationCases[0]);
    expect(result.baseline.inputDigest).toBe(result.agent.inputDigest);
  });

  it('replays every valid agent outcome exactly', async () => {
    const report = await evaluateAll(evaluationCases);
    expect(report.summary.validCases).toBe(11);
    expect(report.cases.filter((entry) => entry.valid).every((entry) => entry.agent.metrics.replayMatched)).toBe(true);
  });

  it('reports the invalid synthetic case as a safe expected rejection', async () => {
    const result = await evaluateCase(evaluationCases[7]);
    expect(result.valid).toBe(false);
    expect(result.handledAsExpected).toBe(true);
    expect(result.agent.status).toBe('failed');
  });
});
