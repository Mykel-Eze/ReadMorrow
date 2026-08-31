import { describe, expect, it } from 'vitest';
import { normalizeGoal } from './schema';

function validGoal(overrides: Record<string, unknown> = {}) {
  return {
    id: 'goal-schema',
    readerName: '  Amara  ',
    deadline: '2026-09-18',
    pacePagesPerHour: 30,
    maxSessionMinutes: 60,
    items: [{ id: 'book-a', title: '  Systems in Practice  ', totalPages: 240, remainingPages: 180, difficulty: 'technical', required: true }],
    availability: [{ date: '2026-09-03', minutes: 45 }, { date: '2026-09-02', minutes: 30 }],
    blackoutDates: ['2026-09-04', '2026-09-04'],
    ...overrides,
  };
}

describe('normalizeGoal', () => {
  it('trims labels, deduplicates blackout dates, and sorts availability', () => {
    const goal = normalizeGoal(validGoal());
    expect(goal.readerName).toBe('Amara');
    expect(goal.items[0].title).toBe('Systems in Practice');
    expect(goal.blackoutDates).toEqual(['2026-09-04']);
    expect(goal.availability.map((day) => day.date)).toEqual(['2026-09-02', '2026-09-03']);
  });

  it('rejects goals with no available minutes', () => {
    expect(() => normalizeGoal(validGoal({ availability: [] }))).toThrow(/available reading time/i);
  });

  it('rejects impossible calendar dates', () => {
    expect(() => normalizeGoal(validGoal({ deadline: '2026-02-30' }))).toThrow(/date/i);
  });
});
