import { ThemeProvider } from './ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { RepositoryProvider } from '@/data/RepositoryProvider';

/** Local-only app contexts. ReadMorrow has no auth or remote client. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <RepositoryProvider>
        <ToastProvider>{children}</ToastProvider>
      </RepositoryProvider>
    </ThemeProvider>
  );
}
