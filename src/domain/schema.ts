import { z } from 'zod';
import type { PlanningGoal, PlanningGoalInput, ReadingItem } from './types';

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

const dateSchema = z.string().refine(isIsoDate, 'Use a valid date in YYYY-MM-DD format');

const itemSchema = z.object({
  id: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1, 'Book title is required'),
  totalPages: z.number().int().positive(),
  remainingPages: z.number().int().nonnegative(),
  difficulty: z.enum(['light', 'standard', 'technical']),
  required: z.boolean(),
}).refine((item) => item.remainingPages <= item.totalPages, {
  message: 'Remaining pages cannot exceed total pages',
  path: ['remainingPages'],
});

const goalSchema = z.object({
  id: z.string().trim().min(1).optional(),
  readerName: z.string().trim().min(1, 'Reader name is required'),
  deadline: dateSchema,
  items: z.array(itemSchema).min(1, 'Add at least one book'),
  pacePagesPerHour: z.number().positive('Reading pace must be positive'),
  maxSessionMinutes: z.number().int().positive('Session length must be positive'),
  availability: z.array(z.object({ date: dateSchema, minutes: z.number().int().nonnegative() })),
  blackoutDates: z.array(dateSchema),
});

export function stableId(prefix: string, input: string): string {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `${prefix}-${(hash >>> 0).toString(36)}`;
}

export function normalizeGoal(input: unknown): PlanningGoal {
  const parsed = goalSchema.parse(input) as PlanningGoalInput;
  const availabilityByDate = new Map<string, number>();
  for (const day of parsed.availability) {
    availabilityByDate.set(day.date, (availabilityByDate.get(day.date) ?? 0) + day.minutes);
  }
  const availability = Array.from(availabilityByDate, ([date, minutes]) => ({ date, minutes }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!availability.some((day) => day.date <= parsed.deadline && day.minutes > 0)) {
    throw new Error('Available reading time is required before the deadline');
  }

  const items: ReadingItem[] = parsed.items.map((item, index) => ({
    ...item,
    id: item.id ?? stableId('item', `${item.title}:${item.totalPages}:${index}`),
  }));
  const id = parsed.id ?? stableId('goal', JSON.stringify({ ...parsed, items, availability }));
  return {
    ...parsed,
    id,
    items,
    availability,
    blackoutDates: [...new Set(parsed.blackoutDates)].sort(),
  };
}
