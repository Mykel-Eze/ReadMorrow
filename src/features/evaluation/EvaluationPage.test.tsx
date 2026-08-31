import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EvaluationPage } from './EvaluationPage';

describe('EvaluationPage', () => {
  it('labels the primary metric, fair baseline, and valid-case denominator', () => {
    render(<EvaluationPage />);
    expect(screen.getByRole('heading', { name: /baseline versus readmorrow/i })).toBeVisible();
    expect(screen.getByText(/verified plan success/i)).toBeVisible();
    expect(screen.getByText(/same normalized input/i)).toBeVisible();
    expect(screen.getAllByText(/11 valid planning cases/i).length).toBeGreaterThan(0);
  });
});
