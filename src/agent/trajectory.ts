import type { TrajectoryEvent, TrajectoryPhase } from '@/domain/types';
import { stableId } from '@/domain/schema';

const BASE_TIME = Date.parse('2026-01-01T00:00:00.000Z');
const SENSITIVE_KEY = /token|secret|password|authorization|api.?key/i;
const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;

function redact(value: unknown, key = ''): unknown {
  if (SENSITIVE_KEY.test(key)) return '[REDACTED]';
  if (typeof value === 'string') return value.replace(EMAIL, '[REDACTED]');
  if (Array.isArray(value)) return value.map((entry) => redact(entry));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([entryKey, entry]) => [entryKey, redact(entry, entryKey)]));
  }
  return value;
}

export function createTrajectory(runId: string, initial: TrajectoryEvent[] = []) {
  const entries = [...initial];
  return {
    add(phase: TrajectoryPhase, label: string, summary: string, payload: Record<string, unknown> = {}) {
      const index = entries.length;
      entries.push({
        id: stableId('event', `${runId}:${index}:${phase}`),
        runId,
        index,
        phase,
        label,
        summary,
        payload,
        createdAt: new Date(BASE_TIME + index * 1_000).toISOString(),
      });
    },
    events: () => [...entries],
  };
}

export function exportTrajectory(events: TrajectoryEvent[]): TrajectoryEvent[] {
  return redact(events) as TrajectoryEvent[];
}
