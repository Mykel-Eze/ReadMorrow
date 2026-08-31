import { Database, WifiOff } from 'lucide-react';

export function DisclosureBanner() {
  return (
    <div className="border-b border-border bg-accent/10 px-4 py-2 text-center text-xs font-bold text-text-muted">
      <span className="inline-flex items-center gap-2">
        <Database className="h-3.5 w-3.5 text-accent" aria-hidden />
        Synthetic data
        <span aria-hidden>·</span>
        <WifiOff className="h-3.5 w-3.5 text-accent" aria-hidden />
        Local-only demo—no account, credentials, or external service
      </span>
    </div>
  );
}
