import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/cn';
import { useTheme } from './ThemeProvider';

const navigation = [
  { to: '/demo', label: 'Demo' },
  { to: '/evaluation', label: 'Evaluation' },
  { to: '/about', label: 'About' },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="min-h-dvh bg-bg text-text">
      <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link to="/" aria-label="ReadMorrow home"><Logo /></Link>
          <nav aria-label="Primary" className="ml-auto flex items-center gap-1">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => cn('rounded-full px-3 py-2 text-sm font-semibold transition-colors', isActive ? 'bg-surface-2 text-accent' : 'text-text-muted hover:text-text')}>
                {item.label}
              </NavLink>
            ))}
            <button type="button" onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-full text-text-muted hover:bg-surface-2 hover:text-text" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>
      <div className="border-b border-accent/20 bg-accent/10 px-4 py-2 text-center text-xs font-semibold text-accent">Synthetic local demo · No account or external service</div>
      <main>{children}</main>
    </div>
  );
}
