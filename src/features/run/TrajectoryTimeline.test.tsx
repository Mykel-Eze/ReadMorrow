import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { runAgent } from '@/agent/runtime';
import { evaluationCases } from '@/data/scenarios';
import { TrajectoryTimeline } from './TrajectoryTimeline';

describe('TrajectoryTimeline', () => {
  it('shows the tool and human-checkpoint summaries', async () => {
    const result = await runAgent({ goal: evaluationCases[0].goal, seed: evaluationCases[0].seed });
    render(<TrajectoryTimeline events={result.run.trajectory} />);
    expect(screen.getByText('Normalize goal')).toBeVisible();
    expect(screen.getByText('Approval required')).toBeVisible();
  });
});
