import { RefreshCw, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { useAppUpdate } from './useAppUpdate';

/**
 * Shown only when a new version cannot be applied silently — mid-read, mid-typing,
 * or mid-session. Matches InstallPrompt so the two never look like different apps.
 */
export function UpdatePrompt() {
  const { showPrompt, applyUpdate, dismiss } = useAppUpdate();

  if (!showPrompt) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-50 p-3 pb-[calc(0.75rem+var(--safe-bottom))] md:bottom-4 md:left-auto md:right-4 md:max-w-sm md:pb-3"
    >
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3 shadow-lift">
        <Logo variant="mark" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text">New version ready</p>
          <p className="text-xs text-text-muted">Refresh when you are ready. Active plan work is protected.</p>
        </div>
        <button
          type="button"
          onClick={applyUpdate}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 text-sm font-semibold text-accent-fg"
        >
          <RefreshCw className="h-4 w-4" aria-hidden /> Refresh
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="grid h-8 w-8 place-items-center rounded-full text-text-muted hover:bg-surface-2"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
