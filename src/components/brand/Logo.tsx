import { cn } from '@/lib/cn';

interface LogoProps { variant?: 'full' | 'mark'; className?: string; title?: string }

/** ReadMorrow mark: open pages becoming a forward route and checkpoint. */
export function Logo({ variant = 'full', className, title = 'ReadMorrow' }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg role="img" aria-label={title} viewBox="0 0 64 64" className="h-9 w-9 shrink-0" fill="none">
        <title>{title}</title>
        <path d="M9 18c9 0 16 3 23 9v25c-7-6-14-9-23-9V18Z" stroke="rgb(var(--logo-page))" strokeWidth="4" strokeLinejoin="round" />
        <path d="M55 18c-9 0-16 3-23 9v25c7-6 14-9 23-9V18Z" stroke="rgb(var(--logo-page))" strokeWidth="4" strokeLinejoin="round" />
        <path d="M32 45c4-9 10-15 19-18" stroke="rgb(var(--accent))" strokeWidth="4" strokeLinecap="round" />
        <circle cx="52" cy="26" r="5" fill="rgb(var(--accent))" />
      </svg>
      {variant === 'full' && <span className="font-serif text-xl font-semibold tracking-[-0.03em]">Read<span className="text-accent">Morrow</span></span>}
    </span>
  );
}
