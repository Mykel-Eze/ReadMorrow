import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// The real module only exists after vite-plugin-pwa runs, so we mock the seam.
const h = vi.hoisted(() => ({
  needRefresh: false,
  updateServiceWorker: vi.fn(),
}));

vi.mock('./registerSW', () => ({
  useRegisterSW: () => ({
    needRefresh: [h.needRefresh, vi.fn()] as const,
    offlineReady: [false, vi.fn()] as const,
    updateServiceWorker: h.updateServiceWorker,
  }),
}));

const { UpdatePrompt } = await import('./UpdatePrompt');

/** Simulate iOS handing the PWA back to the user from the app switcher. */
function resumeFromBackground() {
  act(() => {
    document.dispatchEvent(new Event('visibilitychange'));
  });
}

describe('UpdatePrompt', () => {
  beforeEach(() => {
    h.needRefresh = false;
    h.updateServiceWorker.mockClear();
    window.history.pushState({}, '', '/home');
    document.body.innerHTML = '';
  });

  it('stays out of the way when there is no update', () => {
    render(<UpdatePrompt />);
    expect(screen.queryByText(/new version ready/i)).not.toBeInTheDocument();
    expect(h.updateServiceWorker).not.toHaveBeenCalled();
  });

  it('applies silently when the app is resumed with nothing at stake', () => {
    const { rerender } = render(<UpdatePrompt />);
    resumeFromBackground();

    h.needRefresh = true;
    rerender(<UpdatePrompt />);

    expect(h.updateServiceWorker).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/new version ready/i)).not.toBeInTheDocument();
  });

  it('asks instead of interrupting an active agent run', () => {
    window.history.pushState({}, '', '/run/some-run-id');
    const { rerender } = render(<UpdatePrompt />);
    resumeFromBackground();

    h.needRefresh = true;
    rerender(<UpdatePrompt />);

    expect(h.updateServiceWorker).not.toHaveBeenCalled();
    expect(screen.getByText(/new version ready/i)).toBeInTheDocument();
  });

  it('asks rather than discarding typed text', () => {
    const draft = document.createElement('textarea');
    draft.value = 'half-written message';
    document.body.appendChild(draft);

    const { rerender } = render(<UpdatePrompt />);
    resumeFromBackground();

    h.needRefresh = true;
    rerender(<UpdatePrompt />);

    expect(h.updateServiceWorker).not.toHaveBeenCalled();
    expect(screen.getByText(/new version ready/i)).toBeInTheDocument();
  });

  it('asks when an update lands mid-session with no resume', () => {
    h.needRefresh = true;
    render(<UpdatePrompt />);

    expect(h.updateServiceWorker).not.toHaveBeenCalled();
    expect(screen.getByText(/new version ready/i)).toBeInTheDocument();
  });

  it('applies the update when Refresh is pressed', async () => {
    h.needRefresh = true;
    render(<UpdatePrompt />);

    await userEvent.click(screen.getByRole('button', { name: /refresh/i }));
    expect(h.updateServiceWorker).toHaveBeenCalled();
  });

  it('can be dismissed, and is re-offered on the next resume', async () => {
    h.needRefresh = true;
    render(<UpdatePrompt />);

    await userEvent.click(screen.getByRole('button', { name: /dismiss/i }));
    expect(screen.queryByText(/new version ready/i)).not.toBeInTheDocument();

    resumeFromBackground();
    expect(screen.getByText(/new version ready/i)).toBeInTheDocument();
  });
});
