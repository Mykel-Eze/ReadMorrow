import { ThemeProvider } from './ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';

/** Local-only app contexts. ReadMorrow has no auth or remote client. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
