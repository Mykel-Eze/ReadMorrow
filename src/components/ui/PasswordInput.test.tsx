import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PasswordInput } from './Input';

describe('PasswordInput', () => {
  it('hides the value until the toggle is used', async () => {
    render(<PasswordInput label="Password" />);
    const field = screen.getByLabelText('Password');
    expect(field).toHaveAttribute('type', 'password');

    await userEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(field).toHaveAttribute('type', 'text');

    await userEvent.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(field).toHaveAttribute('type', 'password');
  });

  it('keeps what was typed when toggling', async () => {
    render(<PasswordInput label="Password" />);
    const field = screen.getByLabelText('Password');
    await userEvent.type(field, 'plan tomorrow');
    await userEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(field).toHaveValue('plan tomorrow');
  });

  it('exposes toggle state to assistive tech', async () => {
    render(<PasswordInput label="Password" />);
    const toggle = screen.getByRole('button', { name: 'Show password' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('does not submit the surrounding form', async () => {
    // A toggle defaulting to type="submit" would submit the login form on tap.
    render(<PasswordInput label="Password" />);
    expect(screen.getByRole('button', { name: 'Show password' })).toHaveAttribute(
      'type',
      'button',
    );
  });

  it('still reports validation errors', () => {
    render(<PasswordInput label="Password" error="Use at least 8 characters" />);
    expect(screen.getByText('Use at least 8 characters')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-invalid', 'true');
  });
});
