import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { runAgent } from '@/agent/runtime';
import { evaluationCases } from '@/data/scenarios';
import { MemoryDemoRepository } from '@/data/memoryRepository';
import { RepositoryProvider } from '@/data/RepositoryProvider';
import { RunPage } from './RunPage';

describe('RunPage approval boundary', () => {
  it('persists an infeasible plan only after the reader selects and approves an exact change', async () => {
    const user = userEvent.setup();
    const repository = new MemoryDemoRepository();
    await repository.initialize();
    const result = await runAgent({ goal: evaluationCases[4].goal, seed: evaluationCases[4].seed });
    await repository.saveRun(result.run);
    await repository.saveProposal(result.proposal!);

    render(<RepositoryProvider repositoryFactory={() => repository}><MemoryRouter initialEntries={[`/run/${result.run.id}?proposal=${result.proposal!.id}`]}><Routes><Route path="/run/:runId" element={<RunPage />} /><Route path="/plans/:planId" element={<p>Approved destination</p>} /></Routes></MemoryRouter></RepositoryProvider>);

    expect(await screen.findByRole('heading', { level: 1, name: /needs your approval/i })).toBeVisible();
    expect(await repository.listApprovedPlans()).toEqual([]);
    await user.click(screen.getByRole('radio', { name: /read a focused scope/i }));
    await user.click(screen.getByRole('button', { name: /approve this change/i }));
    expect(await repository.listApprovedPlans()).toHaveLength(1);
    expect(await screen.findByText('Approved destination')).toBeVisible();
  });
});
