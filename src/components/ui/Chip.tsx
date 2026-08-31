import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type ChipTone = 'neutral' | 'accent' | 'sage' | 'terracotta';

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: ChipTone;
  active?: boolean;
}

const tones: Record<ChipTone, string> = {
  neutral: 'border border-border bg-surface-2/60 text-text-muted',
  accent: 'border border-accent/40 bg-accent/10 text-accent',
  sage: 'border border-sage/40 bg-sage/10 text-text-muted',
  terracotta: 'border border-terracotta/40 bg-terracotta/10 text-terracotta',
};

/** Small pill for genres, tags, and filters (design system §4 pills & tags). */
export function Chip({ tone = 'neutral', active, className, ...props }: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors',
        tones[tone],
        active && 'border-accent bg-accent/15 text-accent',
        className,
      )}
      {...props}
    />
  );
}
