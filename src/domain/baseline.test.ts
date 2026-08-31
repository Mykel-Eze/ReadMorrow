import { expect, it } from 'vitest';
import { normalizeGoal } from './schema';
import { createBaseline } from './baseline';
import { verifyPlan } from './verification';

it('divides raw pages evenly and reports results with the shared verifier', () => {
  const goal = normalizeGoal({ id: 'base-goal', readerName: 'Nia', deadline: '2026-09-02', pacePagesPerHour: 30, maxSessionMinutes: 120, items: [{ id: 'base-book', title: 'Even Split', totalPages: 101, remainingPages: 101, difficulty: 'standard', required: true }], availability: [{ date: '2026-09-01', minutes: 120 }, { date: '2026-09-02', minutes: 120 }], blackoutDates: [] });
  const result = createBaseline(goal);
  expect(result.sessions.map((session) => session.pages)).toEqual([51, 50]);
  expect(result.issues).toEqual(verifyPlan(goal, result.sessions));
});
