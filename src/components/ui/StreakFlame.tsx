import { Flame } from 'lucide-react';
import { cn } from '@/lib/cn';

interface StreakFlameProps {
  days: number;
  className?: string;
  /** Dim the flame when the streak is at risk / zero. */
  active?: boolean;
  /** `pill` (default) is the design-system saffron chip; `bare` is icon+count only. */
  variant?: 'pill' | 'bare';
}

/** Saffron streak indicator — the gamification centerpiece (design system §4). */
export function StreakFlame({
  days,
  active = days > 0,
  variant = 'pill',
  className,
}: StreakFlameProps) {
  if (variant === 'bare') {
    return (
      <span
        className={cn('inline-flex items-center gap-1.5 font-semibold', className)}
        aria-label={`${days} day reading streak`}
      >
        <Flame
          className={cn('h-5 w-5', active ? 'text-accent animate-flicker' : 'text-text-muted')}
          aria-hidden
          fill={active ? 'currentColor' : 'none'}
        />
        <span className={active ? 'text-accent' : 'text-text-muted'}>{days}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold',
        active ? 'bg-accent text-accent-fg' : 'bg-surface-2 text-text-muted',
        className,
      )}
      aria-label={`${days} day reading streak`}
    >
      <Flame
        className={cn('h-4 w-4', active && 'animate-flicker')}
        aria-hidden
        fill={active ? 'currentColor' : 'none'}
      />
      {days}
    </span>
  );
}
