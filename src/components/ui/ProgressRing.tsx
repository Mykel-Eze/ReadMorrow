import { cn } from '@/lib/cn';

interface ProgressRingProps {
  /** Completion 0–100. */
  percent: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Optional centered content (e.g. a label or number). */
  children?: React.ReactNode;
  /** Track + value colors as CSS color strings. */
  trackColor?: string;
  valueColor?: string;
  label?: string;
}

/** Circular progress indicator used for reading goals & book completion. */
export function ProgressRing({
  percent,
  size = 72,
  strokeWidth = 7,
  className,
  children,
  trackColor = 'rgb(var(--border))',
  valueColor = 'rgb(var(--accent))',
  label,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className={cn('relative inline-grid place-items-center', className)}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `${Math.round(clamped)}% complete`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={valueColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          data-testid="progress-value"
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center">{children}</div>}
    </div>
  );
}
