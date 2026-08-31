import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from './ThemeProvider';
import { AppShell } from './AppShell';

describe('AppShell', () => {
  it('shows the accessible brand and local synthetic-data disclosure', () => {
    render(<ThemeProvider><MemoryRouter><AppShell><p>Page</p></AppShell></MemoryRouter></ThemeProvider>);
    expect(screen.getByRole('img', { name: 'ReadMorrow' })).toBeVisible();
    expect(screen.getByText(/synthetic data/i)).toBeVisible();
    expect(screen.getByText(/no account, credentials, or external service/i)).toBeVisible();
  });
});
