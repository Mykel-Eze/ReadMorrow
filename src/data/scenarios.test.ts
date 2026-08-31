import { describe, expect, it } from 'vitest';
import { normalizeGoal } from '@/domain/schema';
import { evaluationCases } from './scenarios';

describe('evaluationCases', () => {
  it('contains twelve unique, versioned, synthetic cases', () => {
    expect(evaluationCases).toHaveLength(12);
    expect(new Set(evaluationCases.map((item) => item.id)).size).toBe(12);
    expect(evaluationCases.every((item) => item.version === 1)).toBe(true);
    expect(JSON.stringify(evaluationCases)).not.toMatch(/@|https?:\/\//);
  });

  it('normalizes every planning case and intentionally rejects the invalid-input case', () => {
    for (const testCase of evaluationCases) {
      if (testCase.tags.includes('invalid_input')) {
        expect(() => normalizeGoal(testCase.goal)).toThrow(/available reading time/i);
      } else {
        expect(() => normalizeGoal(testCase.goal)).not.toThrow();
      }
    }
  });
});
