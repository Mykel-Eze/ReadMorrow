import { describe, expect, it } from 'vitest';
import { normalizeGoal } from './schema';
import { verifyPlan } from './verification';

const goal = normalizeGoal({
  id: 'verify-goal', readerName: 'Ari', deadline: '2026-09-05', pacePagesPerHour: 30, maxSessionMinutes: 45,
  items: [{ id: 'verify-book', title: 'Verification Book', totalPages: 90, remainingPages: 90, difficulty: 'standard', required: true }],
  availability: [{ date: '2026-09-01', minutes: 45 }, { date: '2026-09-02', minutes: 45 }], blackoutDates: ['2026-09-02'],
});

describe('verifyPlan', () => {
  it('reports blackout, session cap, daily capacity, and unallocated pages with evidence', () => {
    const issues = verifyPlan(goal, [{ id: 'bad-session', date: '2026-09-02', itemId: 'verify-book', pages: 20, estimatedMinutes: 60, status: 'proposed' }]);
    expect(issues.map((issue) => issue.code)).toEqual(['BLACKOUT_CONFLICT', 'OVER_CAPACITY', 'SESSION_TOO_LONG', 'UNALLOCATED_PAGES']);
    expect(issues.find((issue) => issue.code === 'UNALLOCATED_PAGES')?.evidence.pages).toBe(70);
  });
});
