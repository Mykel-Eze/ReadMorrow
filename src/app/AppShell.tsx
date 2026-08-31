import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/cn';
import { useTheme } from './ThemeProvider';
import { DisclosureBanner } from '@/features/shared/DisclosureBanner';

const navigation = [
  { to: '/demo', label: 'Demo' },
  { to: '/evaluation', label: 'Evaluation' },
  { to: '/about', label: 'About' },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="min-h-dvh bg-bg text-text">
      <header className="sticky top-0 z-40 border-b border-border bg-bg/90 pt-safe-top backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="ReadMorrow home"><Logo /></Link>
          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 sm:flex">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => cn('rounded-full px-3 py-2 text-sm font-semibold transition-colors', isActive ? 'bg-surface-2 text-accent' : 'text-text-muted hover:text-text')}>
                {item.label}
              </NavLink>
            ))}
            <button type="button" onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-full text-text-muted hover:bg-surface-2 hover:text-text" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </nav>
          <details className="group relative ml-auto sm:hidden">
            <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full text-text-muted hover:bg-surface-2" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </summary>
            <div className="absolute right-0 mt-3 grid min-w-48 gap-1 rounded-2xl border border-border bg-surface p-2 shadow-lift">
              {navigation.map((item) => <Link key={item.to} to={item.to} className="rounded-xl px-4 py-3 font-bold hover:bg-surface-2">{item.label}</Link>)}
              <button type="button" onClick={toggleTheme} className="flex items-center gap-2 rounded-xl px-4 py-3 text-left font-bold hover:bg-surface-2">
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} Change theme
              </button>
            </div>
          </details>
        </div>
      </header>
      <DisclosureBanner />
      <main>{children}</main>
      <footer className="border-t border-border px-4 py-8 text-center text-sm text-text-muted">ReadMorrow · A reproducible local agent workflow for the pages ahead.</footer>
    </div>
  );
}
