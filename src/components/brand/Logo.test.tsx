import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Logo } from './Logo';

describe('Logo', () => {
  it('renders an accessible svg with the brand label', () => {
    render(<Logo />);
    const svg = screen.getByRole('img', { name: 'ReadMorrow' });
    expect(svg).toBeInTheDocument();
    // checkpoint + two pages + one route
    expect(svg.querySelector('circle')).toBeInTheDocument();
    expect(svg.querySelectorAll('path')).toHaveLength(3);
  });

  it('shows the wordmark in the full variant', () => {
    render(<Logo variant="full" />);
    expect(screen.getByText('Morrow')).toBeInTheDocument();
  });

  it('hides the wordmark in the mark variant', () => {
    render(<Logo variant="mark" />);
    expect(screen.queryByText('Wyse')).not.toBeInTheDocument();
  });
});
