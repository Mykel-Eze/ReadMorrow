import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from './router';
import { ThemeProvider } from './ThemeProvider';

it('renders the ReadMorrow landing page without authentication', async () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/'] });
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );

  expect(
    await screen.findByRole('heading', { name: /a plan for the pages ahead/i }),
  ).toBeVisible();
});
