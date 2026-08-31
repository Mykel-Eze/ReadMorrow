import { forwardRef, useId, useState } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/cn';

const fieldBase =
  'w-full rounded-xl border border-field-border/60 bg-field px-4 py-2.5 text-text placeholder:text-text-muted/80 ' +
  'focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 ' +
  'outline-none transition-colors disabled:opacity-55 aria-[invalid=true]:border-accent-warm';

interface FieldWrapProps {
  label?: string;
  error?: string;
  hint?: string;
  id: string;
  children: React.ReactNode;
}

function FieldWrap({ label, error, hint, id, children }: FieldWrapProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-bold uppercase tracking-[0.08em] text-text-muted"
        >
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, id, className, ...props },
  ref,
) {
  const generated = useId();
  const fieldId = id ?? generated;
  return (
    <FieldWrap label={label} error={error} hint={hint} id={fieldId}>
      <input
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        className={cn(fieldBase, className)}
        {...props}
      />
    </FieldWrap>
  );
});

export type PasswordInputProps = Omit<InputProps, 'type'>;

/**
 * Password field with a show/hide toggle.
 *
 * Revealing what you typed is the difference between recovering from a typo and
 * being locked out — especially on a phone keyboard, which is where most of
 * this app is used.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput({ label, error, hint, id, className, ...props }, ref) {
    const generated = useId();
    const fieldId = id ?? generated;
    const [visible, setVisible] = useState(false);

    return (
      <FieldWrap label={label} error={error} hint={hint} id={fieldId}>
        <div className="relative">
          <input
            ref={ref}
            id={fieldId}
            type={visible ? 'text' : 'password'}
            aria-invalid={error ? true : undefined}
            className={cn(fieldBase, 'pr-12', className)}
            {...props}
          />
          <button
            type="button"
            // Not a tab stop: keyboard users move label → field → next field
            // without a detour, and the toggle stays reachable by pointer.
            tabIndex={-1}
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            aria-pressed={visible}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-text-muted transition-colors hover:text-text"
          >
            {visible ? (
              <EyeOff className="h-4 w-4" aria-hidden />
            ) : (
              <Eye className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </FieldWrap>
    );
  },
);

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, hint, id, className, ...props },
  ref,
) {
  const generated = useId();
  const fieldId = id ?? generated;
  return (
    <FieldWrap label={label} error={error} hint={hint} id={fieldId}>
      <textarea
        ref={ref}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        className={cn(fieldBase, 'min-h-24 resize-y', className)}
        {...props}
      />
    </FieldWrap>
  );
});
