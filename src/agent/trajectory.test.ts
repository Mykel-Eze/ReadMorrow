import { describe, expect, it } from 'vitest';
import { createTrajectory, exportTrajectory } from './trajectory';

describe('trajectory export', () => {
  it('is deterministic and redacts credential-like values', () => {
    const trajectory = createTrajectory('run-1');
    trajectory.add('observation', 'Input received', 'Reader supplied a goal.', {
      password: 'do-not-export',
      note: 'contact reader@example.com',
    });

    const first = exportTrajectory(trajectory.events());
    const second = exportTrajectory(trajectory.events());

    expect(first).toEqual(second);
    expect(JSON.stringify(first)).not.toContain('do-not-export');
    expect(JSON.stringify(first)).not.toContain('reader@example.com');
    expect(JSON.stringify(first)).toContain('[REDACTED]');
  });
});
