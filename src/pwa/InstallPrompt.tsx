import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'readmorrow-install-dismissed';

/** Custom, on-brand PWA install banner (shown once the browser allows it). */
export function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY)) return;
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!deferred) return null;

  const install = async () => {
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1');
    setDeferred(null);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 pb-[calc(0.75rem+var(--safe-bottom))] md:bottom-4 md:left-auto md:right-4 md:max-w-sm md:pb-3">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3 shadow-lift">
        <Logo variant="mark" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text">Install ReadMorrow</p>
          <p className="text-xs text-text-muted">Keep the local demo and evidence one tap away.</p>
        </div>
        <button
          type="button"
          onClick={install}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 text-sm font-semibold text-accent-fg"
        >
          <Download className="h-4 w-4" /> Install
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="grid h-8 w-8 place-items-center rounded-full text-text-muted hover:bg-surface-2"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
