import type { Difficulty } from './types';

export const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = {
  light: 0.8,
  standard: 1,
  technical: 1.35,
};

export function estimateMinutes({ pages, pacePagesPerHour, difficulty }: { pages: number; pacePagesPerHour: number; difficulty: Difficulty }): number {
  if (pages <= 0) return 0;
  return Math.ceil((pages / pacePagesPerHour) * 60 * DIFFICULTY_MULTIPLIER[difficulty]);
}

export function pageCapacity({ minutes, pacePagesPerHour, difficulty }: { minutes: number; pacePagesPerHour: number; difficulty: Difficulty }): number {
  return Math.max(0, Math.floor((minutes / 60) * pacePagesPerHour / DIFFICULTY_MULTIPLIER[difficulty]));
}
