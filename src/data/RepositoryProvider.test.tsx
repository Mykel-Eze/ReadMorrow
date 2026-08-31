import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { DemoRepository } from './repository';
import { RepositoryProvider, useRepository } from './RepositoryProvider';

function Probe() {
  const { mode, ready } = useRepository();
  return <div>{ready ? mode : 'loading'}</div>;
}

describe('RepositoryProvider', () => {
  it('falls back to memory when IndexedDB initialization is unavailable', async () => {
    const unavailable = {
      initialize: async () => { throw new Error('IndexedDB blocked'); },
    } as unknown as DemoRepository;

    render(
      <RepositoryProvider repositoryFactory={() => unavailable}>
        <Probe />
      </RepositoryProvider>,
    );

    await waitFor(() => expect(screen.getByText('memory')).toBeInTheDocument());
  });
});
