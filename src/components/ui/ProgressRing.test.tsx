import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProgressRing } from './ProgressRing';

describe('ProgressRing', () => {
  it('exposes the rounded percent via aria', () => {
    render(<ProgressRing percent={63.7} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '64');
  });

  it('renders a full track (offset 0) at 100%', () => {
    render(<ProgressRing percent={100} size={72} strokeWidth={7} />);
    const value = screen.getByTestId('progress-value');
    expect(Number(value.getAttribute('stroke-dashoffset'))).toBeCloseTo(0, 5);
  });

  it('clamps out-of-range values', () => {
    render(<ProgressRing percent={250} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });
});
