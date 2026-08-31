import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Providers } from '@/app/Providers';
import { IntakePage } from './IntakePage';

describe('IntakePage', () => {
  it('requires declared reading availability before planning', async () => {
    const user = userEvent.setup();
    render(<Providers><MemoryRouter initialEntries={['/plan/new']}><IntakePage /></MemoryRouter></Providers>);
    await user.click(await screen.findByRole('button', { name: /build my plan/i }));
    expect(await screen.findByText(/available reading time is required/i)).toBeVisible();
  });
});
