import { expect, it } from 'vitest';
import { estimateMinutes } from './workload';

it('applies the technical difficulty multiplier and rounds up minutes', () => {
  expect(estimateMinutes({ pages: 60, pacePagesPerHour: 30, difficulty: 'technical' })).toBe(162);
});
